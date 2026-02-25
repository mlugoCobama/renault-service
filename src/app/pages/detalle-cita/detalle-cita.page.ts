import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';

import { ActivatedRoute, Params } from '@angular/router';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { StorageServiceService } from 'src/app/services/storage-service.service';
import { ModalController, NavController } from '@ionic/angular';
import { ModalFirmaComponent } from './modal-firma/modal-firma.component';

import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

import { CitasServiceService } from 'src/app/services/citas-service.service';
import { PhotoService } from '../../services/photo.service';

@Component({
  selector: 'app-detalle-cita',
  templateUrl: './detalle-cita.page.html',
  styleUrls: ['./detalle-cita.page.scss'],
 
})
export class DetalleCitaPage implements OnInit  {

  public cita: any;

  public folio: any ;

  public formDetalleCita!: FormGroup;

  public isAlertOpen:boolean = false;

  public alertButtons = ['OK'];

  public message: string = '';
  
  public title: string = 'Advertencia';

  
  constructor(
    private citasService: CitasServiceService,
    public photoService: PhotoService,
    private route: ActivatedRoute,
    private localStorage: StorageServiceService,
    public formBuilder: FormBuilder,
    private modalCtrl: ModalController,
    public navCtrl: NavController
  ) { }

  ngOnInit() {
    this.route.params.subscribe((param : Params) => {
      this.folio = param['folio'];
      this.cita = this.localStorage.searchCita(param['folio']);
    });

    this.photoService.loadSaved();
    this.buildFormDatosInventario();    
  }

  public addPhotoToGallery() {
    this.photoService.addNewToGallery(this.folio);
  }

  private buildFormDatosInventario() {
    this.formDetalleCita = this.formBuilder.group({
      telefono: new FormControl(this.cita.telefono),
      num_entrada: new FormControl(null),
      antena: new FormControl(null),
      espejo: new FormControl(null),
      tapones: new FormControl(null),
      rines: new FormControl(null),
      tapon_gasolina: new FormControl(null),
      radio: new FormControl(null),
      encendedor: new FormControl(null),
      tapetes: new FormControl(null),
      llanta_refaccion: new FormControl(null),
      herramientas: new FormControl(null),
      reflejantes: new FormControl(null),
      extinguidor: new FormControl(null),
      cables_corriente: new FormControl(null),
      gato: new FormControl(null),
      objetos_valor: new FormControl(null),
      otros: new FormControl(null),
      vestiduras: new FormControl(null),
      cristales: new FormControl(null),
    });
  }

  public setOpen(isOpen: boolean) {
    this.isAlertOpen = isOpen;
  }

  public save() {

    const fotos = this.photoService.photos.filter(photo =>photo.folio === this.folio);

    if (this.formDetalleCita.value.telefono === null) {
    
      this.isAlertOpen = true;
      this.message = 'Debes ingresar un número teléfonico para enviar las notificaciones.'

    } else if (this.formDetalleCita.value.num_entrada === null) {

      this.isAlertOpen = true;
      this.message = 'Debes ingresar un número de entreda al vehiculo.'
    
    } else if (fotos.length == 0) {

      this.isAlertOpen = true;
      this.message = 'No se ha tomado ninguna evidencia fotografica.'

    } else {
      
      this.openModal();
    }
  }

  async openModal() {
    const modal = await this.modalCtrl.create({
      component: ModalFirmaComponent,
      animated: true,
    });
    modal.present();

    const { data, role } = await modal.onWillDismiss();

    if (role === 'confirm') {

      const dataForm = {
        form: this.formDetalleCita.value,
        fotos: this.photoService.photos.filter(photo =>photo.folio === this.folio),
        firma: data,
      }

      dataForm.form.citas_servicio_id = this.cita.id;
      dataForm.form.folio = this.cita.folio;
      
      this.citasService.save(dataForm).subscribe(response => {
        if (response.status) {
          this.isAlertOpen = true;
          this.title = 'Confirmación';
          this.message = response.message;
          this.navCtrl.pop()
        } else {
          this.isAlertOpen = true;
          this.title = 'Error';
          this.message = response.message;
        }
      });
      
      
    } else {
      modal.present();
    }
  }



}
