import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { CitasServicioResponse } from '../interfaces/citas-servicio';

@Injectable({
  providedIn: 'root'
})
export class CitasServiceService {

  constructor(private http: HttpClient) { }

  getAll() {
    return this.http.get<CitasServicioResponse>(`${environment.urlApi}renault/visor-citas/3`);
  }

  save(data: any) {
    return this.http.post<CitasServicioResponse>(`${environment.urlApi}renault/visor-citas`, data)
  }

}
