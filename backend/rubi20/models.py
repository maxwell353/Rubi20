from django.conf import settings
from django.db import models


class Membership(models.Model):
    master = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="sent_invitations")
    campaign_key = models.CharField(max_length=100)
    campaign_name = models.CharField(max_length=255)
    player = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="memberships")
    character_key = models.CharField(max_length=100, blank=True)
    sheet = models.JSONField(null=True)
    updated = models.DateTimeField(auto_now=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(fields=["master", "campaign_key", "player"], name="unique_campaign_member"),
            models.CheckConstraint(condition=~models.Q(master=models.F("player")), name="distinct_master_player"),
        ]


class Feedback(models.Model):
    author = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    message = models.TextField(max_length=3000)
    created = models.DateTimeField(auto_now_add=True)
    reply = models.TextField(max_length=3000, blank=True)
    replied_by = models.ForeignKey(settings.AUTH_USER_MODEL, null=True, on_delete=models.SET_NULL,
                                   related_name="feedback_replies")
    replied_at = models.DateTimeField(null=True)
