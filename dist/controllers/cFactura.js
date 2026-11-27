import { Cl_mCaja } from "../models/Cl_mCaja.js";
// Controlador: coordina vista y modelo usando callbacks con función flecha
export class cFactura {
    vista;
    caja;
    constructor(vista) {
        this.vista = vista;
        this.caja = new Cl_mCaja();
    }
    iniciar() {
        const solicitarSiguiente = () => {
            this.vista.pedirFactura((factura) => {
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
    obtenerResumen() {
        return [
            "=== RESUMEN DE FACTURACIÓN ===",
            `Total recaudado: $${this.caja.totalRecaudado().toFixed(2)}`,
            `Promedio por factura: $${this.caja.promedioVenta().toFixed(2)}`,
            `Facturas con descuento: ${this.caja.porcentajeDescuentos().toFixed(1)}%`
        ].join("\n");
    }
}
