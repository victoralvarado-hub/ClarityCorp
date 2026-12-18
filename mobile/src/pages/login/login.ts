import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { IonicPage, AlertController, MenuController, LoadingController, NavController, ToastController } from 'ionic-angular';

import { User } from '../../providers/providers';
import { Catalogos } from '../../providers/providers';
import { Modulos } from '../../providers/providers';
import { MainPage } from '../pages';

@IonicPage()
@Component({
  selector: 'page-login',
  templateUrl: 'login.html'
})
export class LoginPage {
  // The account fields for the login form.
  // If you're using the username field with or without email, make
  // sure to add it to the type
  account: { username: string, password: string } = {
    username: '',
    password: ''
  };
  loading: any;
  value: any;

  // Our translated text strings
  private loginErrorString: string;
  private loginAuthenticationErrorString: string;
  private mensaje: string;
  private data: any;

  constructor(public navCtrl: NavController,
    public user: User,
    public loadingCtrl: LoadingController,
    public toastCtrl: ToastController,
    public menu: MenuController,
    public modulos: Modulos,
    public translateService: TranslateService,
    public alertCtrl: AlertController,
    public catalogos: Catalogos) {

    this.translateService.get('LOGIN_ERROR').subscribe((value) => {
      this.loginErrorString = value;
    })
    this.translateService.get('LOGIN_AUTHENTICATION_ERROR').subscribe((value) => {
      this.loginAuthenticationErrorString = value;
    })
  }

  ionViewDidEnter() {
    // the root left menu should be disabled on the tutorial page
    this.menu.enable(false);
  }

  ionViewWillLeave() {
    // enable the root left menu when leaving the tutorial page
    this.menu.enable(true);
  }

  showLoader(){
    this.loading = this.loadingCtrl.create({
        content: 'Autenticando...'
    });

    this.loading.present();
  }

  // Attempt to login in through our User service
  doLogin() {
    this.showLoader();
    this.user.login(this.account).subscribe((resp) => {
      this.ObtenerCatalogos();
      this.navCtrl.setRoot(MainPage);
      /*this.catalogos.tipos_identificacion().subscribe((resp) => {
            console.log('Hello Login Page');
      });*/
    }, (err) => {
      this.loading.dismiss();
      //this.navCtrl.push(MainPage);
      // Unable to log in
      if (err.status == 401){
        this.mensaje = this.loginAuthenticationErrorString
      }else{
        this.mensaje = this.loginErrorString
      }

      /*let toast = this.toastCtrl.create({

        message: this.mensaje,
        duration: 9000,
        position: 'bottom'
      });
      toast.present();*/
      this.showAlert('',this.mensaje);

    });
  }

  ObtenerCatalogos() {
    this.catalogos.tipos_identificacion().subscribe(resp => {
            this.value = resp.data_retorno;
            localStorage.setItem('tipos_identificacion',JSON.stringify(this.value));
            console.log('Carga catalogo tipos_identificacion OK');
    }, (err) => {  });
    this.catalogos.tipos_empresa().subscribe(resp => {
            this.value = resp.data_retorno;
            localStorage.setItem('tipos_empresa',JSON.stringify(this.value));
            console.log('Carga catalogo tipos_empresa OK');
    }, (err) => {  });
    this.catalogos.periodos().subscribe(resp => {
            this.value = resp.data_retorno;
            localStorage.setItem('periodos',JSON.stringify(this.value));
            console.log('Carga catalogo periodos OK');
    }, (err) => {  });
    this.catalogos.instituciones_control().subscribe(resp => {
            this.value = resp.data_retorno;
            localStorage.setItem('instituciones_control',JSON.stringify(this.value));
            console.log('Carga catalogo intituciones_control OK');
    }, (err) => {  });
    this.modulos.query('ClaritycorpApp').subscribe(
      resp => {this.value = resp.data_retorno;
        localStorage.setItem('menu',JSON.stringify(this.value));
        console.log('Carga menu');
        }
    )
    this.modulos.query('TabEmpresas').subscribe(
      resp => {this.value = resp.data_retorno;
        localStorage.setItem('tabs',JSON.stringify(this.value));
        console.log('Carga tabs');
      }
    )
    this.loading.dismiss();

  }

  showAlert(title: string, mensaje: string) {
    let alert = this.alertCtrl.create({
      title: title,
      subTitle: mensaje,
      buttons: ['OK']
    });
    alert.present();
  }
}
