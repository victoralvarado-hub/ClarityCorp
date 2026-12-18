import { Component, ViewChild } from '@angular/core';
import { IonicPage, Nav, NavController, MenuController } from 'ionic-angular';
import { LoginPage } from '../login/login';

import { MenuOptionModel, SideMenuContentComponent } from '../../shared/side-menu-content/side-menu-content.component';
//Menu
import { SideMenuSettings } from '../../shared/side-menu-content/side-menu-content.component';
import { MainPage } from '../../pages/pages';

import { Modulos } from '../../providers/providers';

import { GenericModel as Modulo } from '../../models/core';

@IonicPage()
@Component({
  selector: 'page-menu',
  templateUrl: 'menu.html'
})
export class MenuPage {
  // A reference to the ion-nav in our component
  @ViewChild(Nav) nav: Nav;

  // Get the instance to call the public methods
  @ViewChild(SideMenuContentComponent) sideMenu: SideMenuContentComponent;
  public options: Array<MenuOptionModel>;
  public subOptions: Array<MenuOptionModel>;
  //public option_modulos: Array<MenuOptionModel>;

  // Settings for the SideMenuComponent
	public sideMenuSettings: SideMenuSettings = {
		accordionMode: true,
		showSelectedOption: true,
		selectedOptionClass: 'my-selected-option',
		subOptionIndentation: {
			md: '56px',
			ios: '64px',
			wp: '56px'
		}
	};
  rootPage: any = 'ListMasterPage';
  listaModulos: any = [];


  constructor(public navCtrl: NavController,
              private menuCtrl: MenuController, public modulos: Modulos) {
    
    // used for an example of ngFor and navigation
    /*this.pages = [
      { title: 'Sign in', component: 'LoginPage' },
      { title: 'Signup', component: 'SignupPage' }
    ];*/
    //this.initializeOptions();
  }


  obtenerModulos(lista_modulos){
    let option_modulos: Array<MenuOptionModel>;
    option_modulos = new Array<MenuOptionModel>();
    for (let modulo of lista_modulos) {
      if (!modulo.submenu)
        option_modulos.push({
          iconName: modulo.nombre_icono,
          displayName:  modulo.titulo,
          component:  modulo.componente,
          selected: modulo.seleccionado,
          custom: modulo.enlace_adicional
        });
      else
        option_modulos.push({
          iconName: modulo.nombre_icono,
          displayName:  modulo.titulo,
          component:  modulo.componente,
          selected: modulo.seleccionado,
          custom: modulo.enlace_adicional,
          subItems: this.obtenerModulos(modulo.submenu)
        });
    }
    return option_modulos
  }


  ionViewCanEnter() {
      this.options = new Array<MenuOptionModel>();
      if(JSON.parse(localStorage.getItem("menu")))
        this.options = this.obtenerModulos(JSON.parse(localStorage.getItem("menu")))
      /*else{
        this.modulos.query('ClaritycorpApp').subscribe(
          resp => {this.listaModulos = resp.data_retorno;
            this.options = new Array<MenuOptionModel>();
            this.options = this.obtenerModulos(this.listaModulos)
            }
        )
      }*/
  }




  ionViewDidLoad() {
    console.log('Hello MenuPage Page');
  }

  openPage(page) {
    // Reset the content nav to have just this page
    // we wouldn't want the back button to show in this scenario
    this.nav.setRoot(page.component);
  }

  private initializeOptions(): void {
		this.options = new Array<MenuOptionModel>();

		// Load simple menu options
		// ------------------------------------------
		this.options.push({
			iconName: 'home',
			displayName: 'Empresas',
			component: 'ListMasterPage',
			// This option is already selected
			selected: true
		});

		this.options.push({
			iconName: 'analytics',
			displayName: 'Contactos',
			component: 'ContactosPage'
		});

    this.options.push({
      iconName: 'log-out',
      displayName: 'Logout',
      custom: {
        isLogout: true
      }
		});


		// Load options with nested items (with icons)
		// -----------------------------------------------
		/*this.options.push({
			displayName: 'Sub options with icons',
			subItems: [
				{
					iconName: 'basket',
					displayName: 'Sub Option 1',
					component: 'DetailsPage'
				},
				{
					iconName: 'bookmark',
					displayName: 'Sub Option 2',
					component: 'DetailsPage'
				}
			]
		});*/

		// Load options with nested items (without icons)
		// -----------------------------------------------
		/*this.options.push({
			displayName: 'Sub options without icons',
			subItems: [
				{
					displayName: 'Sub Option 4',
					component: 'DetailsPage'
				},
				{
					displayName: 'Sub Option 5',
					component: 'DetailsPage'
				},
				{
					displayName: 'Sub Option 6',
					component: 'DetailsPage'
				},
				{
					displayName: 'Sub Option 7',
					component: 'DetailsPage'
				}
			]
		});*/

		// Load special options
		// -----------------------------------------------
		/*this.options.push({
			displayName: 'Special options',
			subItems: [
				{
					iconName: 'log-in',
					displayName: 'Login',
					custom: {
						isLogin: true
					}
				},
				{
					iconName: 'log-out',
					displayName: 'Logout',
					custom: {
						isLogout: true
					}
				},
				{
					iconName: 'globe',
					displayName: 'Open Google',
					custom: {
						isExternalLink: true,
						externalUrl: 'https://example.org'
					}
				}
			]
		});*/
	}

  public selectOption(option: MenuOptionModel): void {
    this.menuCtrl.close().then(() => {

      if (option.custom && option.custom.isLogin) {
        //Login;
      } else if (option.custom && option.custom.isLogout) {
        //Do LogOut;
      } else if(option.custom && option.custom.isExternalLink) {
        let url = option.custom.externalUrl;
        window.open(url, '_blank');
      } else {
        // Redirect to the selected page
        this.nav.setRoot(option.component || MainPage, { 'title': option.displayName });
      }
    });
  }

  public collapseMenuOptions(): void {
    // Collapse all the options
    this.sideMenu.collapseAllOptions();
  }
}
