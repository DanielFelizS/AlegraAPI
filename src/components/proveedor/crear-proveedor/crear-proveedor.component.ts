import { IProveedor } from './../../../models/apimodels.model';
import { Component, inject, OnInit } from '@angular/core';
import { ProveedorApiService } from '../../../services/proveedor-api.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-crear-proveedor',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './crear-proveedor.component.html',
  styleUrl: './crear-proveedor.component.css'
})
export class CrearProveedorComponent implements OnInit {
  
  proveedorList: IProveedor[] = [];
  editId: number | null = null;
  editName: string = '';
  editRnc: string = '';
  editTelefono: string = '';
  editEmail: string = '';
  editProvince: string = '';
  editMunicipality: string = '';

  private dataService = inject(ProveedorApiService);
  private fb = inject(FormBuilder);

  ngOnInit() {
    this.loadItems();
  }

  form = this.fb.group({
    nombre: ['', Validators.required],
    // rnc: ['', [Validators.required, Validators.pattern(/^\d{9}$|^\d{11}$/)]], // Solo números
    // telefono: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      rnc: ['', [Validators.required, Validators.pattern(/^\d{9}$/)]], // Solo 9 dígitos exactos]], // Solo números
    telefono: ['', [Validators.required]],
    email: ['', [Validators.email, Validators.required]],
    provincia: [''],
    municipio: ['']
  });

  onSubmit() {
    console.log(this.form);
    // Aquí puedes hacer la petición HTTP al backend
  }

  hasErrors(controlName: string, errorType: string){
    return this.form.get(controlName)?.hasError(errorType) && this.form.get(controlName)?.touched;
  }

  loadItems() {
    this.dataService.Proveedores().subscribe((response) => {
      this.proveedorList = response;
    });
  }

  crearProveedor() {
  if (this.form.invalid) {
    this.form.markAllAsTouched();
    return;
  }

  const proveedor = {
    Name: this.form.value.nombre!,
    RNC: this.form.value.rnc!,
    Telefono: this.form.value.telefono!,
    Email: this.form.value.email!,
    Address: {
      Province: this.form.value.provincia || '',
      Municipality: this.form.value.municipio || ''
    }
  };

  // Suscribirse al Observable
  
  this.dataService.CrearProveedor(proveedor).subscribe({
    next: (proveedorCreado: IProveedor) => {
      console.log('Proveedor creado exitosamente:', proveedorCreado);
      
      // Actualizar la lista local agregando el nuevo proveedor
      this.proveedorList.push(proveedorCreado);

      // Desactivar loading
      
      // Resetear el formulario
      this.form.reset();
      
      // Opcional: Mostrar mensaje de éxito
      alert('Proveedor creado exitosamente');
    },
    error: (error) => {
      console.error('Error al crear proveedor:', error);
      
      // Manejo de errores específicos
      if (error.status === 400) {
        alert('Datos inválidos. Por favor revisa los campos.');
      } else if (error.status === 500) {
        alert('Error del servidor. Intenta nuevamente.');
      } else {
        alert('Error al crear el proveedor.');
      }
    }
  });
}

  editItem(item: any) {
    this.editId = item.id;
    this.editName = item.name;
    this.editRnc = item.rnc;
    this.editTelefono = item.telefono;
    this.editEmail = item;
    this.editProvince = item.address.province;
    this.editMunicipality = item.address.municipality
  }

  updateItem() {
    if (!this.editId) return;
    const editarProveedor = {
      Id: this.editId,
      Name: this.editName,
      RNC: this.editRnc,
      Telefono: this.editTelefono,
      Email: this.editEmail,
    Address: {
      Province: this.editProvince,
      Municipality: this.editMunicipality
    }
    };
    
    this.dataService.EditarProveedor(this.editId, editarProveedor).subscribe(() => {
      this.loadItems();
      this.cancelEdit();
    });
  alert("Se ha editado el proveedor correctamete");
  }

  cancelEdit() {
    this.editId = null; 
  }
}