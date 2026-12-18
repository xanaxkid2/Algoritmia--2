Bitácora del proyecto
Diccionario de datos

La tabla original no traía encabezados; los nombres se deducen de los valores.

Propiedad	Tipo	Significado
id	número	Número de la venta (1 a 12).
fecha	texto	Día de la venta, en formato AAAA-MM-DD.
cliente	texto	Código del cliente (C01 a C08). No trae nombre.
producto	texto	Producto vendido.
ciudad	texto	Ciudad de la venta.
cantidad	número	Unidades vendidas.
precioUnitario	número	Precio de una unidad, en pesos colombianos.

El valor de una venta es cantidad × precioUnitario.

Casos borde detectados
Ciudad mal escrita (venta 5): aparece "medellín" en minúscula. Decisión: dejar el dato como vino y corregirlo al analizar, para que cuente como Medellín.
Cantidad cero (venta 8): una venta sin unidades. Decisión: no contarla como venta, pero conservarla en los datos y mostrarla como "descartada" en el reporte.
Clientes: C06 solo aparece en la venta de cantidad cero, así que no cuenta como cliente real (quedan 7). C01 compra tres veces: es un cliente recurrente, no un error.
Decisiones principales
Sin datos: los totales y las unidades dan 0. La venta mayor y el ticket promedio dan "sin dato" (null), porque no hay venta que mostrar ni promedio posible. Un día sin ventas da ceros.
Ciudades: se comparan sin importar mayúsculas ni espacios sobrantes, pero sí distinguen tildes.
Top de productos: no cambia el orden de la lista original.
Qué hace cada función

Todas recorren las ventas una sola vez. Las que calculan ventas válidas dejan fuera la cantidad 0, y las que agrupan usan la ciudad o el producto como clave.

Función	Qué responde	Si no hay ventas
totalVendido, unidadesVendidas	Cuánto dinero y cuántas unidades se vendieron.	0
ventaMayor	Cuál fue la venta más grande.	sin dato
ticketPromedio	Cuánto vale en promedio una venta válida.	sin dato
ventasPorCiudad, totalPorCiudad	Cuánto vendió una ciudad, o todas.	0 / lista vacía
unidadesPorProducto	Cuántas unidades se vendieron de cada producto.	lista vacía
topProductosPorValor	Los productos que más dinero generaron.	lista vacía
ventasDelDia	Cómo le fue a la tienda en un día.	ceros
¿Cómo crece el trabajo al tener más ventas?

Para medirlo conté un paso cada vez que una función mira una venta o hace una comparación.

Predicción (escrita antes de medir): si las ventas se multiplican por 10, el trabajo de totalVendido, ventaMayor y totalPorCiudad también se multiplica por 10, porque cada una recorre la lista una sola vez.

Resultado:

Ventas	totalVendido	ventaMayor	totalPorCiudad
100	100	399	200
1.000	1.000	3.999	2.000
10.000	10.000	39.999	20.000
100.000	100.000	399.999	200.000

La predicción se cumplió: en cada salto el trabajo se multiplicó por 10 (en ventaMayor, por 10,02 o menos).

Clasificación: las tres funciones son O(n), es decir, su trabajo crece en proporción directa al número de ventas.

No son O(1): el trabajo no se queda fijo; sube de 100 a 100.000 pasos.
No son O(n²): en ese caso el trabajo se multiplicaría por 100 en cada salto, y aquí fue por 10.
ventaMayor hace unas 4 veces más pasos por venta que totalVendido, y totalPorCiudad el doble, pero las tres crecen al mismo ritmo.