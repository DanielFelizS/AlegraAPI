import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IReporteActivoFijo } from '../models/apimodels.model';

@Injectable({
  providedIn: 'root'
})
export class ReportesActivosApiService {

private apiUrl = 'https://localhost:7276/api/ReporteActivosFijos';

  private http = inject(HttpClient);

  ReporteActivosFijos(): Observable<IReporteActivoFijo[]> {
    return this.http.get<IReporteActivoFijo[]>(this.apiUrl);
  }

  ResumenActivosFijos(): Observable<any[]>{
    return this.http.get<any[]>(`${this.apiUrl}/$resumen`);
  }

}
