import { Component } from '@angular/core';
import { IonicPage, NavController,ViewController, ModalController, NavParams } from 'ionic-angular';

import { GenericModel as Contacto } from '../../../models/core';
import { Contactos } from '../../../providers/providers';

@IonicPage()
@Component({
  selector: 'page-contactos',
  templateUrl: 'contactos.html'
})
export class ContactosPage {

  currentContactos: any = [];
  listaContactos: any = [];


  constructor(public navCtrl: NavController, public navParams: NavParams,public viewCtrl: ViewController,
    public contactos: Contactos, public modalCtrl: ModalController) {
    this.obtenerContactos();
  }

  obtenerContactos(){
    this.contactos.query().subscribe(
      resp => {this.currentContactos = resp.data_retorno;
               this.listaContactos = resp.data_retorno;}
    )
  }


  getItems(ev) {
     // Reset items back to all of the items
     let listaContactosfiltrada: any;
     listaContactosfiltrada = this.listaContactos;

     // set val to the value of the ev target
     var val = ev.target.value;

     // if the value is an empty string don't filter the items
     if (val && val.trim() != '') {
       listaContactosfiltrada = listaContactosfiltrada.filter((contacto) => {
         var nombreContacto = contacto ['nombre1'] + ' ' + contacto ['apellido1'];
         var idContacto = contacto['identificacion'];
         return (
           nombreContacto.toLowerCase().indexOf(val.toLowerCase()) > -1 || idContacto.toLowerCase().indexOf(val.toLowerCase()) > -1);
       })
     }
     this.currentContactos = listaContactosfiltrada;
   }

  openItem(contacto: Contacto) {
    this.viewCtrl.dismiss(contacto);
  }

  cancel() {
    this.viewCtrl.dismiss();
  }

  addContacto() {
    let addModal = this.modalCtrl.create('IngresoContactoPage');
    addModal.onDidDismiss(Contacto => {
      if (Contacto) {
        this.currentContactos = this.obtenerContactos();
      }
    })
    addModal.present();
  }

}
