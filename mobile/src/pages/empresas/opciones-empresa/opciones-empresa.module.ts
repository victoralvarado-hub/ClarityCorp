import { NgModule } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { IonicPageModule } from 'ionic-angular';

import { OpcionesEmpresaPage } from './opciones-empresa';


// Custom components
import { ExpandableComponent } from '../../../components/expandable/expandable';


@NgModule({
  declarations: [
    OpcionesEmpresaPage,
    ExpandableComponent
  ],
  imports: [
    IonicPageModule.forChild(OpcionesEmpresaPage),
    TranslateModule.forChild()
  ],
  exports: [
    OpcionesEmpresaPage
  ]
})
export class SearchPageModule { }
