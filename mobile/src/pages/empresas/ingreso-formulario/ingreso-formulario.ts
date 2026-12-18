import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';

import { Empresas } from '../../../providers/providers';

@IonicPage()
@Component({
  selector: 'ingreso-formulario',
  templateUrl: 'ingreso-formulario.html'
})
export class IngresoFormulariosPage {
  item: any;
  public event = {
    timeStarts: '2017-11-22'
  }

  constructor(public navCtrl: NavController,
    navParams: NavParams,    
    empresas: Empresas) {
    this.item = navParams.get('item');
  }



}
