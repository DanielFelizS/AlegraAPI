import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { ProveedorComponent } from '../components/proveedor/proveedor.component';
import { ReporteActivoFijoComponent } from '../components/reporte-activo-fijo/reporte-activo-fijo.component';
import { FacturaProveedorComponent } from '../components/factura-proveedor/factura-proveedor.component';
import { CrearProveedorComponent } from '../components/proveedor/crear-proveedor/crear-proveedor.component';

export const routes: Routes = 
[
    {path:"", component: AppComponent},
    {path:"proveedor", component: ProveedorComponent},
    {path:"crear-proveedor", component: CrearProveedorComponent, data: { hideNavbar: true } },
    // {path:"editar-proveedor", component: CrearProveedorComponent, data: { hideNavbar: true } },
    {path:"factura-proveedor", component: FacturaProveedorComponent},
    {path:"reportes", component: ReporteActivoFijoComponent},
];
