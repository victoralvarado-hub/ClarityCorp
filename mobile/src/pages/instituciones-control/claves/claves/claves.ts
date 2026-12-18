import { Component } from '@angular/core';
import { IonicPage, ModalController,AlertController, NavController, NavParams, ViewController } from 'ionic-angular';
import { Clipboard as Clipboard_mobile } from '@ionic-native/clipboard';
import { GenericModel as Clave} from '../../../../models/core' ;
import { Datos_Instituciones } from '../../../../providers/providers';
import * as Clipboard from 'clipboard/dist/clipboard.min.js';

@IonicPage()
@Component({
  selector: 'page-clave',
  templateUrl: 'claves.html'
})
export class ClavePage {
  currentClaves: Clave[];
  listaClaves: any;
  data_retorno: any;
  clipboardPsw: any
  clipboardUsr: any
  mensaje: string
  respuesta: any;
  catalogo_institucionesControl: any = [];

  constructor(public navCtrl: NavController,
    public datos_instituciones: Datos_Instituciones,
    public viewCtrl: ViewController,
    public alertCtrl: AlertController,
    public modalCtrl: ModalController) {
    this.clipboardPsw = new Clipboard('#cpyPwd');
    this.ObtenerCatalogos();
    this.obtenerEmpresas();
  }

  /**
   * The view loaded, let's query our items for the list
   */
  copyTextToClipboard(sourceCode) {
	var textArea = document.createElement("textarea");

	textArea.style.position = 'fixed';
	textArea.style.top = "0";
	textArea.style.left = "0";
	textArea.style.width = '2em';
	textArea.style.height = '2em';
	textArea.style.padding = "0";
	textArea.style.border = 'none';
	textArea.style.outline = 'none';
	textArea.style.boxShadow = 'none';
	textArea.style.background = 'transparent';
	textArea.value = sourceCode
	document.body.appendChild(textArea);
	textArea.select();
	try {
	  var successful = document.execCommand('copy');
	  var msg = successful ? 'successful' : 'unsuccessful';
	  console.log('Copying text command was ' + msg);
	} catch (err) {
	  console.log('Oops, unable to copy');
	}
	document.body.removeChild(textArea);
  }

  ionViewDidLoad() {
  }

  /**
   * Prompt the user to add a new item. This shows our ItemCreatePage in a
   * modal and then adds the new item to our data source if the user created one.
   */
  addClave() {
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

  SetColorInstitucion(institucion: string){
    let color: string;
    switch(institucion){
      case "SRI":
        color = "primary";
        break;
      case "IESS":
          color = "secondary";
          break;
      case "MRL":
            color = "danger";
            break;
      case "SUPERCIA":
            color = "cyan";
            break;
    }
    return color;
  }

  ObtenerCatalogos(){
      this.catalogo_institucionesControl = JSON.parse(localStorage.getItem("instituciones_control"))
  }

  /**
   * Delete an item from the list of items.
   */
  deleteItem(empresa) {
    this.datos_instituciones.delete(empresa);
  }

  /**
   * Navigate to the detail page for this item
   */
  openItem(item: Clave) {
    this.navCtrl.push('ItemDetailPage', {
      item: item
    });
  }
  obtenerEmpresas(){
    this.datos_instituciones.query().subscribe(
      resp => {
        this.currentClaves = resp.data_retorno;
        this.listaClaves = resp.data_retorno;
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
    let listaClavesFiltradas: any;
    listaClavesFiltradas = this.listaClaves;

    // set val to the value of the ev target
    var val = ev.target.value;

    // if the value is an empty string don't filter the items
    if (val && val.trim() != '') {
      listaClavesFiltradas = listaClavesFiltradas.filter((clave) => {
        var nombreEmpresa = String(clave ['nombre_empresa']);
        return (nombreEmpresa.toLowerCase().indexOf(val.toLowerCase()) > -1);
      })
    }
    this.currentClaves = listaClavesFiltradas;
  }
}
