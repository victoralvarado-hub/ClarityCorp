import { NgModule } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { IonicPageModule } from 'ionic-angular';

import { ContactosPage } from './contactos';

@NgModule({
  declarations: [
    ContactosPage,
  ],
  imports: [
    IonicPageModule.forChild(ContactosPage),
    TranslateModule.forChild()
  ],
  exports: [
    ContactosPage
  ]
})
export class SearchPageModule { }
