import { iVistaFactura } from "../interfaces/iVistaFactura.js";
import { Cl_mFactura } from "../models/Cl_mFactura.js";
import { Cl_mFacturaDescuento } from "../models/Cl_mFacturaDescuento.js";
import { Cl_mFacturaImpuesto } from "../models/Cl_mFacturaImpuesto.js";

// Vista completa: captura datos de forma segura y avisa por callback
export class vFactura implements iVistaFactura {
  // Convierte lo que escribe el usuario en número seguro (evita NaN y acepta coma o punto)
  private leerNumero(mensaje: string, porDefecto: number = 0): number {
    const entrada = prompt(mensaje);
    if (entrada === null || entrada.trim() === "") {
      return porDefecto;
    }
    const normalizado = entrada.replace(",", ".");
    const valor = Number(normalizado);
    return Number.isNaN(valor) ? porDefecto : valor;
  }

  public pedirFactura(alGuardar: (factura: Cl_mFactura | null) => void): void {
    const codigo = prompt("Código de factura (o Cancelar para terminar):");
    if (!codigo) {
      alGuardar(null);
      return;
    }

    const cliente = prompt("Nombre del cliente:") || "Cliente general";
    const montoBase = this.leerNumero("Monto base ($):", 0);
    const tipo = (prompt("Tipo de factura (normal / descuento / impuesto):") || "normal").toLowerCase();

    let factura: Cl_mFactura;

    if (tipo === "descuento") {
      const pct = this.leerNumero("Porcentaje de descuento (%):", 0);
      factura = new Cl_mFacturaDescuento(codigo, cliente, montoBase, pct);
    } else if (tipo === "impuesto") {
      const pct = this.leerNumero("Porcentaje de impuesto (%):", 0);
      factura = new Cl_mFacturaImpuesto(codigo, cliente, montoBase, pct);
    } else {
      factura = new Cl_mFactura(codigo, cliente, montoBase);
    }

    alGuardar(factura);
  }

  public mostrarResumen(texto: string): void {
    const salida = document.getElementById("salida");
    if (salida) {
      salida.textContent = texto;
    }
  }
}