import { Component, inject } from '@angular/core';
import { IReporteActivoFijo } from '../../models/apimodels.model';
import { ReportesActivosApiService } from '../../services/reportes-activos-api.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reporte-activo-fijo',
  imports: [CommonModule],
  templateUrl: './reporte-activo-fijo.component.html',
  styleUrl: './reporte-activo-fijo.component.css'
})
export class ReporteActivoFijoComponent {
// productsList = productsList;
  reportesList: IReporteActivoFijo[] = [];

  private _apiService = inject(ReportesActivosApiService);

  // private _router = inject(Router);

  // irACrearProveedor(){
  //   this._router.navigate(['/crear-proveedor']);
  // }

  ngOnInit(): void {
    this._apiService.ReporteActivosFijos().subscribe((data: IReporteActivoFijo[]) => {
      console.log(data);
      this.reportesList = data;
    })
  }

}
