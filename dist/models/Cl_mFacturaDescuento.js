import { Cl_mFactura } from "./Cl_mFactura.js";
// Clase menor hija 1: aplica porcentaje de descuento
export class Cl_mFacturaDescuento extends Cl_mFactura {
    descuentoPct;
    constructor(codigo, cliente, montoBase, descuentoPct) {
        super(codigo, cliente, montoBase);
        this.descuentoPct = descuentoPct;
    }
    calcularTotal() {
        const base = super.calcularTotal();
        const rebaja = base * (this.descuentoPct / 100);
        return base - rebaja;
    }
}
