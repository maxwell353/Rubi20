import json

from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.forms import UserCreationForm
from django.db import IntegrityError
from django.http import JsonResponse
from django.middleware.csrf import get_token
from django.views.decorators.cache import never_cache
from django.views.decorators.http import require_GET, require_POST


@never_cache
@require_GET
def session(request):
    return session_response(request)


def session_response(request):
    account = None
    if request.user.is_authenticated:
        account = {
            "id": request.user.pk,
            "username": request.user.username,
            "role": "admin" if request.user.is_staff else "user",
        }
    return JsonResponse({"account": account, "csrf": get_token(request)})


@require_POST
def change_session(request, action):
    if action == "logout":
        logout(request)
    else:
        try:
            data = json.loads(request.body)
        except ValueError:
            data = None
        if not isinstance(data, dict) or not all(
            isinstance(data.get(key), str) for key in ("username", "password")
        ):
            return JsonResponse({"error": "Informe usuário e senha."}, status=400)
        username = data["username"].strip()
        password = data["password"]
        if action == "register":
            form = UserCreationForm({
                "username": username, "password1": password, "password2": password,
            })
            if not form.is_valid():
                return JsonResponse({"error": next(iter(form.errors.values()))[0]}, status=400)
            try:
                user = form.save()
            except IntegrityError:
                return JsonResponse({"error": "Nome de usuário indisponível."}, status=409)
        else:
            user = authenticate(request, username=username, password=password)
            if user is None:
                return JsonResponse({"error": "Usuário ou senha incorretos."}, status=401)
        login(request, user)
    return session_response(request)
