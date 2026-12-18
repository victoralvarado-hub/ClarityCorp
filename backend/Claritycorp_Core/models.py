from django.db import models

# Create your models here.

class Empresa(models.Model):
    identificacion = models.CharField(max_length=20)
    nombre = models.CharField(max_length=50)
    tipo = models.CharField(max_length=1)
    codigo_actividad = models.CharField(max_length=20)
    obligado_contabilidad = models.BooleanField(default=False)
    tipo_identificacion = models.CharField(max_length=1)
    estado = models.CharField(max_length=1)

    def __str__(self):
        return '%s' % self.nombre

class Cliente(models.Model):
    identificacion = models.CharField(max_length=45)
    nombre1 = models.CharField(max_length=45)
    nombre2 = models.CharField(max_length=45, blank=True, null=True)
    apellidos1 = models.CharField(max_length=45)
    tipo_identificacion = models.CharField(max_length=1)
    telefono1 = models.CharField(max_length=20, blank=True, null=True)
    telefono2 = models.CharField(max_length=20, blank=True, null=True)
    email = models.CharField(max_length=80, blank=True, null=True)
    celular = models.CharField(max_length=10, blank=True, null=True)
    direccion = models.CharField(max_length=300, blank=True, null=True)
    empresas = models.ManyToManyField(Empresa)
    estado = models.CharField(max_length=1)

    def __str__(self):
        return '%s %s' % (self.apellidos1,self.nombre1)

#class EmpresaCliente(models.Model):
#    id_empresa = models.ForeignKey(Empresa, models.DO_NOTHING, db_column='id_empresa')
#    id_cliente = models.ForeignKey(Cliente, models.DO_NOTHING, db_column='id_cliente')

class Personal(models.Model):
    #id_empresa = models.ForeignKey(Empresa, models.DO_NOTHING, db_column='id_empresa')
    empresa = models.ForeignKey(Empresa,on_delete=models.CASCADE)
    identificacion = models.CharField(max_length=30)
    tipo_identificacion = models.CharField(max_length=1)
    nombre1 = models.CharField(max_length=45)
    nombre2 = models.CharField(max_length=45, blank=True, null=True)
    apellido1 = models.CharField(max_length=45)
    apellido2 = models.CharField(max_length=45, blank=True, null=True)
    codigo_cargo = models.CharField(max_length=50)
    codigo_sectorial = models.CharField(max_length=50, blank=True, null=True)
    telefono = models.CharField(max_length=20, blank=True, null=True)
    celular = models.CharField(max_length=10, blank=True, null=True)
    email = models.CharField(max_length=80, blank=True, null=True)
    direccion = models.CharField(max_length=200, blank=True, null=True)
    fecha_entrada = models.DateTimeField()
    fecha_salida = models.DateTimeField()
    numero_cargas = models.IntegerField()
    estado = models.CharField(max_length=1)

    def __str__(self):
        return '%s' % self.nombre1

class Sucursal(models.Model):
    #id_empresa = models.ForeignKey(Empresa, models.DO_NOTHING, db_column='id_empresa')
    empresa = models.ForeignKey(Empresa,on_delete=models.CASCADE)
    nombre = models.CharField(unique=True, max_length=50, blank=True, null=True)
    direccion = models.CharField(max_length=200, blank=True, null=True)
    telefono = models.CharField(max_length=20, blank=True, null=True)
    estado = models.CharField(unique=True, max_length=1, blank=True, null=True)

    def __str__(self):
        return '%s' % self.nombre
