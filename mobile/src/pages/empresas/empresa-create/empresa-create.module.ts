import { NgModule } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { IonicPageModule } from 'ionic-angular';

import { EmpresaPage } from './empresa-create';

@NgModule({
  declarations: [
    EmpresaPage,
  ],
  imports: [
    IonicPageModule.forChild(EmpresaPage),
    TranslateModule.forChild()
  ],
  exports: [
    EmpresaPage
  ]
})
export class EmpresaCreatePageModule { }
