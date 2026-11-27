// Clase menor base: atributos y comportamiento común a toda factura
export class Cl_mFactura {
    codigo;
    cliente;
    montoBase;
    constructor(codigo, cliente, montoBase) {
        this.codigo = codigo;
        this.cliente = cliente;
        this.montoBase = montoBase;
    }
    // Método polimórfico base
    calcularTotal() {
        return this.montoBase;
    }
    getCodigo() {
        return this.codigo;
    }
    getCliente() {
        return this.cliente;
    }
}
