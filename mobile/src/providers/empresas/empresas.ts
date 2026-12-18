import 'rxjs/add/operator/map';

import { Injectable } from '@angular/core';
import { Http } from '@angular/http';

import { GenericModel as Empresa } from '../../models/core';
import { Api } from '../api/api';

@Injectable()
export class Empresas {

  constructor(public http: Http, public api: Api) {
  }

  query(params?: any) {
    return this.api.get('empresas.json', params)
      .map(resp => resp.json());
  }

  add(empresa: Empresa) {
    let seq = this.api.post('empresas.json', empresa).share();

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

  delete(item: Empresa) {
  }

}
