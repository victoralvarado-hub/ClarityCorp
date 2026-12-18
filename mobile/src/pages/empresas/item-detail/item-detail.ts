import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';

import { Empresas } from '../../../providers/providers';

@IonicPage()
@Component({
  selector: 'page-item-detail',
  templateUrl: 'item-detail.html'
})
export class ItemDetailPage {
  empresa: any;

  constructor(public navCtrl: NavController, navParams: NavParams, empresas: Empresas) {
    this.empresa = navParams.get('empresa');
  }

}
