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
 
assert.deepStrictEqual(a.ventaMayor(completo), ventas[9]);
assert.deepStrictEqual(a.ventaMayor(uno), ventas[0]);
assert.strictEqual(a.ventaMayor(vacio), null);
assert.strictEqual(a.ventaMayor(soloCero), null);
 
assert.strictEqual(a.ticketPromedio(completo), 985000 / 11);
assert.strictEqual(a.ticketPromedio(uno), 84000);
assert.strictEqual(a.ticketPromedio(vacio), null);
assert.strictEqual(a.ticketPromedio(soloCero), null);
 
assert.strictEqual(a.ventasPorCiudad(completo, "Medellín"), 356000);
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
 
for (const datos of [completo, uno, vacio, soloCero]) {
  assert.strictEqual(a.totalVendidoM(datos), a.totalVendido(datos));
  assert.strictEqual(a.unidadesVendidasM(datos), a.unidadesVendidas(datos));
  for (const c of ["Medellín", " cali ", "Barranquilla"]) {
    assert.strictEqual(a.ventasPorCiudadM(datos, c), a.ventasPorCiudad(datos, c));
  }
}
assert.strictEqual(a.totalVendidoM(vacio), 0);
assert.strictEqual(a.unidadesVendidasM(vacio), 0);
assert.strictEqual(a.ventasPorCiudadM(vacio, "Medellín"), 0);
 
assert.deepStrictEqual(a.totalPorCiudad(completo), {
  Medellín: 356000,
  Bogotá: 276000,
  Cali: 185000,
  Pereira: 168000,
});
assert.deepStrictEqual(a.totalPorCiudad(uno), { Medellín: 84000 });
assert.deepStrictEqual(a.totalPorCiudad(vacio), {});
const conEspacios = [
  { cantidad: 1, precioUnitario: 1000, ciudad: "Bogotá" },
  { cantidad: 2, precioUnitario: 1000, ciudad: "Bogotá " },
  { cantidad: 3, precioUnitario: 1000, ciudad: " bogotá" },
];
assert.deepStrictEqual(a.totalPorCiudad(conEspacios), { Bogotá: 6000 });
 
assert.deepStrictEqual(a.unidadesPorProducto(completo), {
  "Origen Huila 500 g": 7,
  "Origen Nariño 250 g": 6,
  "Prensa francesa": 2,
  "Origen Sierra 500 g": 5,
  "Molino manual": 1,
});
assert.deepStrictEqual(a.unidadesPorProducto(uno), { "Origen Huila 500 g": 2 });
assert.deepStrictEqual(a.unidadesPorProducto(vacio), {});
 
const top3 = a.topProductosPorValor(completo, 3);
assert.deepStrictEqual(top3, [
  { producto: "Origen Huila 500 g", total: 294000 },
  { producto: "Origen Sierra 500 g", total: 225000 },
  { producto: "Prensa francesa", total: 190000 },
]);
assert.strictEqual(a.topProductosPorValor(completo, 10).length, 5);
assert.deepStrictEqual(a.topProductosPorValor(completo, 0), []);
assert.deepStrictEqual(a.topProductosPorValor(completo, -1), []);
assert.deepStrictEqual(a.topProductosPorValor(uno, 3), [{ producto: "Origen Huila 500 g", total: 84000 }]);
assert.deepStrictEqual(a.topProductosPorValor(vacio, 3), []);
 
const idsAntes = ventas.map((v) => v.id);
a.topProductosPorValor(ventas, 5);
assert.deepStrictEqual(ventas.map((v) => v.id), idsAntes);
const congelado = Object.freeze(ventas.map((v) => Object.freeze({ ...v })));
assert.doesNotThrow(() => a.topProductosPorValor(congelado, 5));
 
console.log("Top 3 productos por valor:");
console.table(top3);
 
assert.deepStrictEqual(a.ventasDelDia(completo, "2026-09-03"), {
  fecha: "2026-09-03",
  ventasValidas: 2,
  unidades: 5,
  total: 187000,
});
assert.deepStrictEqual(a.ventasDelDia(completo, "2026-09-04"), {
  fecha: "2026-09-04",
  ventasValidas: 1,
  unidades: 1,
  total: 120000,
});
assert.deepStrictEqual(a.ventasDelDia(completo, " 2026-09-03 "), a.ventasDelDia(completo, "2026-09-03"));
assert.deepStrictEqual(a.ventasDelDia(completo, "2026-09-07"), {
  fecha: "2026-09-07",
  ventasValidas: 0,
  unidades: 0,
  total: 0,
});
assert.deepStrictEqual(a.ventasDelDia(uno, "2026-09-01"), {
  fecha: "2026-09-01",
  ventasValidas: 1,
  unidades: 2,
  total: 84000,
});
assert.deepStrictEqual(a.ventasDelDia(uno, "2026-09-02"), {
  fecha: "2026-09-02",
  ventasValidas: 0,
  unidades: 0,
  total: 0,
});
assert.deepStrictEqual(a.ventasDelDia(vacio, "2026-09-01"), {
  fecha: "2026-09-01",
  ventasValidas: 0,
  unidades: 0,
  total: 0,
});
const diasDelPeriodo = ["2026-09-01", "2026-09-02", "2026-09-03", "2026-09-04", "2026-09-05", "2026-09-06"];
assert.strictEqual(
  diasDelPeriodo.map((dia) => a.ventasDelDia(completo, dia).total).reduce((x, y) => x + y, 0),
  a.totalVendido(completo)
);
assert.strictEqual(
  diasDelPeriodo.map((dia) => a.ventasDelDia(completo, dia).ventasValidas).reduce((x, y) => x + y, 0),
  11
);
 
 
const gen = require("./generador");
const inst = require("./instrumentadas");
 
assert.deepStrictEqual(gen.generarVentas(0), []);
assert.throws(() => gen.generarVentas(-1), RangeError);
assert.throws(() => gen.generarVentas(2.5), RangeError);
 
const muestra = gen.generarVentas(300);
assert.strictEqual(muestra.length, 300);
muestra.forEach((venta, posicion) => {
  assert.deepStrictEqual(Object.keys(venta), Object.keys(ventas[0]));
  assert.strictEqual(venta.id, posicion + 1);
  assert.ok(gen.FECHAS.includes(venta.fecha));
  assert.match(venta.cliente, /^C\d{2,}$/);
  const numeroCliente = Number(venta.cliente.slice(1));
  assert.ok(numeroCliente >= 1 && numeroCliente <= 100);
  const indice = gen.PRODUCTOS.indexOf(venta.producto);
  assert.ok(indice >= 0);
  assert.strictEqual(venta.precioUnitario, gen.PRECIOS[indice]);
  assert.ok(gen.CIUDADES.includes(venta.ciudad));
  assert.ok(Number.isInteger(venta.cantidad) && venta.cantidad >= 1 && venta.cantidad <= 5);
});
 
assert.deepStrictEqual(gen.generarVentas(1, () => 0), [
  { id: 1, fecha: "2026-09-01", cliente: "C01", producto: "Origen Huila 500 g", ciudad: "Medellín", cantidad: 1, precioUnitario: 42000 },
]);
assert.deepStrictEqual(gen.generarVentas(1, () => 0.9999999), [
  { id: 1, fecha: "2026-09-06", cliente: "C01", producto: "Molino manual", ciudad: "Bucaramanga", cantidad: 5, precioUnitario: 120000 },
]);
assert.strictEqual(gen.generarVentas(6, () => 0.9999999)[0].cliente, "C02");
 
for (const datos of [completo, uno, vacio, soloCero]) {
  assert.strictEqual(inst.totalVendidoContado(datos, inst.crearContador()), a.totalVendido(datos));
  assert.strictEqual(inst.ventaMayorContada(datos, inst.crearContador()), a.ventaMayor(datos));
  assert.deepStrictEqual(inst.totalPorCiudadContado(datos, inst.crearContador()), a.totalPorCiudad(datos));
}
 
const contarOperaciones = (funcion, datos) => {
  const contador = inst.crearContador();
  funcion(datos, contador);
  return contador.operaciones;
};
assert.strictEqual(contarOperaciones(inst.totalVendidoContado, completo), 12);
assert.strictEqual(contarOperaciones(inst.ventaMayorContada, completo), 45);
assert.strictEqual(contarOperaciones(inst.totalPorCiudadContado, completo), 24);
assert.strictEqual(contarOperaciones(inst.totalVendidoContado, uno), 1);
assert.strictEqual(contarOperaciones(inst.ventaMayorContada, uno), 3);
assert.strictEqual(contarOperaciones(inst.totalPorCiudadContado, uno), 2);
assert.strictEqual(contarOperaciones(inst.ventaMayorContada, soloCero), 2);
for (const funcion of [inst.totalVendidoContado, inst.ventaMayorContada, inst.totalPorCiudadContado]) {
  assert.strictEqual(contarOperaciones(funcion, vacio), 0);
}
 
 
const ventasMuchas = gen.generarVentas(10000);
for (const ciudad of [...gen.CIUDADES, "  MEDELLÍN ", "bogotá", "Quito"]) {
  assert.strictEqual(a.totalCiudadCadena(ventasMuchas, ciudad), a.totalCiudadUnaPasada(ventasMuchas, ciudad));
  assert.strictEqual(a.totalCiudadUnaPasada(ventasMuchas, ciudad), a.ventasPorCiudad(ventasMuchas, ciudad));
}
const sumaPorCiudad = gen.CIUDADES.map((c) => a.totalCiudadUnaPasada(ventasMuchas, c)).reduce((x, y) => x + y, 0);
assert.strictEqual(sumaPorCiudad, a.totalVendido(ventasMuchas));
 
assert.strictEqual(a.totalCiudadCadena(completo, "Medellín"), 356000);
assert.strictEqual(a.totalCiudadUnaPasada(completo, "Medellín"), 356000);
assert.strictEqual(a.totalCiudadCadena(vacio, "Medellín"), 0);
assert.strictEqual(a.totalCiudadUnaPasada(vacio, "Medellín"), 0);
 
const ciudadAntes = ventas[4].ciudad;
a.totalCiudadCadena(ventas, "Medellín");
assert.strictEqual(ventas[4].ciudad, ciudadAntes);
 
const contadorCadena = inst.crearContadorMemoria();
assert.strictEqual(inst.totalCiudadCadenaContada(completo, "Medellín", contadorCadena), 356000);
assert.deepStrictEqual(contadorCadena, { recorridos: 4, visitas: 32, arreglosNuevos: 3, elementosNuevos: 20, objetosNuevos: 12 });
 
const contadorUnaPasada = inst.crearContadorMemoria();
assert.strictEqual(inst.totalCiudadUnaPasadaContada(completo, "Medellín", contadorUnaPasada), 356000);
assert.deepStrictEqual(contadorUnaPasada, { recorridos: 1, visitas: 12, arreglosNuevos: 0, elementosNuevos: 0, objetosNuevos: 0 });
 
const contadorCadenaVacio = inst.crearContadorMemoria();
inst.totalCiudadCadenaContada(vacio, "Medellín", contadorCadenaVacio);
assert.deepStrictEqual(contadorCadenaVacio, { recorridos: 4, visitas: 0, arreglosNuevos: 3, elementosNuevos: 0, objetosNuevos: 0 });
 
const deMedellin = ventasMuchas.filter((venta) => venta.ciudad === "Medellín").length;
const contadorCadenaMuchas = inst.crearContadorMemoria();
const contadorUnaPasadaMuchas = inst.crearContadorMemoria();
assert.strictEqual(
  inst.totalCiudadCadenaContada(ventasMuchas, "Medellín", contadorCadenaMuchas),
  inst.totalCiudadUnaPasadaContada(ventasMuchas, "Medellín", contadorUnaPasadaMuchas)
);
assert.deepStrictEqual(contadorCadenaMuchas, {
  recorridos: 4,
  visitas: 2 * 10000 + 2 * deMedellin,
  arreglosNuevos: 3,
  elementosNuevos: 10000 + 2 * deMedellin,
  objetosNuevos: 10000,
});
assert.deepStrictEqual(contadorUnaPasadaMuchas, { recorridos: 1, visitas: 10000, arreglosNuevos: 0, elementosNuevos: 0, objetosNuevos: 0 });
 
console.log("Todas las pruebas pasaron.");
 