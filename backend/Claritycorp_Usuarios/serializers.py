from django.contrib.auth.models import User
from rest_framework import serializers
from Claritycorp_Usuarios.models import Perfil,tipo_identificacion_opciones

class UserSerializer(serializers.ModelSerializer):
    #perfil = serializers.PrimaryKeyRelatedField(queryset=Perfil.objects.all())
    identificacion = serializers.CharField(source='perfil.identificacion')
    tipo_identificacion = serializers.ChoiceField(choices=tipo_identificacion_opciones, source='perfil.tipo_identificacion')
    telefono = serializers.CharField(source='perfil.telefono', allow_blank=True)
    direccion = serializers.CharField(source='perfil.direccion', allow_blank=True)

    class Meta:
        model = User
        fields = ('id','username','first_name',
                  'last_name','email','password',
                  'identificacion','tipo_identificacion',
                  'telefono','direccion')
    def create(self, validated_data):
        perfil_data = validated_data.pop('perfil')
        user = User.objects.create(**validated_data)
        Perfil.objects.create(usuario = user, **perfil_data)
        return user

    def update(self, instance, validated_data):
        perfil_data = validated_data.pop('perfil')
        # Unless the application properly enforces that this field is
        # always set, the follow could raise a `DoesNotExist`, which
        # would need to be handled.
        perfil = instance.perfil

        instance.username = validated_data.get('username', instance.username)
        instance.first_name = validated_data.get('first_name', instance.first_name)
        instance.last_name = validated_data.get('last_name', instance.last_name)
        instance.email = validated_data.get('email', instance.email)
        instance.save()

        perfil.identificacion = perfil_data.get('identificacion', perfil.identificacion)
        perfil.tipo_identificacion = perfil_data.get('tipo_identificacion', perfil.tipo_identificacion)
        perfil.telefono = perfil_data.get('telefono', perfil.telefono)
        perfil.direccion = perfil_data.get('direccion', perfil.direccion)
        perfil.save()

        return instance


class PerfilSerializer(serializers.ModelSerializer):
    #owner = serializers.ReadOnlyField(source='owner.username')
    #usuario = serializers.ReadOnlyField(source='usuario.usurname')

    class Meta:
        model = Perfil
        fields = '__all__'