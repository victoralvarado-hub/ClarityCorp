import { NgModule } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { IonicPageModule } from 'ionic-angular';

import { IngresoContactoPage } from './contacto-create';

@NgModule({
  declarations: [
    IngresoContactoPage,
  ],
  imports: [
    IonicPageModule.forChild(IngresoContactoPage),
    TranslateModule.forChild()
  ],
  exports: [
    IngresoContactoPage
  ]
})
export class EmpresaCreatePageModule { }
