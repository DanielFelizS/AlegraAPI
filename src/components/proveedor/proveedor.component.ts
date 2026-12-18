import { Component, inject, OnInit } from '@angular/core';
import { ProveedorApiService } from '../../services/proveedor-api.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { IProveedor } from '../../models/apimodels.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-proveedor',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './proveedor.component.html',
  styleUrl: './proveedor.component.css'
})
export class ProveedorComponent {

  // productsList = productsList;
  proveedorList: IProveedor[] = [];

  private _apiService = inject(ProveedorApiService);

  private _router = inject(Router);

  irACrearProveedor(){
    this._router.navigate(['/crear-proveedor']);
  }

  ngOnInit(): void {
    this._apiService.Proveedores().subscribe((data: IProveedor[]) => {
      console.log(data);
      this.proveedorList = data;
    })
  }

  eliminar(id: number) {
    if (confirm('¿Estás seguro de que deseas eliminar este proveedor?')) {
    this._apiService.EliminarProveedor(id).subscribe({
      next: () => {
        this.proveedorList = this.proveedorList.filter(p => p.id !== id);
      },
      error: (err) => {
        console.error('Error al eliminar proveedor:', err);
      }
    });
   }
  }

}