import json

from django.http import JsonResponse
from django.utils import timezone
from django.views.decorators.cache import never_cache
from django.views.decorators.http import require_POST

from .models import Feedback


def error(message, status=400):
    return JsonResponse({"error": message}, status=status)


@never_cache
@require_POST
def feedback(request, action):
    user = request.user
    if not user.is_authenticated:
        return error("Entre na sua conta para acessar os feedbacks.", 401)
    try:
        data = json.loads(request.body)
    except ValueError:
        return error("Dados inválidos.")
    if not isinstance(data, dict) or data.get("account") != user.pk:
        return error("Sessão alterada. Entre novamente.", 403)
    if action in ("inbox", "reply") and not user.is_staff:
        return error("Acesso exclusivo de administradores.", 403)

    if action in ("send", "reply"):
        text = data.get("message")
        if not isinstance(text, str) or not 1 <= len(text.strip()) <= 3000 or "\x00" in text:
            return error("Escreva uma mensagem de até 3.000 caracteres.")
        if action == "send":
            item = Feedback.objects.create(author=user, message=text.strip())
            return JsonResponse({"id": item.pk}, status=201)
        pk = data.get("id")
        if type(pk) is not int or not 0 < pk < 2**63:
            return error("Feedback inválido.")
        updated = Feedback.objects.filter(pk=pk, replied_at=None).update(
            reply=text.strip(), replied_by=user, replied_at=timezone.now()
        )
        if not updated:
            return error("Feedback indisponível ou já respondido. Atualize a lista.", 409)
        return JsonResponse({"id": pk})

    if action not in ("mine", "inbox"):
        return error("Ação inválida.", 404)
    items = Feedback.objects.select_related("author").order_by("-pk")
    if action == "mine":
        items = items.filter(author=user)
    elif data.get("pending"):
        items = items.filter(replied_at=None)
    before = data.get("before")
    if before is not None:
        if type(before) is not int or not 0 < before < 2**63:
            return error("Página inválida.")
        items = items.filter(pk__lt=before)
    page = list(items[:21])
    return JsonResponse({
        "admin": user.is_staff,
        "more": len(page) > 20,
        "items": [{"id": item.pk, "author": item.author.username, "message": item.message,
                   "created": item.created, "reply": item.reply, "repliedAt": item.replied_at}
                  for item in page[:20]],
    })
