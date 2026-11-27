import { Cl_mFactura } from "./Cl_mFactura.js";
import { Cl_mFacturaDescuento } from "./Cl_mFacturaDescuento.js";

// Clase mayor procesadora en flujo (sin arreglos)
export class Cl_mCaja {
  private acumTotal: number = 0;
  private cntFacturas: number = 0;
  private cntDescuentos: number = 0;

  public procesar(factura: Cl_mFactura): void {
    const total = factura.calcularTotal();
    this.acumTotal += total;
    this.cntFacturas++;

    if (factura instanceof Cl_mFacturaDescuento) {
      this.cntDescuentos++;
    }
  }

  public totalRecaudado(): number {
    return this.acumTotal;
  }

  public promedioVenta(): number {
    if (this.cntFacturas === 0) return 0;
    return this.acumTotal / this.cntFacturas;
  }

  public porcentajeDescuentos(): number {
    if (this.cntFacturas === 0) return 0;
    return (this.cntDescuentos / this.cntFacturas) * 100;
  }
}