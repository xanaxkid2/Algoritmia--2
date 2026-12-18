const { esValida, valorVenta, formatearCiudad, normalizarCiudad } = require("./analitica");
 
const crearContador = () => ({ operaciones: 0 });
const sumar = (contador) => {
  contador.operaciones += 1;
};
 
function totalVendidoContado(ventas, contador) {
  let total = 0;
  for (const venta of ventas) {
    sumar(contador);
    total += valorVenta(venta);
  }
  return total;
}
 
function ventaMayorContada(ventas, contador) {
  let mayor = null;
  for (const venta of ventas) {
    sumar(contador);
    sumar(contador);
    if (!esValida(venta)) continue;
    sumar(contador);
    if (mayor === null) {
      mayor = venta;
      continue;
    }
    sumar(contador);
    if (valorVenta(venta) > valorVenta(mayor)) {
      mayor = venta;
    }
  }
  return mayor;
}
 
function totalPorCiudadContado(ventas, contador) {
  return ventas.reduce((grupos, venta) => {
    sumar(contador);
    const ciudad = formatearCiudad(venta.ciudad);
    sumar(contador);
    grupos[ciudad] = (grupos[ciudad] || 0) + valorVenta(venta);
    return grupos;
  }, {});
}
 
const crearContadorMemoria = () => ({
  recorridos: 0,
  visitas: 0,
  arreglosNuevos: 0,
  elementosNuevos: 0,
  objetosNuevos: 0,
});
 
const registrarArreglo = (contador, arreglo) => {
  contador.arreglosNuevos += 1;
  contador.elementosNuevos += arreglo.length;
  return arreglo;
};
 
function totalCiudadCadenaContada(ventas, ciudad, contador) {
  const buscada = normalizarCiudad(ciudad);
 
  contador.recorridos += 1;
  const normalizadas = registrarArreglo(
    contador,
    ventas.map((venta) => {
      contador.visitas += 1;
      contador.objetosNuevos += 1;
      return { ...venta, ciudad: normalizarCiudad(venta.ciudad) };
    })
  );
 
  contador.recorridos += 1;
  const deLaCiudad = registrarArreglo(
    contador,
    normalizadas.filter((venta) => {
      contador.visitas += 1;
      return venta.ciudad === buscada;
    })
  );
 
  contador.recorridos += 1;
  const valores = registrarArreglo(
    contador,
    deLaCiudad.map((venta) => {
      contador.visitas += 1;
      return valorVenta(venta);
    })
  );
 
  contador.recorridos += 1;
  return valores.reduce((total, valor) => {
    contador.visitas += 1;
    return total + valor;
  }, 0);
}
 
function totalCiudadUnaPasadaContada(ventas, ciudad, contador) {
  const buscada = normalizarCiudad(ciudad);
  let total = 0;
  contador.recorridos += 1;
  for (const venta of ventas) {
    contador.visitas += 1;
    if (normalizarCiudad(venta.ciudad) === buscada) {
      total += valorVenta(venta);
    }
  }
  return total;
}
 
module.exports = {
  crearContador,
  totalVendidoContado,
  ventaMayorContada,
  totalPorCiudadContado,
  crearContadorMemoria,
  totalCiudadCadenaContada,
  totalCiudadUnaPasadaContada,
};
 