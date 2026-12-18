const assert = require("node:assert");
const { generarVentas } = require("./generador");
const { totalVendido, ventaMayor, totalPorCiudad } = require("./analitica");
const {
  crearContador,
  totalVendidoContado,
  ventaMayorContada,
  totalPorCiudadContado,
} = require("./instrumentadas");
 
const tamanos = [100, 1000, 10000, 100000];
const resultados = [];
 
for (const n of tamanos) {
  const ventas = generarVentas(n);
  const contadorTotal = crearContador();
  const contadorMayor = crearContador();
  const contadorCiudad = crearContador();
 
  assert.strictEqual(totalVendidoContado(ventas, contadorTotal), totalVendido(ventas));
  assert.strictEqual(ventaMayorContada(ventas, contadorMayor), ventaMayor(ventas));
  assert.deepStrictEqual(totalPorCiudadContado(ventas, contadorCiudad), totalPorCiudad(ventas));
 
  resultados.push({
    n,
    totalVendido: contadorTotal.operaciones,
    ventaMayor: contadorMayor.operaciones,
    totalPorCiudad: contadorCiudad.operaciones,
  });
}
 
const redondear = (valor) => Number(valor.toFixed(4));
 
console.log("Operaciones por función");
console.table(resultados);
 
console.log("Factor de crecimiento al multiplicar n por 10");
console.table(
  resultados.slice(1).map((actual, posicion) => {
    const anterior = resultados[posicion];
    return {
      paso: `${anterior.n} -> ${actual.n}`,
      totalVendido: redondear(actual.totalVendido / anterior.totalVendido),
      ventaMayor: redondear(actual.ventaMayor / anterior.ventaMayor),
      totalPorCiudad: redondear(actual.totalPorCiudad / anterior.totalPorCiudad),
    };
  })
);
 
console.log("Operaciones por elemento (operaciones / n)");
console.table(
  resultados.map((fila) => ({
    n: fila.n,
    totalVendido: redondear(fila.totalVendido / fila.n),
    ventaMayor: redondear(fila.ventaMayor / fila.n),
    totalPorCiudad: redondear(fila.totalPorCiudad / fila.n),
  }))
);
 