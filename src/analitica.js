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
 
const sumar = (acumulado, valor) => acumulado + valor;
 
function totalVendidoM(ventas) {
  return ventas.map((venta) => valorVenta(venta)).reduce(sumar, 0);
}
 
function unidadesVendidasM(ventas) {
  return ventas.map((venta) => venta.cantidad).reduce(sumar, 0);
}
 
function ventasPorCiudadM(ventas, ciudad) {
  const buscada = normalizarCiudad(ciudad);
  return ventas
    .filter((venta) => normalizarCiudad(venta.ciudad) === buscada)
    .map((venta) => valorVenta(venta))
    .reduce(sumar, 0);
}
 
function formatearCiudad(ciudad) {
  return normalizarCiudad(ciudad)
    .split(/\s+/)
    .map((palabra) => palabra.charAt(0).toUpperCase() + palabra.slice(1))
    .join(" ");
}
 
function totalPorCiudad(ventas) {
  return ventas.reduce((grupos, venta) => {
    const ciudad = formatearCiudad(venta.ciudad);
    grupos[ciudad] = (grupos[ciudad] || 0) + valorVenta(venta);
    return grupos;
  }, {});
}
 
function unidadesPorProducto(ventas) {
  return ventas.reduce((grupos, venta) => {
    grupos[venta.producto] = (grupos[venta.producto] || 0) + venta.cantidad;
    return grupos;
  }, {});
}
 
function topProductosPorValor(ventas, k) {
  const totales = ventas.reduce((grupos, venta) => {
    grupos[venta.producto] = (grupos[venta.producto] || 0) + valorVenta(venta);
    return grupos;
  }, {});
 
  const n = Math.max(0, Math.floor(k));
  return Object.entries(totales)
    .map(([producto, total]) => ({ producto, total }))
    .sort((a, b) => b.total - a.total || a.producto.localeCompare(b.producto))
    .slice(0, n);
}
 
function ventasDelDia(ventas, fecha) {
  const buscada = String(fecha).trim();
  const delDia = ventas.filter((venta) => venta.fecha === buscada);
  return {
    fecha: buscada,
    ventasValidas: delDia.filter(esValida).length,
    unidades: unidadesVendidas(delDia),
    total: totalVendido(delDia),
  };
}
 
function totalCiudadCadena(ventas, ciudad) {
  const buscada = normalizarCiudad(ciudad);
  return ventas
    .map((venta) => ({ ...venta, ciudad: normalizarCiudad(venta.ciudad) }))
    .filter((venta) => venta.ciudad === buscada)
    .map((venta) => valorVenta(venta))
    .reduce((total, valor) => total + valor, 0);
}
 
function totalCiudadUnaPasada(ventas, ciudad) {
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
  esValida,
  formatearCiudad,
  normalizarCiudad,
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad,
  totalVendidoM,
  unidadesVendidasM,
  ventasPorCiudadM,
  totalPorCiudad,
  unidadesPorProducto,
  topProductosPorValor,
  ventasDelDia,
  totalCiudadCadena,
  totalCiudadUnaPasada,
};
 