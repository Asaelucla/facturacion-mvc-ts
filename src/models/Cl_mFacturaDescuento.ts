import { Cl_mFactura } from "./Cl_mFactura.js";

// Clase menor hija 1: aplica porcentaje de descuento
export class Cl_mFacturaDescuento extends Cl_mFactura {
  private descuentoPct: number;

  constructor(codigo: string, cliente: string, montoBase: number, descuentoPct: number) {
    super(codigo, cliente, montoBase);
    this.descuentoPct = descuentoPct;
  }

  public override calcularTotal(): number {
    const base = super.calcularTotal();
    const rebaja = base * (this.descuentoPct / 100);
    return base - rebaja;
  }
}