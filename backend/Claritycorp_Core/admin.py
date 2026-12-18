from django.contrib import admin
from . import  models as coreModels

admin.site.register(coreModels.Cliente)
admin.site.register(coreModels.Empresa)
admin.site.register(coreModels.Personal)
admin.site.register(coreModels.Sucursal)
