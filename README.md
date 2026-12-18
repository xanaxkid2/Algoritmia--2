# Análisis de ventas

Proyecto en JavaScript (Node.js, CommonJS) para explorar y analizar 12 ventas de una tienda de café.

## Estructura

```
.
├── bitacora.md        # Diccionario de datos, casos borde y decisiones
├── README.md
└── src/
    ├── datos.js       # Arreglo `ventas` con datos crudos (sin limpiar)
    ├── explorar.js    # Exploración inicial por consola
    └── analitica.js   # Funciones de análisis y limpieza (en construcción)
```

## Uso

```bash
node src/explorar.js
```

## Principio de trabajo

Los datos en `datos.js` se mantienen tal como vinieron, errores incluidos. La limpieza ocurre en `analitica.js` y cada decisión queda documentada en `bitacora.md`.
