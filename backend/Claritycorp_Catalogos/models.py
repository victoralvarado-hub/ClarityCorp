from django.db import models

# Create your models here.
#Modelo de Catalogos
class Codigo_Retorno(models.Model):
    codigo = models.CharField(max_length=30)
    descripcion = models.CharField(max_length=300)
    codigo_referencia = models.CharField(max_length=30)

    def __str__(self):
        descripcion = (self.descripcion[:20] + '..') if len(self.descripcion) > 20 else self.descripcion
        return '%s:%s' % (self.codigo,descripcion)

class Tipo_Identificacion(models.Model):
    argumento = models.CharField(max_length=50)
    descripcion = models.CharField(max_length=100)
    estado = models.CharField(max_length=1)

    def __str__(self):
        descripcion = (self.descripcion[:20] + '..') if len(self.descripcion) > 20 else self.descripcion
        return '%s:%s' % (self.argumento,descripcion)

class Tipo_Empresa(models.Model):
    argumento = models.CharField(max_length=50)
    descripcion = models.CharField(max_length=100)
    estado = models.CharField(max_length=1)

    def __str__(self):
        descripcion = (self.descripcion[:20] + '..') if len(self.descripcion) > 20 else self.descripcion
        return '%s:%s' % (self.argumento,descripcion)

class Institucion_Control(models.Model):
    nombre = models.CharField(max_length=45)
    siglas = models.CharField(max_length=10)
    estado = models.CharField(max_length=1)

    def __str__(self):
        descripcion = (self.nombre[:20] + '..') if len(self.nombre) > 20 else self.nombre
        return '%s:%s' % (self.siglas,descripcion)