import { NgModule } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { IonicPageModule } from 'ionic-angular';

import { MenuPage } from './menu';

// Custom components
import { SideMenuContentComponent } from '../../shared/side-menu-content/side-menu-content.component';


@NgModule({
  declarations: [
    MenuPage,
    SideMenuContentComponent
  ],
  imports: [
    IonicPageModule.forChild(MenuPage),
    TranslateModule.forChild()
  ],
  exports: [
    MenuPage
  ]
})
export class MenuPageModule { }
