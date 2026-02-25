import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StorageServiceService {

  constructor() { }

  setItem(key: string, value: any): void {
    localStorage.setItem(key, value);
  }

  // Get a value from local storage
  getItem(key: string): string | null {
    return localStorage.getItem(key);
  }

  // Remove a value from local storage
  removeItem(key: string): void {
    localStorage.removeItem(key);
  }

  // Clear all items from local storage
  clear(): void {
    localStorage.clear();
  }

  searchCita(folio: any) {

    const citas = this.getItem('citas');
    if (citas) {
      const dataCitas = JSON.parse(citas);
      const cita = dataCitas.find((c:any) => c.folio === folio);
      return cita;
    }

  }

}
