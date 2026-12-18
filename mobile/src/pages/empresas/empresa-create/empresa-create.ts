import { Component, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Camera } from '@ionic-native/camera';
import { IonicPage, AlertController, ModalController, NavController, ViewController,ToastController } from 'ionic-angular';
import { Empresas } from '../../../providers/providers';
import { TranslateService } from '@ngx-translate/core';
import { GenericModel as Contacto} from '../../../models/core' ;

@IonicPage()
@Component({
  selector: 'page-empresa-create',
  templateUrl: 'empresa-create.html'
})
export class EmpresaPage {
  @ViewChild('fileInput') fileInput;
  currentContactos: Contacto[];
  listaContactos: any = [];
  datosContactos: string[];
  catalogo_tipoIdentificacion: any = [];
  catalogo_tipoEmpresa: any = [];
  catalogo_periodo: any = [];
  isReadyToSave: boolean;
  private ingresoEmpresaErrorString: string;

  item: any;
  respuesta: any;
  private mensaje: string;

  form: FormGroup;

  constructor(public navCtrl: NavController,
    public empresas: Empresas,
    public viewCtrl: ViewController,
    formBuilder: FormBuilder,
    public toastCtrl: ToastController,
    public translateService: TranslateService,
    public camera: Camera,
    public alertCtrl: AlertController,
    public modalCtrl: ModalController) {
    this.ObtenerCatalogos();
    this.form = formBuilder.group({
      //profilePic: [''],
      identificacion: ['', Validators.required],
      nombre: ['', Validators.required],
      tipo_empresa: ['N', Validators.required],
      tipo_identificacion: ['C', Validators.required],
      periodo_declaracion: ['M', Validators.required],
      obligado_contabilidad: ['false',],
      capital: ['0',Validators.required],
      numero_expediente: [''],
      codigo_actividad: [''],
      datoscontactos: ['', Validators.required],
      fecha_vencimiento_noveno_digito: ['0', Validators.required]
    });

    this.translateService.get('INGRESO_EMPRESA_ERROR').subscribe((value) => {
      this.ingresoEmpresaErrorString = value;
    })

    // Watch the form for changes, and
    this.form.valueChanges.subscribe((v) => {
      this.isReadyToSave = this.form.valid;
    });

    this.currentContactos=[];
    this.datosContactos=[];
    this.listaContactos=[];
  }

  ionViewDidLoad() {

  }

  getPicture() {
    if (Camera['installed']()) {
      this.camera.getPicture({
        destinationType: this.camera.DestinationType.DATA_URL,
        targetWidth: 96,
        targetHeight: 96
      }).then((data) => {
        this.form.patchValue({ 'profilePic': 'data:image/jpg;base64,' + data });
      }, (err) => {
        alert('Unable to take photo');
      })
    } else {
      this.fileInput.nativeElement.click();
    }
  }

  processWebImage(event) {
    let reader = new FileReader();
    reader.onload = (readerEvent) => {

      let imageData = (readerEvent.target as any).result;
      this.form.patchValue({ 'profilePic': imageData });
    };

    reader.readAsDataURL(event.target.files[0]);
  }

  getProfileImageStyle() {
    return 'url(' + this.form.controls['profilePic'].value + ')'
  }

  /**
   * The user cancelled, so we dismiss without sending data back.
   */
  cancel() {
    this.viewCtrl.dismiss();
    //this.navCtrl.push('ListMasterPage');
  }

  /**
   * The user is done and wants to create the item, so return it
   * back to the presenter.
   */
  done() {
    if (!this.form.valid) { return; }

    this.empresas.add(this.form.value).subscribe((resp) => {
      this.viewCtrl.dismiss(this.form.value);
    }, (err) => {

      if (err.status == 401){
        if(localStorage.token)
          delete(localStorage.token)
        this.navCtrl.push('LoginPage');
      }else{
        // Unable to log in
        this.mensaje = this.ingresoEmpresaErrorString

        if(err._body )
          this.respuesta = JSON.parse(err._body)

        if(this.respuesta.mensaje_respuesta)
          this.mensaje = this.respuesta.mensaje_respuesta

          this.showAlert('',this.mensaje);
      }
    });
  }

  showAlert(title: string, mensaje: string) {
    let alert = this.alertCtrl.create({
      title: title,
      subTitle: mensaje,
      buttons: ['OK']
    });
    alert.present();
  }

  ObtenerCatalogos(){
      this.catalogo_tipoIdentificacion = JSON.parse(localStorage.getItem("tipos_identificacion"))
      this.catalogo_tipoEmpresa = JSON.parse(localStorage.getItem("tipos_empresa"))
      this.catalogo_periodo = JSON.parse(localStorage.getItem("periodos"))
  }


  getItems(ev) {
     // Reset items back to all of the items
     let listaContactosfiltrada: any;
     listaContactosfiltrada = this.listaContactos;

     // set val to the value of the ev target
     var val = ev.target.value;

     // if the value is an empty string don't filter the items
     if (val && val.trim() != '') {
       listaContactosfiltrada = listaContactosfiltrada.filter((contacto) => {
         var nombreContacto = contacto ['nombre1'] + ' ' + contacto ['apellido1'];
         var idContacto = contacto['identificacion'];
         return (
           nombreContacto.toLowerCase().indexOf(val.toLowerCase()) > -1 || idContacto.toLowerCase().indexOf(val.toLowerCase()) > -1);
       })
     }
     this.currentContactos = listaContactosfiltrada;
   }

  addContacto() {
    let addModal = this.modalCtrl.create('ContactosPage');
    addModal.onDidDismiss(contacto => {
      if (contacto) {
        this.currentContactos.push(contacto);
        this.listaContactos.push(contacto);
        this.datosContactos.push(contacto['id']);
        this.form.controls['datoscontactos'].setValue(this.datosContactos);
      }
    })
    addModal.present();
  }

}
