export interface IProveedor {
  id: number;
  name: string;
  identification: string;
  phonePrimary: string;
  mobile: string;
  email: string;
  address: {
    province: string;
    municipality: string;
  }
}

export interface ICrearProveedor {
  Name: string;
  RNC: string;
  Telefono: string;
  Email: string;
  Address?: {
    Province: string;
    Municipality: string;
  }
}


export interface IReporteActivoFijo {
  facturaId: number;
  ncf: string;
  fechaFactura:string;
  fechaVencimiento: string;
  proveedorId: number;
  nombreProveedor: string,
  rncProveedor: string,
  itemId: number;
  descripcion: string;
  cantidad: number;
  precioUnitario: number;
  descuento: number;
  valorNeto: number;
  cuentaContable: string;
  impuesto: number;
  categoriaDepreciacion: string;
  vidaUtilAnios: number;
  porcentajeDepreciacionAnual: number;
  depreciacionAnual: number;
  anosTranscurridos: number;
  anosDepreciacion: number;
  depreciacionAcumulada: number;
  valorEnLibros: number;
  estadoDepreciacion: string;
  fechaFinDepreciacion: string;
  yaDepreciado: boolean;
  porcentajeDepreciado: number;
  anosRestantes: number;
  depreciacionPendiente: number;
  }