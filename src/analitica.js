
module.exports = {};


function esValida(venta) {
  return venta.cantidad > 0;
}
 
function valorVenta(venta) {
  return venta.cantidad * venta.precioUnitario;
}
 
function totalVendido(ventas) {
  let total = 0;
  for (const venta of ventas) {
    total += valorVenta(venta);
  }
  return total;
}
 
function unidadesVendidas(ventas) {
  let unidades = 0;
  for (const venta of ventas) {
    unidades += venta.cantidad;
  }
  return unidades;
}
 
function ventaMayor(ventas) {
  let mayor = null;
  for (const venta of ventas) {
    if (!esValida(venta)) continue;
    if (mayor === null || valorVenta(venta) > valorVenta(mayor)) {
      mayor = venta;
    }
  }
  return mayor;
}
 
function ticketPromedio(ventas) {
  let total = 0;
  let validas = 0;
  for (const venta of ventas) {
    if (!esValida(venta)) continue;
    total += valorVenta(venta);
    validas++;
  }
  return validas === 0 ? null : total / validas;
}

function normalizarCiudad(ciudad) {
  return String(ciudad).trim().toLowerCase();
}
 
function ventasPorCiudad(ventas, ciudad) {
  const buscada = normalizarCiudad(ciudad);
  let total = 0;
  for (const venta of ventas) {
    if (normalizarCiudad(venta.ciudad) === buscada) {
      total += valorVenta(venta);
    }
  }
  return total;
}
 
module.exports = {
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad,
};
 