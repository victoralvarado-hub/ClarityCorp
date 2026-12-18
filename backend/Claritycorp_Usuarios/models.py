from django.db import models
from django.contrib.auth.models import User
from Claritycorp_Catalogos.models import Tipo_Identificacion

try:
    tipo_ident = [item for item in Tipo_Identificacion.objects.all()]
    tipo_identificacion_opciones = sorted([(item.argumento, item.descripcion) for item in tipo_ident])
except:
    tipo_identificacion_opciones = []

#modulos para la autenticacion del token
from django.conf import settings
from . import crypto
from .settings import CONSTANTS, autt_settings
from django.utils import timezone

User = settings.AUTH_USER_MODEL

# Create your models here.
class Perfil(models.Model):
    usuario = models.OneToOneField(User, on_delete=models.CASCADE)
    identificacion = models.TextField(max_length=30)
    tipo_identificacion = models.CharField(choices=tipo_identificacion_opciones,max_length=100)
    telefono = models.TextField(max_length=20,blank=True)
    direccion = models.TextField(max_length=300, blank=True)

# Modelos para autenticacion con Token
class AuthTokenManager(models.Manager):
    def create(self, user, expires=autt_settings.TOKEN_TTL):
        token = crypto.create_token_string()
        salt = crypto.create_salt_string()
        digest = crypto.hash_token(token, salt)

        if expires is not None:
            expires = timezone.now() + expires

        super(AuthTokenManager, self).create(
            token_key=token[:CONSTANTS.TOKEN_KEY_LENGTH], digest=digest,
            salt=salt, user=user, expires=expires)
        # Note only the token - not the AuthToken object - is returned
        return token
class AuthToken(models.Model):
     objects = AuthTokenManager()
     digest = models.CharField(max_length=CONSTANTS.DIGEST_LENGTH, primary_key=True)
     token_key = models.CharField(max_length=CONSTANTS.TOKEN_KEY_LENGTH, db_index=True)
     salt = models.CharField(max_length=CONSTANTS.SALT_LENGTH, unique=True)
     user = models.ForeignKey(User, null=False, blank=False, related_name='auth_token_set', on_delete=models.CASCADE)
     created = models.DateTimeField(auto_now_add=True)
     expires = models.DateTimeField(null=True, blank=True)

     def __str__(self):
         return '%s : %s' % (self.digest, self.user)

