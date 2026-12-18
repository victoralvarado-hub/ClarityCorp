import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { IonicPage, NavController,NavParams } from 'ionic-angular';

import { Tab1Root } from '../../pages';
import { Tab2Root } from '../../pages';
import { Tab3Root } from '../../pages';

import { Modulos } from '../../../providers/providers';

@IonicPage()
@Component({
  selector: 'page-tabs',
  templateUrl: 'tabs-empresas.html'
})
export class TabsEmpresasPage {
  //tab1Root: any = Tab1Root;
  //tab2Root: any = Tab2Root;
  //tab3Root: any = Tab3Root;

  //tab1Title = " ";

  //tab2Title = "Empresa";
  //tab3Title = " ";
  empresa: any;
  modulos_tabs: any = [];
  tabs: any = [];

  constructor(public navCtrl: NavController,  public navParams: NavParams, public translateService: TranslateService,public modulos: Modulos) {
    this.empresa = navParams.get('empresa');

    if(JSON.parse(localStorage.getItem("tabs")))
      this.obtenerTabs(JSON.parse(localStorage.getItem("tabs")))

    /*translateService.get(['TAB1_TITLE', 'TAB2_TITLE', 'TAB3_TITLE']).subscribe(values => {
      this.tab1Title = values['TAB1_TITLE'];
      this.tab2Title = values['TAB2_TITLE'];
      this.tab3Title = values['TAB3_TITLE'];
    });*/

  //  this.modulos.query('ClaritycorpApp').subscribe(
  //    resp => {this.modulos_tabs = resp.data_retorno;
        //this.obtenerTabs(this.modulos_tabs)
        /*for (let modulo of this.modulos_tabs) {
          this.tabs.push({
            root: modulo.componente,
            tabTitle: modulo.titulo,
            tabIcon: modulo.nombre_icono
          });
        }*/
        /*this.tabs = [
            { tabTitle: "Schedule", root: this.tab2Root, tabIcon: "calendar" },
            { tabTitle: "Speakers", root: this.tab2Root, tabIcon: "contacts" },
            { tabTitle: "Map", root: this.tab2Root, tabIcon: "map" },
            { tabTitle: "About", root: this.tab2Root, tabIcon: "information-circle" }
          ];*/
  //    }
//    )
  }

  ionViewWillEnter(){

  }

  obtenerTabs(modulos)
  {
    for (let modulo of modulos) {
      this.tabs.push({
        root: modulo.componente,
        tabTitle: modulo.titulo,
        tabIcon: modulo.nombre_icono,
        datos_empresa : {
         empresa: this.empresa,
         opcion: modulo.enlace_adicional
         }
      });
    }
  }
}
