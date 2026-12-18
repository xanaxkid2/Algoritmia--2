const { ventas } = require("./datos");
const a = require("./analitica");

const entradas = {
  completo: ventas,
  unElemento: [ventas[0]],
  vacio: [],
};
const ciudades = ["Medellín", "  BOGOTÁ ", "Barranquilla"];

const filas = [];
function comparar(indicador, entrada, conCiclo, conMetodos) {
  filas.push({
    indicador,
    entrada,
    ciclo: conCiclo,
    metodos: conMetodos,
    resultado: conCiclo === conMetodos ? "OK" : "DIFERENTE",
  });
}

for (const [nombre, datos] of Object.entries(entradas)) {
  comparar("totalVendido", nombre, a.totalVendido(datos), a.totalVendidoM(datos));
  comparar("unidadesVendidas", nombre, a.unidadesVendidas(datos), a.unidadesVendidasM(datos));
  for (const ciudad of ciudades) {
    comparar(`ventasPorCiudad("${ciudad}")`, nombre, a.ventasPorCiudad(datos, ciudad), a.ventasPorCiudadM(datos, ciudad));
  }
}

console.table(filas);

const diferentes = filas.filter((fila) => fila.resultado === "DIFERENTE").length;
console.log(diferentes === 0 ? "Todos los pares: OK" : `Pares DIFERENTES: ${diferentes}`);
if (diferentes > 0) process.exitCode = 1;