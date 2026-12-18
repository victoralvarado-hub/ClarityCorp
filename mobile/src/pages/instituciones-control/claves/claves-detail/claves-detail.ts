import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';

import { Datos_Instituciones } from '../../../../providers/providers';

@IonicPage()
@Component({
  selector: 'page-claves-detail',
  templateUrl: 'claves-detail.html'
})
export class ClavesDetailPage {
  empresa: any;

  constructor(public navCtrl: NavController, navParams: NavParams, empresas: Datos_Instituciones) {
    this.empresa = navParams.get('empresa');
  }

}
