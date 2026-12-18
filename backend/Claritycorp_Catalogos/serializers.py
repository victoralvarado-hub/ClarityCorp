__author__ = 'Administrator'
from rest_framework import serializers
from . import models as catalogoModels

class CodigoRetornoSerializer(serializers.ModelSerializer):
    #owner = serializers.ReadOnlyField(source='owner.username')
    #usuario = serializers.ReadOnlyField(source='usuario.usurname')

    class Meta:
        model = catalogoModels.Codigo_Retorno
        fields = '__all__'

class TipoIdentificacionSerializer(serializers.ModelSerializer):

    class Meta:
        model =catalogoModels.Tipo_Identificacion
        fields = '__all__' \

class TipoEmpresaSerializer(serializers.ModelSerializer):

    class Meta:
        model = catalogoModels.Tipo_Empresa
        fields ='__all__'

class InstitucionControlSerializer(serializers.ModelSerializer):

    class Meta:
        model = catalogoModels.Institucion_Control
        fields = '__all__'