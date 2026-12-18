# Análisis de ventas

Proyecto en JavaScript (Node.js, CommonJS) que analiza 12 ventas de una tienda de café y repuestos para preparar café: cafés de origen, prensa francesa y molino manual, vendidos entre el 1 y el 6 de septiembre de 2026 en Medellín, Bogotá, Cali y Pereira. También incluye un generador de ventas aleatorias y una medición de cómo crece el trabajo de las funciones al aumentar los datos.

Los datos viven en `src/datos.js` tal como llegaron, errores incluidos. La limpieza se hace en `src/analitica.js` y cada decisión está documentada en `bitacora.md`.

## Cómo ejecutarlo

Requiere Node.js 16.6 o superior. No hay dependencias que instalar.

```bash
node src/reporte.js
node src/explorar.js
node src/probar.js
node src/verificar.js
node src/medir.js
```

- `reporte.js`: imprime el informe completo.
- `explorar.js`: muestra los datos crudos (cantidad, primer y último registro, tabla).
- `probar.js`: ejecuta las pruebas de las funciones, del generador y de las versiones instrumentadas.
- `verificar.js`: compara las versiones con ciclo y con métodos de arreglo, y marca cada par como OK o DIFERENTE.
- `medir.js`: cuenta las operaciones de `totalVendido`, `ventaMayor` y `totalPorCiudad` con n = 100, 1.000, 10.000 y 100.000 ventas generadas.

## Preguntas que responde

- ¿Cuánto se vendió en total, cuántas unidades y cuál fue el ticket promedio?
- ¿Cuál fue la venta más grande?
- ¿Cuánto vendió cada ciudad y qué parte del total representa?
- ¿Cuántas unidades se vendieron de cada producto?
- ¿Qué tres productos generaron más dinero?
- ¿Cómo le fue a la tienda un día concreto, incluso si ese día no hubo ventas?
- ¿Cómo crece el trabajo de cada función cuando se multiplica por 10 el número de ventas?

## Estructura

```
.
├── bitacora.md          Diccionario de datos, casos borde, decisiones y complejidad
├── README.md
└── src/
    ├── datos.js         Arreglo `ventas` con los datos crudos
    ├── analitica.js     Funciones de análisis
    ├── generador.js     generarVentas(n): ventas aleatorias con la misma estructura
    ├── instrumentadas.js Versiones con contador de operaciones
    ├── reporte.js       Informe por consola
    ├── explorar.js      Exploración inicial
    ├── medir.js         Tabla de operaciones por tamaño de entrada
    ├── probar.js        Pruebas
    └── verificar.js     Ciclo vs. métodos de arreglo
```