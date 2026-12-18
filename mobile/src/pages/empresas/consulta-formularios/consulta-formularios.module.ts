import { NgModule } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { IonicPageModule } from 'ionic-angular';

import { ConsultaFormulariosPage } from './consulta-formularios';

@NgModule({
  declarations: [
    ConsultaFormulariosPage,
  ],
  imports: [
    IonicPageModule.forChild(ConsultaFormulariosPage),
    TranslateModule.forChild()
  ],
  exports: [
    ConsultaFormulariosPage
  ]
})
export class ItemDetailPageModule { }
