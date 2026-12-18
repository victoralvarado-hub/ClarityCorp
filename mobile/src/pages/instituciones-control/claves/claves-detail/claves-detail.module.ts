import { NgModule } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { IonicPageModule } from 'ionic-angular';

import { ClavesDetailPage } from './claves-detail';

@NgModule({
  declarations: [
    ClavesDetailPage,
  ],
  imports: [
    IonicPageModule.forChild(ClavesDetailPage),
    TranslateModule.forChild()
  ],
  exports: [
    ClavesDetailPage
  ]
})
export class ItemDetailPageModule { }
