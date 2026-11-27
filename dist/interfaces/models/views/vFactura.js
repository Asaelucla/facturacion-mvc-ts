import { Cl_mFactura } from "../models/Cl_mFactura.js";
import { Cl_mFacturaDescuento } from "../models/Cl_mFacturaDescuento.js";
import { Cl_mFacturaImpuesto } from "../models/Cl_mFacturaImpuesto.js";
// Vista: captura datos y notifica al controlador por callback
export class vFactura {
    pedirFactura(alGuardar) {
        const codigo = prompt("Código de factura (o Cancelar para terminar):");
        if (!codigo) {
            alGuardar(null);
            return;
        }
        const cliente = prompt("Nombre del cliente:") || "Cliente general";
        const montoBase = +(prompt("Monto base ($):") || "0");
        const tipo = (prompt("Tipo de factura (normal / descuento / impuesto):") || "normal").toLowerCase();
        let factura;
        if (tipo === "descuento") {
            const pct = +(prompt("Porcentaje de descuento (%):") || "0");
            factura = new Cl_mFacturaDescuento(codigo, cliente, montoBase, pct);
        }
        else if (tipo === "impuesto") {
            const pct = +(prompt("Porcentaje de impuesto (%):") || "0");
            factura = new Cl_mFacturaImpuesto(codigo, cliente, montoBase, pct);
        }
        else {
            factura = new Cl_mFactura(codigo, cliente, montoBase);
        }
        alGuardar(factura);
    }
    mostrarResumen(texto) {
        const salida = document.getElementById("salida");
        if (salida) {
            salida.textContent = texto;
        }
    }
}
