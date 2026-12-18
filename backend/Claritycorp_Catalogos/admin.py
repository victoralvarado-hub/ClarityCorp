from django.contrib import admin
from . import models as catalogosModels
# Register your models here.
admin.site.register(catalogosModels.Codigo_Retorno)
admin.site.register(catalogosModels.Tipo_Identificacion)
admin.site.register(catalogosModels.Tipo_Empresa)
admin.site.register(catalogosModels.Institucion_Control)