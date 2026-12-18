import { Component, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Camera } from '@ionic-native/camera';
import { IonicPage, ModalController, NavController, ViewController,ToastController } from 'ionic-angular';
import { Contactos } from '../../../../providers/providers';
import { TranslateService } from '@ngx-translate/core';
import { GenericModel as Contacto} from '../../../../models/core' ;

@IonicPage()
@Component({
  selector: 'page-contrato-create',
  templateUrl: 'clave-create.html'
})
export class IngresoContactoPage {
  @ViewChild('fileInput') fileInput;
  currentContactos: Contacto[];
  isReadyToSave: boolean;
  private ingresoContactoErrorString: string;
  catalogo_tipoIdentificacion: any = [];

  item: any;
  respuesta: any;
  private mensaje: string;

  form: FormGroup;

  constructor(public navCtrl: NavController,
    public contactos: Contactos,
    public viewCtrl: ViewController,
    formBuilder: FormBuilder,
    public toastCtrl: ToastController,
    public translateService: TranslateService,
    public camera: Camera,
    public modalCtrl: ModalController) {
    this.ObtenerCatalogos();
    this.form = formBuilder.group({
      //profilePic: [''],
      identificacion: ['', Validators.required],
      tipo_identificacion: ['C', Validators.required],
      nombre1: ['', Validators.required],
      nombre2: [''],
      apellido1: ['', Validators.required],
      apellido2: [''],
      emails: ['',],
      celular: ['',],
      telefono1: ['',],
      telefono2: ['',],
      direccion: ['',]
    });

    this.translateService.get('INGRESO_CONTACTO_ERROR').subscribe((value) => {
      this.ingresoContactoErrorString = value;
    })

    // Watch the form for changes, and
    this.form.valueChanges.subscribe((v) => {
      this.isReadyToSave = this.form.valid;
    });
  }

  ionViewDidLoad() {

  }

  ObtenerCatalogos(){
      this.catalogo_tipoIdentificacion = JSON.parse(localStorage.getItem("tipos_identificacion"))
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
  }

  /**
   * The user is done and wants to create the item, so return it
   * back to the presenter.
   */
  done() {
    if (!this.form.valid) { return; }

    this.contactos.add(this.form.value).subscribe((resp) => {
      this.viewCtrl.dismiss(this.form.value);
    }, (err) => {
      // Unable to log in
      this.mensaje = this.ingresoContactoErrorString

      if(err._body )
        this.respuesta = JSON.parse(err._body)

        if(this.respuesta.mensaje_respuesta)
          this.mensaje = this.respuesta.mensaje_respuesta


      let toast = this.toastCtrl.create({

        message: this.mensaje,
        duration: 6000,
        position: 'bottom'
      });
      toast.present();
    });


  }
  getItems(ev) {
    // Reset items back to all of the items
    //this.initializeItems();

    // set val to the value of the ev target
    var val = ev.target.value;

    // if the value is an empty string don't filter the items
    if (val && val.trim() != '') {
      this.currentContactos = this.currentContactos.filter((Empresa) => {
        return (Empresa['nombre'].toLowerCase().indexOf(val.toLowerCase()) > -1);
      })
    }
  }
}
