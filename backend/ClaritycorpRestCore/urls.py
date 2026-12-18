"""ClaritycorpRestCore URL Configuration

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/1.11/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  url(r'^$', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  url(r'^$', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.conf.urls import url, include
    2. Add a URL to urlpatterns:  url(r'^blog/', include('blog.urls'))
"""
from django.conf.urls import url, include
from django.contrib import admin
from rest_framework.routers import DefaultRouter
from Claritycorp_Core import views as CoreViews
from Claritycorp_Usuarios import views as VistasUsuario
from Claritycorp_Catalogos import views as VistasCatalogos
from Claritycorp_Core import views as VistasCore
from rest_framework.authtoken import views
from django.conf.urls import handler404,handler500,handler403



router = DefaultRouter()
router.register(r'users',VistasUsuario.UserViewSet)
router.register(r'clientes',VistasCore.ClienteViewSet)
router.register(r'empresas',VistasCore.EmpresaViewSet)
router.register(r'personal',VistasCore.PersonalViewSet)
router.register(r'sucursales',VistasCore.SucursalViewSet)
router.register(r'codigos_retornos',VistasCatalogos.CodigoRetornoViewSet)
router.register(r'tipos_identificacion',VistasCatalogos.TipoIdentificacionViewSet)
router.register(r'tipos_empresa',VistasCatalogos.TipoEmpresaViewSet)
router.register(r'instituciones_control',VistasCatalogos.InstitucionControlViewSet)



urlpatterns = [
    url(r'^admin/', admin.site.urls),
    url(r'^', include(router.urls)),
    url(r'^api-token-auth/', views.obtain_auth_token),
    #url(r'^login/', VistasUsuario.LoginView.as_view()),
    url(r'^', include('Claritycorp_Usuarios.urls')),
]

handler404 = CoreViews.error_page
handler500 = CoreViews.error_server
#handler403 = CoreViews.error_autorizacion
