__author__ = 'Administrator'
from rest_framework.views import exception_handler
from rest_framework import status
from Claritycorp_Catalogos import  models as catalogoModels
from django.core.exceptions import ObjectDoesNotExist
from rest_framework import viewsets

class GenericResponseModelViewSet(viewsets.ModelViewSet):
    def dispatch(self, *args, **kwargs):
        response = super(GenericResponseModelViewSet, self).dispatch(*args, **kwargs)
        if not response.exception:
            response = format_generic_response(response)
        return response

def custom_exception_handler(exc, context):
    # Call REST framework's default exception handler first,
    # to get the standard error response.
    response = exception_handler(exc, context)
    # Now add the HTTP status code to the response.
    response = format_generic_response(response)
    return response

def format_generic_response(response):
    if response is not None:
        if 'detail' in response.data:
            del response.data['detail']
        codigo_response = str(response.status_code)
        mensaje_retorno = ''
        try:
            codigo_retorno = catalogoModels.Codigo_Retorno.objects.get(codigo=codigo_response)
        except ObjectDoesNotExist:
            codigo_retorno = None
        if codigo_retorno:
             codigo_response = codigo_retorno.codigo_referencia
             mensaje_retorno = codigo_retorno.descripcion
        else:
            mensaje_retorno = response.status_text
        generic_data_response={'codigo_respuesta':codigo_response, 'mensaje_respuesta': mensaje_retorno,'data_retorno':response.data}
        response.data = generic_data_response
    return response