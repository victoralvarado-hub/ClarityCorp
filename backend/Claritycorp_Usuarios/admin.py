from django.contrib import admin
from . import models
# Register your models here.
admin.site.register(models.Perfil)

@admin.register(models.AuthToken)
class AuthTokenAdmin(admin.ModelAdmin):
    list_display = ('digest', 'user', 'created',)
    fields = ()