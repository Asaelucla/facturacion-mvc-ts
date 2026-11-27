-- Tabla principal de facturas
CREATE TABLE IF NOT EXISTS facturas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  codigo VARCHAR(20) NOT NULL,
  cliente VARCHAR(100) NOT NULL,
  tipo_factura VARCHAR(20) NOT NULL, -- 'normal', 'descuento', 'impuesto'
  monto_base DECIMAL(10, 2) NOT NULL,
  ajuste_pct DECIMAL(5, 2) DEFAULT 0.00,
  total_pagar DECIMAL(10, 2) NOT NULL,
  fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Registro de prueba
INSERT INTO facturas (codigo, cliente, tipo_factura, monto_base, ajuste_pct, total_pagar)
VALUES ('F01', 'Ana', 'normal', 100.00, 0.00, 100.00);

-- Consulta de resumen gerencial
SELECT
  COUNT(*) AS total_facturas,
  SUM(total_pagar) AS total_recaudado,
  AVG(total_pagar) AS promedio_venta
FROM facturas;