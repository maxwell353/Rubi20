from django.contrib.auth.models import User
from django.test import Client, TestCase


class AccountTests(TestCase):
    def setUp(self):
        self.client = Client(enforce_csrf_checks=True)
        self.credentials = {"username": "teste", "password": "Caju!45floresta"}

    def submit(self, action, **data):
        csrf = self.client.get("/api/session/").json()["csrf"]
        return self.client.post(
            f"/api/{action}/", data, content_type="application/json", HTTP_X_CSRFTOKEN=csrf
        )

    def test_account(self):
        response = self.submit("register", **self.credentials, role="admin", is_staff=True)
        account = response.json()["account"]
        self.assertEqual(account, {"id": User.objects.get().pk, "username": "teste", "role": "user"})
        self.assertEqual(self.client.get("/api/session/").json()["account"], account)
        self.assertIsNone(self.submit("logout").json()["account"])
        self.assertIsNone(self.client.get("/api/session/").json()["account"])
        self.assertEqual(self.submit("register", **self.credentials).status_code, 400)
        self.assertEqual(self.submit("login", username="teste", password="invalid").status_code, 401)
        self.assertEqual(self.submit("login", **self.credentials).json()["account"], account)

    def test_admin(self):
        User.objects.create_superuser(**self.credentials)
        self.assertEqual(self.submit("login", **self.credentials).json()["account"]["role"], "admin")

    def test_validation(self):
        self.assertEqual(self.client.post("/api/register/").status_code, 403)
        self.assertEqual(self.submit("register", username="teste", password="123").status_code, 400)
        self.assertFalse(User.objects.exists())

    def test_distinct_accounts(self):
        first = self.submit("register", **self.credentials).json()["account"]
        self.submit("logout")
        second = self.submit("register", username="outra", password=self.credentials["password"],
                             id=first["id"]).json()["account"]
        self.assertNotEqual(first["id"], second["id"])
        self.assertEqual(self.client.get("/api/session/").json()["account"], second)


class PartyTests(TestCase):
    def setUp(self):
        self.master = User.objects.create_user(username="mestre")
        self.player = User.objects.create_user(username="jogador")
        self.other = User.objects.create_user(username="outro", is_staff=True)
        self.campaign = {"key": "local-1", "name": "Arton"}
        self.sheet = {"name": "Alva", "sections": {"Combate": "PV 20/20"}}

    def call(self, user, action, status=200, **data):
        self.client.force_login(user)
        response = self.client.post(f"/api/party/{action}/", {"account": user.pk, **data},
                                    content_type="application/json")
        self.assertEqual(response.status_code, status, response.content)
        return response.json().get("items")

    def invite(self):
        result = self.call(self.master, "invite", **self.campaign, username="jogador")
        self.assertIsNone(result[0]["sheet"])
        return self.call(self.player, "mine")[0]["id"]

    def test_invitation(self):
        self.assertEqual(self.client.post("/api/party/mine/").status_code, 401)
        self.call(self.master, "invite", 400, **self.campaign, username="mestre")
        self.call(self.master, "invite", 404, **self.campaign, username="inexistente")
        invitation = self.invite()
        self.call(self.master, "invite", 409, **self.campaign, username="jogador")
        self.call(self.player, "invite", 403, account=self.master.pk, **self.campaign, username="outro")
        self.assertEqual(self.call(self.other, "mine"), [])
        self.call(self.player, "leave", id=invitation)
        self.assertEqual(self.call(self.master, "roster", **self.campaign), [])

    def test_only_player_controls_sheet(self):
        invitation = self.invite()
        data = {"id": invitation, "character": "abc", "sheet": self.sheet}
        self.call(self.other, "share", 404, **data)
        self.call(self.player, "sync", 409, **data)
        self.call(self.player, "share", **data)
        self.call(self.master, "share", 404, **data)
        self.call(self.master, "sync", 404, **data)
        self.call(self.master, "leave", 404, id=invitation)
        self.assertEqual(self.call(self.other, "roster", **self.campaign), [])
        self.assertEqual(self.call(self.player, "roster", **self.campaign), [])
        self.assertEqual(self.call(self.master, "roster", **self.campaign)[0]["sheet"], self.sheet)
        self.sheet["sections"]["Combate"] = "PV 12/20"
        self.call(self.player, "sync", **data)
        self.assertEqual(self.call(self.master, "roster", **self.campaign)[0]["sheet"], self.sheet)
        self.call(self.player, "leave", id=invitation)
        self.assertEqual(self.call(self.master, "roster", **self.campaign), [])
        self.call(self.player, "sync", 404, **data)

    def test_multiple_members_and_campaign_lifecycle(self):
        first = self.invite()
        self.call(self.master, "invite", **self.campaign, username="outro")
        second = self.call(self.other, "mine")[0]["id"]
        for user, pk in [(self.player, first), (self.other, second)]:
            self.call(user, "share", id=pk, character="abc", sheet=self.sheet)
        self.assertEqual(len(self.call(self.master, "roster", **self.campaign)), 2)
        self.call(self.master, "rename", key="local-1", name="Nova")
        self.assertEqual(self.call(self.player, "mine")[0]["campaign"], "Nova")
        self.call(self.other, "close", **self.campaign)
        self.assertEqual(len(self.call(self.master, "roster", **self.campaign)), 2)
        self.call(self.master, "close", **self.campaign)
        self.assertEqual(self.call(self.player, "mine"), [])
        self.assertEqual(self.call(self.other, "mine"), [])


class FeedbackTests(TestCase):
    def setUp(self):
        self.author = User.objects.create_user(username="autor")
        self.other = User.objects.create_user(username="outro")
        self.admin = User.objects.create_user(username="admin", is_staff=True)

    def call(self, user, action, status=200, **data):
        self.client.force_login(user)
        response = self.client.post(f"/api/feedback/{action}/", {"account": user.pk, **data},
                                    content_type="application/json")
        self.assertEqual(response.status_code, status, response.content)
        return response.json()

    def test_feedback_and_reply(self):
        pk = self.call(self.author, "send", 201, message="  Sugestão  ", author=self.other.pk)["id"]
        self.assertEqual(self.call(self.other, "mine")["items"], [])
        self.call(self.other, "inbox", 403, admin=True)
        self.call(self.other, "reply", 403, id=pk, message="Teste")
        inbox = self.call(self.admin, "inbox", pending=True)
        self.assertEqual(inbox["items"][0]["author"], "autor")
        self.assertEqual(inbox["items"][0]["message"], "Sugestão")
        self.call(self.admin, "reply", id=pk, message="Obrigado!")
        self.call(self.admin, "reply", 409, id=pk, message="Duplicada")
        self.assertEqual(self.call(self.admin, "inbox", pending=True)["items"], [])
        self.assertEqual(self.call(self.author, "mine")["items"][0]["reply"], "Obrigado!")
        self.assertEqual(self.call(self.other, "mine")["items"], [])

    def test_feedback_validation(self):
        self.assertEqual(self.client.post("/api/feedback/mine/").status_code, 401)
        self.call(self.other, "mine", 403, account=self.author.pk)
        for message in [" ", None, "a" * 3001]:
            self.call(self.author, "send", 400, message=message)
        self.assertEqual(self.call(self.admin, "inbox")["items"], [])
