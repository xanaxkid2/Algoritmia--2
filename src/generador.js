const PRODUCTOS = [
  "Origen Huila 500 g",
  "Origen Nariño 250 g",
  "Origen Sierra 500 g",
  "Prensa francesa",
  "Molino manual",
];
const PRECIOS = [42000, 26000, 45000, 95000, 120000];
const CIUDADES = ["Medellín", "Bogotá", "Cali", "Pereira", "Barranquilla", "Bucaramanga"];
const FECHAS = ["2026-09-01", "2026-09-02", "2026-09-03", "2026-09-04", "2026-09-05", "2026-09-06"];

const entre = (minimo, maximo, aleatorio) =>
  minimo + Math.floor(aleatorio() * (maximo - minimo + 1));

function generarVentas(n, aleatorio = Math.random) {
  if (!Number.isInteger(n) || n < 0) {
    throw new RangeError("n debe ser un entero mayor o igual que 0");
  }
  const clientesPosibles = Math.max(1, Math.floor(n / 3));
  return Array.from({ length: n }, (_, posicion) => {
    const indiceProducto = entre(0, PRODUCTOS.length - 1, aleatorio);
    const numeroCliente = entre(1, clientesPosibles, aleatorio);
    return {
      id: posicion + 1,
      fecha: FECHAS[entre(0, FECHAS.length - 1, aleatorio)],
      cliente: "C" + String(numeroCliente).padStart(2, "0"),
      producto: PRODUCTOS[indiceProducto],
      ciudad: CIUDADES[entre(0, CIUDADES.length - 1, aleatorio)],
      cantidad: entre(1, 5, aleatorio),
      precioUnitario: PRECIOS[indiceProducto],
    };
  });
}

module.exports = { generarVentas, PRODUCTOS, PRECIOS, CIUDADES, FECHAS };