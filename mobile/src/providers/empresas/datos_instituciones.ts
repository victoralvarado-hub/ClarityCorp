import 'rxjs/add/operator/map';

import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { GenericModel as Clave } from '../../models/core';
import { Api } from '../api/api';

@Injectable()
export class Datos_Instituciones {

  constructor(public http: Http, public api: Api) {
  }

  query(params?: any) {
    return this.api.get('claves.json', params)
      .map(resp => resp.json());
  }


  add(clave: Clave) {
    let seq = this.api.post('claves.json', clave).share();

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



  delete(clave: Clave) {
  }

}
