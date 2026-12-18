import 'rxjs/add/operator/map';

import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { GenericModel as Modulo } from '../../models/core';
import { Api } from '../api/api';

@Injectable()
export class Modulos {

  constructor(public http: Http, public api: Api) {
  }

  query(menu:string, params?: any) {
    return this.api.get('menus/'+menu+'/obtener_modulos.json', params)
      .map(resp => resp.json());
  }


  add(contacto: Modulo) {
    let seq = this.api.post('datoscontacto.json', contacto).share();

    seq
      .map(res => res.json())
      .subscribe(res => {
      }, err => {
        console.error('ERROR', err);
      });

    return seq;
  }


  delete(item: Modulo) {
  }

}
