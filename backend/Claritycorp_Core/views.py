from django.shortcuts import render
from rest_framework import viewsets
from rest_framework.response import Response
from Claritycorp_Core import serializers as coreSerializers
from . import models as coreModels,utils
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import api_view
from rest_framework import status

class ClienteViewSet(utils.GenericResponseModelViewSet):
    queryset = coreModels.Cliente.objects.all()
    serializer_class = coreSerializers.ClienteSerializer
    #authentication_classes = (TokenAuthentication,)
    permission_classes = (IsAuthenticated,)
    #renderer_classes = EmberJSONRenderer

class EmpresaViewSet(utils.GenericResponseModelViewSet):
    queryset = coreModels.Empresa.objects.all()
    serializer_class = coreSerializers.EmpresaSerializer
    permission_classes = (IsAuthenticated,)

class PersonalViewSet(utils.GenericResponseModelViewSet):
    queryset = coreModels.Personal.objects.all()
    serializer_class = coreSerializers.PersonalSerializer
    permission_classes = (IsAuthenticated,)

class SucursalViewSet(utils.GenericResponseModelViewSet):
    queryset = coreModels.Sucursal.objects.all()
    serializer_class = coreSerializers.SucursalSerializer
    permission_classes = (IsAuthenticated,)

@api_view()
def error_page(request):
    return Response({'codigo_respuesta':status.HTTP_404_NOT_FOUND,'mensaje_respuesta':'url no encontrada'}, status=status.HTTP_404_NOT_FOUND)

@api_view()
def error_server(request):
    return Response({'codigo_respuesta':status.HTTP_500_INTERNAL_SERVER_ERROR,'mensaje_respuesta':'error interno del servidor'}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

#@api_view()
#def error_autorizacion(request):
#    return Response({'codigo_respuesta':status.HTTP_403_FORBIDDEN,'mensaje_respuesta':'acceso no autorizado'}, status=status.HTTP_403_FORBIDDEN)

