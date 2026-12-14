import json

from django.contrib.auth.models import User
from django.db import transaction
from django.http import JsonResponse
from django.views.decorators.http import require_POST

from .models import Membership


def error(message, status=400):
    return JsonResponse({"error": message}, status=status)


def valid_text(value, limit):
    return isinstance(value, str) and 0 < len(value.strip()) <= limit and "\x00" not in value


def valid_sheet(sheet):
    return (isinstance(sheet, dict) and set(sheet) == {"name", "sections"}
            and valid_text(sheet["name"], 255)
            and isinstance(sheet["sections"], dict) and 0 < len(sheet["sections"]) <= 20
            and all(valid_text(k, 80) and valid_text(v, 500000) for k, v in sheet["sections"].items()))


@require_POST
@transaction.atomic
def party(request, action):
    user = request.user
    if not user.is_authenticated:
        return error("Entre novamente na sua conta.", 401)
    try:
        data = json.loads(request.body)
    except ValueError:
        return error("Dados inválidos.")
    if not isinstance(data, dict) or data.get("account") != user.pk:
        return error("Sessão alterada. Entre novamente.", 403)

    if action == "mine":
        return JsonResponse({"items": [
            {"id": m.pk, "campaign": m.campaign_name, "master": m.master.username,
             "character": m.character_key, "name": m.sheet["name"] if m.sheet else ""}
            for m in user.memberships.select_related("master").order_by("-pk")
        ]})

    if action in ("share", "leave", "sync"):
        pk = data.get("id")
        if not isinstance(pk, int) or not 0 < pk < 2**63:
            return error("Convite inválido.")
        member = user.memberships.select_for_update().filter(pk=pk).first()
        if not member:
            return error("Convite indisponível.", 404)
        if action == "leave":
            member.delete()
        else:
            key, sheet = data.get("character"), data.get("sheet")
            if not valid_text(key, 100) or not valid_sheet(sheet):
                return error("Ficha inválida ou muito grande.")
            if action == "sync" and member.character_key != key:
                return error("Ficha desvinculada.", 409)
            member.character_key = key
            member.sheet = sheet
            member.save()
        return JsonResponse({"ok": True})

    # Local campaign IDs are unique only within their creator's account.
    key = data.get("key")
    if not valid_text(key, 100):
        return error("Campanha inválida.")
    members = user.sent_invitations.filter(campaign_key=key)
    if action == "close":
        members.delete()
        return JsonResponse({"ok": True})
    if action == "invite":
        username, name = data.get("username"), data.get("name")
        if not valid_text(username, 150) or not valid_text(name, 255):
            return error("Confira o nome da campanha e do usuário.")
        player = User.objects.filter(username=username.strip(), is_active=True).first()
        if not player:
            return error("Usuário não encontrado.", 404)
        if player == user:
            return error("Você já é o mestre desta campanha.")
        _, created = members.get_or_create(master=user, campaign_key=key, player=player,
                                           defaults={"campaign_name": name})
        if not created:
            return error("Este jogador já participa ou tem um convite pendente.", 409)
    elif action == "rename":
        if not valid_text(data.get("name"), 255):
            return error("Nome inválido.")
        members.update(campaign_name=data["name"])
        return JsonResponse({"ok": True})
    elif action != "roster":
        return error("Ação inválida.", 404)
    return JsonResponse({"items": [
        {"player": m.player.username, "sheet": m.sheet, "updated": m.updated}
        for m in members.select_related("player").order_by("player__username")
    ]})
