import 'rxjs/add/operator/map';

import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { GenericModel as Catalogo } from '../../models/core';
import { Api } from '../api/api';

@Injectable()
export class Catalogos {
  respuesta: any;

  constructor(public http: Http, public api: Api) {
  }

  tipos_identificacion(params?: any) {
    return this.api.get('catalogos/tipos_identificacion.json', params)
      .map(resp => resp.json());
  }

  tipos_empresa(params?: any) {
    return this.api.get('catalogos/tipos_empresa.json', params)
      .map(resp => resp.json());
  }

  instituciones_control(params?: any) {
    return this.api.get('catalogos/instituciones_control.json', params)
      .map(resp => resp.json());
  }

  tipos_declaracion(params?: any) {
    return this.api.get('catalogos/tipos_declaracion.json', params)
      .map(resp => resp.json());
  }

  tipos_declaracion_supercia(params?: any) {
    return this.api.get('catalogos/tipos_declaracion_supercia.json', params)
      .map(resp => resp.json());
  }

  tipos_anexo(params?: any) {
    return this.api.get('catalogos/tipos_anexo.json', params)
      .map(resp => resp.json());
  }

  periodos(params?: any) {
    return this.api.get('catalogos/periodos.json', params)
      .map(resp => resp.json());
  }

  tipos_planilla(params?: any) {
    return this.api.get('catalogos/periodos.json', params)
      .map(resp => resp.json());
  }

  tipos_documentos_supercia(params?: any) {
    return this.api.get('catalogos/periodos.json', params)
      .map(resp => resp.json());
  }

  tipod_documentos_personal(params?: any) {
    return this.api.get('catalogos/periodos.json', params)
      .map(resp => resp.json());
  }
  


  add(catalogo: Catalogo) {
    let seq = this.api.post('datoscontacto.json', catalogo).share();

    seq
      .map(res => res.json())
      .subscribe(res => {
      }, err => {
        console.error('ERROR', err);
      });

    return seq;
  }


  delete(item: Catalogo) {
  }

}
