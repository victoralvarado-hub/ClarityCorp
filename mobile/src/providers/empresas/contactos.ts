import 'rxjs/add/operator/map';

import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { GenericModel as Contacto } from '../../models/core';
import { Api } from '../api/api';

@Injectable()
export class Contactos {

  constructor(public http: Http, public api: Api) {
  }

  query(params?: any) {
    return this.api.get('datoscontacto.json', params)
      .map(resp => resp.json());
  }


  add(contacto: Contacto) {
    let seq = this.api.post('datoscontacto.json', contacto).share();

    seq
      .map(res => res.json())
      .subscribe(res => {
        // If the API returned a successful response, mark the user as logged in
        /*if (res.codigo_respuesta == '200') {
          this._loggedIn(res);
        } else {
        }*/
      }, err => {
        console.error('ERROR', err);
      });

    return seq;
  }

  

  delete(item: Contacto) {
  }

}
