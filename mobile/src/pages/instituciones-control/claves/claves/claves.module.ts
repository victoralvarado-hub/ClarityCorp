import { NgModule } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { IonicPageModule } from 'ionic-angular';

import { ClavePage } from './claves';

@NgModule({
  declarations: [
    ClavePage,
  ],
  imports: [
    IonicPageModule.forChild(ClavePage),
    TranslateModule.forChild()
  ],
  exports: [
    ClavePage
  ]
})
export class ListMasterPageModule { }
