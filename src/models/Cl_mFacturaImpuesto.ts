import { Cl_mFactura } from "./Cl_mFactura.js";

// Clase menor hija 2: suma porcentaje de impuesto
export class Cl_mFacturaImpuesto extends Cl_mFactura {
  private impuestoPct: number;

  constructor(codigo: string, cliente: string, montoBase: number, impuestoPct: number) {
    super(codigo, cliente, montoBase);
    this.impuestoPct = impuestoPct;
  }

  public override calcularTotal(): number {
    const base = super.calcularTotal();
    const recargo = base * (this.impuestoPct / 100);
    return base + recargo;
  }
}