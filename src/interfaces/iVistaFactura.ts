import { Cl_mFactura } from "../models/Cl_mFactura.js";

// Contrato de comunicación entre la vista y el controlador
export interface iVistaFactura {
  pedirFactura(alGuardar: (factura: Cl_mFactura | null) => void): void;
  mostrarResumen(texto: string): void;
}