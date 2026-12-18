import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams, ModalController } from 'ionic-angular';

import { Empresas } from '../../../providers/providers';

@IonicPage()
@Component({
  selector: 'consulta-formularios',
  templateUrl: 'consulta-formularios.html'
})
export class ConsultaFormulariosPage {
  item: any;
  public event = {
    timeStarts: '2017-11-22'
  }

  constructor(public navCtrl: NavController,
    navParams: NavParams,
    public modalCtrl: ModalController,
    empresas: Empresas) {
    this.item = navParams.get('item');
  }

  addFormulario() {
      //this.viewCtrl.dismiss();
      //this.navCtrl.push('EmpresaPage');
    let addModal = this.modalCtrl.create('IngresoFormulariosPage',{item: this.item});
    addModal.onDidDismiss(empresa => {
      if (empresa) {
        //this.empresas.add(empresa);
        //this.obtenerEmpresas();
      }
    })
    addModal.present();

  }

}
