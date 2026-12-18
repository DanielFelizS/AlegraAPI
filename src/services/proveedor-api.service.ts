import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ICrearProveedor, IProveedor } from '../models/apimodels.model';

@Injectable({
  providedIn: 'root'
})
export class ProveedorApiService {

  private apiUrl = 'https://localhost:7276/api/Proveedor';

  private http = inject(HttpClient);

  Proveedores(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  ProveedorPorId(id: number): Observable<IProveedor>{
    return this.http.get<IProveedor>(`${this.apiUrl}/${id}`);
  }

  CrearProveedor(item: ICrearProveedor): Observable<IProveedor> {
    return this.http.post<IProveedor>(this.apiUrl, item);
  }

    EditarProveedor(id: number, item: ICrearProveedor): Observable<IProveedor> {
      return this.http.put<IProveedor>(`${this.apiUrl}/${id}`, item);
    }

  EliminarProveedor(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
