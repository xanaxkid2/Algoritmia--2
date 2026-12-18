
const assert = require("node:assert");
const { ventas } = require("./datos");
const a = require("./analitica");

const completo = ventas;
const uno = [ventas[0]];            
const vacio = [];
const soloCero = [ventas[7]];     
assert.strictEqual(a.valorVenta(ventas[0]), 84000);
assert.strictEqual(a.valorVenta(ventas[7]), 0);


assert.strictEqual(a.totalVendido(completo), 985000);
assert.strictEqual(a.totalVendido(uno), 84000);
assert.strictEqual(a.totalVendido(vacio), 0);


assert.strictEqual(a.unidadesVendidas(completo), 21);
assert.strictEqual(a.unidadesVendidas(uno), 2);
assert.strictEqual(a.unidadesVendidas(vacio), 0);

assert.deepStrictEqual(a.ventaMayor(completo), ventas[9]); // id 10: 168000
assert.deepStrictEqual(a.ventaMayor(uno), ventas[0]);
assert.strictEqual(a.ventaMayor(vacio), null);
assert.strictEqual(a.ventaMayor(soloCero), null);

assert.strictEqual(a.ticketPromedio(completo), 985000 / 11);
assert.strictEqual(a.ticketPromedio(uno), 84000);
assert.strictEqual(a.ticketPromedio(vacio), null);
assert.strictEqual(a.ticketPromedio(soloCero), null);


assert.strictEqual(a.ventasPorCiudad(completo, "Medellín"), 356000);   // incluye "medellín" (id 5)
assert.strictEqual(a.ventasPorCiudad(completo, "  MEDELLÍN "), 356000);
assert.strictEqual(a.ventasPorCiudad(completo, "bogotá"), 276000);
assert.strictEqual(a.ventasPorCiudad(completo, "Cali"), 185000);
assert.strictEqual(a.ventasPorCiudad(completo, "Pereira"), 168000);
assert.strictEqual(a.ventasPorCiudad(completo, "Barranquilla"), 0);
assert.strictEqual(a.ventasPorCiudad(uno, "Medellín"), 84000);
assert.strictEqual(a.ventasPorCiudad(uno, "Cali"), 0);
assert.strictEqual(a.ventasPorCiudad(vacio, "Medellín"), 0);


console.table([
  { funcion: "totalVendido",     completo: a.totalVendido(completo),     unElemento: a.totalVendido(uno),     vacio: a.totalVendido(vacio) },
  { funcion: "unidadesVendidas", completo: a.unidadesVendidas(completo), unElemento: a.unidadesVendidas(uno), vacio: a.unidadesVendidas(vacio) },
  { funcion: "ventaMayor (id)",  completo: a.ventaMayor(completo).id,    unElemento: a.ventaMayor(uno).id,    vacio: a.ventaMayor(vacio) },
  { funcion: "ticketPromedio",   completo: Math.round(a.ticketPromedio(completo)), unElemento: a.ticketPromedio(uno), vacio: a.ticketPromedio(vacio) },
  { funcion: "ventasPorCiudad (Medellín)", completo: a.ventasPorCiudad(completo, "Medellín"), unElemento: a.ventasPorCiudad(uno, "Medellín"), vacio: a.ventasPorCiudad(vacio, "Medellín") },
]);
console.log("Todas las pruebas pasaron.");