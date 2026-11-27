import { Cl_mFactura } from "./Cl_mFactura.js";
// Clase menor hija 2: suma porcentaje de impuesto
export class Cl_mFacturaImpuesto extends Cl_mFactura {
    impuestoPct;
    constructor(codigo, cliente, montoBase, impuestoPct) {
        super(codigo, cliente, montoBase);
        this.impuestoPct = impuestoPct;
    }
    calcularTotal() {
        const base = super.calcularTotal();
        const recargo = base * (this.impuestoPct / 100);
        return base + recargo;
    }
}
