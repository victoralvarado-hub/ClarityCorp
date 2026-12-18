from django.shortcuts import render
from django.contrib.auth.models import User
from rest_framework import viewsets
from Claritycorp_Usuarios import serializers as UsuariosSerializadores
from .models import Perfil

#from rest_framework.authentication import SessionAuthentication, BasicAuthentication,TokenAuthentication
from rest_framework.permissions import IsAuthenticated
from rest_framework.generics import GenericAPIView
from rest_framework.settings import api_settings
#from rest_framework.authtoken.models import Token
from django.contrib.auth.signals import user_logged_in, user_logged_out
from rest_framework import status
from rest_framework.response import Response
#from rest_framework.renderers import JSONRenderer
from Claritycorp_Core import utils

from .auth import TokenAuthentication
from .models import AuthToken
from .settings import autt_settings

#class EmberJSONRenderer(JSONRenderer):
#
#    def render(self, data, accepted_media_type=None, renderer_context=None):
#        data = {'element': data}
#        return super(EmberJSONRenderer, self).render(data, accepted_media_type, renderer_context)

# Create your views here.
class UserViewSet(utils.GenericResponseModelViewSet):
    queryset = User.objects.all()
    serializer_class = UsuariosSerializadores.UserSerializer
    #authentication_classes = (TokenAuthentication,)
    permission_classes = (IsAuthenticated,)
    #renderer_classes = EmberJSONRenderer

    #def perform_create(self, serializer):
        #serializer.save()

class PerfilViewSet(utils.GenericResponseModelViewSet):
    queryset = Perfil.objects.all()
    serializer_class = UsuariosSerializadores.PerfilSerializer
    #esto es una prueba de SVN #esto es una prueba de SVN

class LoginView(GenericAPIView):
    authentication_classes = api_settings.DEFAULT_AUTHENTICATION_CLASSES
    permission_classes = (IsAuthenticated,)
    #serializer_class = UsuariosSerializadores.UserSerializer

    #def get(self,request, format= None):
    #    return Response(data=None,status=status.HTTP_401_UNAUTHORIZED)

    #def get_serializer_class(self):
    #    assert self.serializer_class is not None, (
    #        "'%s' bad request"
    #        % self.__class__.__name__)
    #   return self.serializer_class

    def post(self, request, format= None):
        token = AuthToken.objects.create(request.user)
        user_logged_in.send(sender=request.user.__class__, request=request, user=request.user)
        UsuarioSerilizador = UsuariosSerializadores.UserSerializer
        return Response({
            'user': UsuarioSerilizador(request.user, context=self.get_serializer_context()).data,
            'token': token,
        })

class LogoutView(GenericAPIView):
    authentication_classes = (TokenAuthentication,)
    permission_classes = (IsAuthenticated,)

    def post(self, request, format=None):
        request._auth.delet()
        user_logged_out.send(sender=request.user.__class__, request= request, user=request.user)
        return Response(None, status=status.HTTP_204_NO_CONTENT)

class LogoutAllView(GenericAPIView):
    '''
    Log the user out of all sessions
    I.E. deletes all auth tokens for the user
    '''
    authentication_classes = (TokenAuthentication,)
    permission_classes = (IsAuthenticated,)

    def post(self, request, format=None):
        request.user.auth_token_set.all().delete()
        user_logged_out.send(sender=request.user.__class__, request=request, user=request.user)
        return Response(None, status=status.HTTP_204_NO_CONTENT)