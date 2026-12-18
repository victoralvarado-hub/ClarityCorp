from rest_framework import serializers
from . import models as coreModels

class ClienteSerializer(serializers.ModelSerializer):

    class Meta:
        model = coreModels.Cliente
        fields = '__all__'

class EmpresaSerializer(serializers.ModelSerializer):

    class Meta:
        model =coreModels.Empresa
        fields = '__all__' \

class PersonalSerializer(serializers.ModelSerializer):

    class Meta:
        model = coreModels.Personal
        fields ='__all__'

class SucursalSerializer(serializers.ModelSerializer):

    class Meta:
        model = coreModels.Sucursal
        fields = '__all__'