const { generarVentas, CIUDADES } = require("./generador");
const { totalCiudadCadena, totalCiudadUnaPasada, normalizarCiudad } = require("./analitica");
const {
  crearContadorMemoria,
  totalCiudadCadenaContada,
  totalCiudadUnaPasadaContada,
} = require("./instrumentadas");
 
const N = 10000;
const ventas = generarVentas(N);
let diferentes = 0;
 
const ciudades = [...CIUDADES, "  MEDELLÍN ", "bogotá", "Quito"];
const comprobacion = ciudades.map((ciudad) => {
  const cadena = totalCiudadCadena(ventas, ciudad);
  const unaPasada = totalCiudadUnaPasada(ventas, ciudad);
  const resultado = cadena === unaPasada ? "OK" : "DIFERENTE";
  if (resultado === "DIFERENTE") diferentes++;
  return { ciudad: `"${ciudad}"`, cadena, unaPasada, resultado };
});
 
console.log(`Comprobación con ${N} ventas generadas`);
console.table(comprobacion);
 
const todasEnMedellin = ventas.map((venta) => ({ ...venta, ciudad: "Medellín" }));
const escenarios = [
  { nombre: "Una ciudad entre 6", datos: ventas },
  { nombre: "Todas en la ciudad", datos: todasEnMedellin },
];
 
const conteos = [];
for (const escenario of escenarios) {
  const buscada = normalizarCiudad("Medellín");
  const deLaCiudad = escenario.datos.filter((venta) => normalizarCiudad(venta.ciudad) === buscada).length;
  const etiqueta = `${escenario.nombre} (${deLaCiudad} de ${N})`;
 
  const contadorCadena = crearContadorMemoria();
  const contadorUnaPasada = crearContadorMemoria();
  const totalCadena = totalCiudadCadenaContada(escenario.datos, "Medellín", contadorCadena);
  const totalUnaPasada = totalCiudadUnaPasadaContada(escenario.datos, "Medellín", contadorUnaPasada);
  if (totalCadena !== totalUnaPasada) diferentes++;
 
  for (const [version, contador] of [["cadena", contadorCadena], ["una pasada", contadorUnaPasada]]) {
    conteos.push({
      escenario: etiqueta,
      version,
      recorridos: contador.recorridos,
      visitas: contador.visitas,
      arreglosNuevos: contador.arreglosNuevos,
      elementosEnArreglos: contador.elementosNuevos,
      objetosNuevos: contador.objetosNuevos,
    });
  }
}
 
console.log("Costo de cada versión");
console.table(conteos);
 
console.log(diferentes === 0 ? "Todas las comparaciones: OK" : `Comparaciones DIFERENTES: ${diferentes}`);
if (diferentes > 0) process.exitCode = 1;
 