from django.shortcuts import render
from . import models as catalogoModels
from . import serializers as catalogoSerializers
from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from Claritycorp_Core import  utils



# Create your views here.
class CodigoRetornoViewSet(utils.GenericResponseModelViewSet):
    queryset = catalogoModels.Codigo_Retorno.objects.all()
    serializer_class = catalogoSerializers.CodigoRetornoSerializer
    #authentication_classes = (TokenAuthentication,)
    permission_classes = (IsAuthenticated,)
    #renderer_classes = EmberJSONRenderer

class TipoIdentificacionViewSet(utils.GenericResponseModelViewSet):
    queryset = catalogoModels.Tipo_Identificacion.objects.all()
    serializer_class = catalogoSerializers.TipoIdentificacionSerializer
    permission_classes = (IsAuthenticated,)

class InstitucionControlViewSet(utils.GenericResponseModelViewSet):
    queryset = catalogoModels.Institucion_Control.objects.all()
    serializer_class = catalogoSerializers.InstitucionControlSerializer
    permission_classes = (IsAuthenticated,)

class TipoEmpresaViewSet(utils.GenericResponseModelViewSet):
    queryset = catalogoModels.Tipo_Empresa.objects.all()
    serializer_class = catalogoSerializers.TipoEmpresaSerializer
    permission_classes = (IsAuthenticated,)