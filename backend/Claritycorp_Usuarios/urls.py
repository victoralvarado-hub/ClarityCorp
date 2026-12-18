from django.conf.urls import include, url
from . import views

urlpatterns=[
    url(r'login/', views.LoginView.as_view(), name='autt_login'),
    url(r'logout/', views.LogoutView.as_view(), name='autt_logout'),
    url(r'logoutall/', views.LogoutAllView.as_view(), name='autt_logoutall'),
]