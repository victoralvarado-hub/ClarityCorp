import { NgModule } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { IonicPageModule } from 'ionic-angular';

import { IngresoFormulariosPage } from './ingreso-formulario';

@NgModule({
  declarations: [
    IngresoFormulariosPage,
  ],
  imports: [
    IonicPageModule.forChild(IngresoFormulariosPage),
    TranslateModule.forChild()
  ],
  exports: [
    IngresoFormulariosPage
  ]
})
export class ItemDetailPageModule { }
