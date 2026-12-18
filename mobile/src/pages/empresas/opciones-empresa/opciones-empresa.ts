import { Component } from '@angular/core';
import { IonicPage, NavController,ViewController, ModalController, NavParams } from 'ionic-angular';

import { GenericModel as Opcion } from '../../../models/core';

import { Modulos } from '../../../providers/providers';
import { GenericModel as Modulo } from '../../../models/core';

@IonicPage()
@Component({
  selector: 'opciones-empresa',
  templateUrl: 'opciones-empresa.html'
})
export class OpcionesEmpresaPage {

  items: any = [];
  itemExpandHeight: number = 100;

  modulos_opciones: any = [];
  opciones: any = [];
  items_opciones:  any = [];

  empresa: any;
  opcion: any;


  constructor(public navCtrl: NavController, public navParams: NavParams,public viewCtrl: ViewController,
    public modulos: Modulos, public modalCtrl: ModalController) {
        this.empresa = navParams.data.empresa;
        this.opcion = navParams.data.opcion;

  }

    consulta(item) {
      this.navCtrl.push('ConsultaFormulariosPage', {
        item: item
      });
    }

    expandItem(item){
        this.opciones.map((listItem) => {
            if(item == listItem){
                listItem.expanded = !listItem.expanded;
            } else {
                listItem.expanded = false;
            }
            return listItem;
        });
    }

    validaItem(){
      return false;
    }

    ionViewWillEnter() {
      if(this.opcion)
        this.modulos.query(this.opcion).subscribe(
          resp => {this.modulos_opciones = resp.data_retorno;
            this.items_opciones =[];
            this.opciones = [];
            for (let modulo of this.modulos_opciones) {
              let altura_desplegable = 0;
              if (modulo.submenu  && modulo.submenu.length > 0){
                altura_desplegable = modulo.submenu.length * 49
                for (let item of modulo.submenu) {
                    this.items_opciones.push({
                      titulo: item.titulo,
                      padre: modulo.titulo
                    });
                }
                this.opciones.push({
                    titulo: modulo.titulo,
                    expandHeight:  altura_desplegable,
                    expanded: false
                });
              }
            }
          }
        )
    }

  cancel() {
    this.viewCtrl.dismiss();
  }


}
