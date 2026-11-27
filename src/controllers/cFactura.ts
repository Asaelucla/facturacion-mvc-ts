import { iVistaFactura } from "../interfaces/iVistaFactura.js";
import { Cl_mCaja } from "../models/Cl_mCaja.js";
import { Cl_mFactura } from "../models/Cl_mFactura.js";

// Controlador: coordina vista y modelo usando callbacks con función flecha
export class cFactura {
  private vista: iVistaFactura;
  private caja: Cl_mCaja;

  constructor(vista: iVistaFactura) {
    this.vista = vista;
    this.caja = new Cl_mCaja();
  }

  public iniciar(): void {
    const solicitarSiguiente = (): void => {
      this.vista.pedirFactura((factura: Cl_mFactura | null) => {
        if (factura === null) {
          this.vista.mostrarResumen(this.obtenerResumen());
          return;
        }
        this.caja.procesar(factura);
        solicitarSiguiente();
      });
    };

    solicitarSiguiente();
  }

  public obtenerResumen(): string {
    return [
      "=== RESUMEN DE FACTURACIÓN ===",
      `Total recaudado: $${this.caja.totalRecaudado().toFixed(2)}`,
      `Promedio por factura: $${this.caja.promedioVenta().toFixed(2)}`,
      `Facturas con descuento: ${this.caja.porcentajeDescuentos().toFixed(1)}%`
    ].join("\n");
  }
}