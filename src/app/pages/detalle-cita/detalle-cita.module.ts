import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule,ReactiveFormsModule } from '@angular/forms';

import { IonAlert, IonButton, IonicModule } from '@ionic/angular';

import { DetalleCitaPageRoutingModule } from './detalle-cita-routing.module';

import { DetalleCitaPage } from './detalle-cita.page';
import { ModalFirmaComponent } from './modal-firma/modal-firma.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DetalleCitaPageRoutingModule,
    ReactiveFormsModule,
  ],
  declarations: [DetalleCitaPage, ModalFirmaComponent]
})
export class DetalleCitaPageModule {}
