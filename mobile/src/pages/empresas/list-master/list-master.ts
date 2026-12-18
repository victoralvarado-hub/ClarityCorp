import { Component } from '@angular/core';
import { IonicPage, ModalController,AlertController, NavController, NavParams, ViewController } from 'ionic-angular';

import { GenericModel as Empresa, GenericModel as Catalogo} from '../../../models/core' ;
import { Empresas } from '../../../providers/providers';


@IonicPage()
@Component({
  selector: 'page-list-master',
  templateUrl: 'list-master.html'
})
export class ListMasterPage {
  currentEmpresas: Empresa[];
  listaEmpresas: any;
  data_retorno: any;
  mensaje: string
  respuesta: any;

  constructor(public navCtrl: NavController,
    public empresas: Empresas,
    public viewCtrl: ViewController,
    public alertCtrl: AlertController,
    public modalCtrl: ModalController) {
    this.obtenerEmpresas()
  }

  /**
   * The view loaded, let's query our items for the list
   */
  ionViewDidLoad() {
  }

  /**
   * Prompt the user to add a new item. This shows our ItemCreatePage in a
   * modal and then adds the new item to our data source if the user created one.
   */
  addEmpresa() {
      //this.viewCtrl.dismiss();
      //this.navCtrl.push('EmpresaPage');
    let addModal = this.modalCtrl.create('EmpresaPage');
    addModal.onDidDismiss(empresa => {
      if (empresa) {
        //this.empresas.add(empresa);
        this.obtenerEmpresas();
      }
    })
    addModal.present();

  }

  /**
   * Delete an item from the list of items.
   */
  deleteItem(empresa) {
    this.empresas.delete(empresa);
  }

  /**
   * Navigate to the detail page for this item
   */
  openItem(empresa: Empresa) {
    this.navCtrl.push('TabsEmpresasPage', {
      empresa: empresa
    });
  }


  obtenerEmpresas(){
    this.empresas.query().subscribe(
      resp => {
        this.currentEmpresas = resp.data_retorno;
        this.listaEmpresas = resp.data_retorno;
      }, (err) => {
        if (err.status == 401){
          if(localStorage.token)
            delete(localStorage.token)

          this.mensaje = 'ERROR_GENERAL'

          if(err._body )
          {
            this.respuesta = JSON.parse(err._body)
            if(this.respuesta.mensaje_respuesta)
              this.mensaje = this.respuesta.mensaje_respuesta
          }
          this.showAlert('',this.mensaje);
          this.navCtrl.push('LoginPage');
        }

    });
  }

  showAlert(title: string, mensaje: string) {
    let alert = this.alertCtrl.create({
      title: title,
      subTitle: mensaje,
      buttons: ['OK']
    });
    alert.present();
  }


  getItems(ev) {
    // Reset items back to all of the items
    let listaEmpresasfiltrada: any;
    listaEmpresasfiltrada = this.listaEmpresas;

    // set val to the value of the ev target
    var val = ev.target.value;

    // if the value is an empty string don't filter the items
    if (val && val.trim() != '') {
      listaEmpresasfiltrada = listaEmpresasfiltrada.filter((empresa) => {
        var nombreEmpresa = empresa ['nombre'];
        var idEmpresa = empresa['identificacion'];
        return (
          nombreEmpresa.toLowerCase().indexOf(val.toLowerCase()) > -1 || idEmpresa.toLowerCase().indexOf(val.toLowerCase()) > -1);
      })
    }
    this.currentEmpresas = listaEmpresasfiltrada;
  }
}
