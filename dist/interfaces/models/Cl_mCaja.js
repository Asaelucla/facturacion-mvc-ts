import { Cl_mFacturaDescuento } from "./Cl_mFacturaDescuento.js";
// Clase mayor procesadora en flujo (sin arreglos)
export class Cl_mCaja {
    acumTotal = 0;
    cntFacturas = 0;
    cntDescuentos = 0;
    procesar(factura) {
        const total = factura.calcularTotal();
        this.acumTotal += total;
        this.cntFacturas++;
        if (factura instanceof Cl_mFacturaDescuento) {
            this.cntDescuentos++;
        }
    }
    totalRecaudado() {
        return this.acumTotal;
    }
    promedioVenta() {
        if (this.cntFacturas === 0)
            return 0;
        return this.acumTotal / this.cntFacturas;
    }
    porcentajeDescuentos() {
        if (this.cntFacturas === 0)
            return 0;
        return (this.cntDescuentos / this.cntFacturas) * 100;
    }
}
