from . import accounts, feedback, party
from django.db import DatabaseError, connection
from django.http import JsonResponse
from django.urls import path
from django.views.decorators.http import require_safe


@require_safe
def health(request):
    try:
        with connection.cursor() as cursor:
            cursor.execute("SELECT 1")
    except DatabaseError:
        return JsonResponse({"status": "unavailable"}, status=503)
    return JsonResponse({"status": "ok"})


urlpatterns = [path("api/health/", health)]
urlpatterns.append(path("api/feedback/<str:action>/", feedback.feedback))
urlpatterns.append(path("api/party/<str:action>/", party.party))
urlpatterns.append(path("api/session/", accounts.session))
for action in ("register", "login", "logout"):
    urlpatterns.append(path(f"api/{action}/", accounts.change_session, {"action": action}))
