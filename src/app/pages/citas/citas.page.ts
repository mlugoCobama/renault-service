import { Component, OnInit } from '@angular/core';
import { CitasServiceService } from '../../services/citas-service.service';
import { CitasServicio } from '../../interfaces/citas-servicio';
import { StorageServiceService } from '../../services/storage-service.service';
import { LoadingService } from '../../services/loading.service';

@Component({
  selector: 'app-citas',
  templateUrl: './citas.page.html',
  styleUrls: ['./citas.page.scss'],
})
export class CitasPage implements OnInit {

  public dataCitas: CitasServicio[] = [];

  constructor(
    private citasService: CitasServiceService,
    private loading: LoadingService,
    private localStorage: StorageServiceService
  ) { }

  ngOnInit() {
    this.loading.showSpinner();
    this.getAll();
  }

  private getAll() {
    this.citasService.getAll().subscribe(data => {
      if (data.status) {
        this.dataCitas = data.data;
        this.localStorage.setItem('citas', JSON.stringify(this.dataCitas));
        this.loading.stopSpinner();
      } else {
        console.log(data.message);

      }
    });
  }



}
