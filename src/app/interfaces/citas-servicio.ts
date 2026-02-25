export interface CitasServicio {
  folio: number;
  clave_empl: number;
  nombre_empl: string;
  fecha_cita: Date;
  nombre: string;
  apaterno: string;
  amaterno: string;
  rfc: string;
  telefono: string;
  domicilio: string;
  email: string;
  vin: string;
  placas: string;
  modelo: string;
  tipo: string;
  kilometraje: number;
  observaciones: string;
  color: string;
  anio: number;
  estatus: string;
  tipoCita: number;
}

export interface CitasServicioResponse {
  data: CitasServicio[];
  message: string;
  status: boolean;
}
