const { ventas } = require("./datos");
const {
  esValida,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  totalPorCiudad,
  unidadesPorProducto,
  topProductosPorValor,
  ventasDelDia,
} = require("./analitica");
 
const ANCHO = 56;
const CELDA = 18;
 
const pesos = (valor) => "$ " + Math.round(valor).toLocaleString("es-CO");
const entero = (valor) => valor.toLocaleString("es-CO");
const porcentaje = (parte, total) =>
  (total === 0 ? 0 : (parte / total) * 100).toLocaleString("es-CO", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }) + " %";
 
const linea = (caracter) => caracter.repeat(ANCHO);
const fila = (texto, ...celdas) =>
  texto.padEnd(ANCHO - CELDA * celdas.length) + celdas.map((celda) => celda.padStart(CELDA)).join("");
 
function seccion(titulo) {
  console.log("");
  console.log(titulo);
  console.log(linea("-"));
}
 
function resumenDia(titulo, fecha) {
  const dia = ventasDelDia(ventas, fecha);
  console.log(titulo);
  console.log(fila("  Fecha", dia.fecha));
  console.log(fila("  Ventas válidas", entero(dia.ventasValidas)));
  console.log(fila("  Unidades vendidas", entero(dia.unidades)));
  console.log(fila("  Total vendido", pesos(dia.total)));
  if (dia.ventasValidas === 0) {
    console.log("  Sin ventas registradas este día.");
  }
}
 
const fechas = ventas.map((venta) => venta.fecha).sort();
const total = totalVendido(ventas);
const validas = ventas.filter(esValida).length;
const ticket = ticketPromedio(ventas);
const mayor = ventaMayor(ventas);
 
console.log(linea("="));
console.log("REPORTE DE VENTAS");
console.log(`Periodo: ${fechas[0]} a ${fechas[fechas.length - 1]}`);
console.log(linea("="));
 
seccion("1. RESUMEN GENERAL");
console.log(fila("Registros", entero(ventas.length)));
console.log(fila("Ventas válidas", entero(validas)));
console.log(fila("Registros descartados (cantidad 0)", entero(ventas.length - validas)));
console.log(fila("Total vendido", pesos(total)));
console.log(fila("Unidades vendidas", entero(unidadesVendidas(ventas))));
console.log(fila("Ticket promedio", ticket === null ? "n/d" : pesos(ticket)));
if (mayor !== null) {
  console.log(fila(`Venta mayor (id ${mayor.id})`, pesos(mayor.cantidad * mayor.precioUnitario)));
  console.log(fila("  Producto", mayor.producto));
  console.log(fila("  Ciudad", mayor.ciudad));
}
 
seccion("2. VENTAS POR CIUDAD");
console.log(fila("Ciudad", "Total", "Participación"));
const ciudades = Object.entries(totalPorCiudad(ventas)).sort(
  (a, b) => b[1] - a[1] || a[0].localeCompare(b[0])
);
for (const [ciudad, valor] of ciudades) {
  console.log(fila(ciudad, pesos(valor), porcentaje(valor, total)));
}
 
seccion("3. UNIDADES POR PRODUCTO");
console.log(fila("Producto", "Unidades"));
const productos = Object.entries(unidadesPorProducto(ventas)).sort(
  (a, b) => b[1] - a[1] || a[0].localeCompare(b[0])
);
for (const [producto, unidades] of productos) {
  console.log(fila(producto, entero(unidades)));
}
 
seccion("4. TOP 3 PRODUCTOS POR VALOR");
console.log(fila("Producto", "Total"));
topProductosPorValor(ventas, 3).forEach((item, posicion) => {
  console.log(fila(`${posicion + 1}. ${item.producto}`, pesos(item.total)));
});
 
seccion("5. RESUMEN DIARIO");
resumenDia("Día con ventas", "2026-09-03");
console.log("");
resumenDia("Día sin ventas", "2026-09-07");
console.log("");
console.log(linea("="));
 