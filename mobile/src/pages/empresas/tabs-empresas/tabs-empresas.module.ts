import { NgModule } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { IonicPageModule } from 'ionic-angular';

import { TabsEmpresasPage } from './tabs-empresas';

@NgModule({
  declarations: [
    TabsEmpresasPage,
  ],
  imports: [
    IonicPageModule.forChild(TabsEmpresasPage),
    TranslateModule.forChild()
  ],
  exports: [
    TabsEmpresasPage
  ]
})
export class TabsPageModule { }
