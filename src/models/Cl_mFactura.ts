// Clase menor base: atributos y comportamiento común a toda factura
export class Cl_mFactura {
  protected codigo: string;
  protected cliente: string;
  protected montoBase: number;

  constructor(codigo: string, cliente: string, montoBase: number) {
    this.codigo = codigo;
    this.cliente = cliente;
    this.montoBase = montoBase;
  }

  // Método polimórfico base
  public calcularTotal(): number {
    return this.montoBase;
  }

  public getCodigo(): string {
    return this.codigo;
  }

  public getCliente(): string {
    return this.cliente;
  }
}