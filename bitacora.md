# Bitácora del proyecto

## Diccionario de datos

La tabla original no traía encabezados; los nombres y significados se infieren de los valores.

| Propiedad | Tipo | Significado |
|---|---|---|
| `id` | number | Identificador consecutivo de la venta (1 a 12). |
| `fecha` | string | Fecha de la venta en formato `AAAA-MM-DD`. Se guarda como texto, no como `Date`. |
| `cliente` | string | Código del cliente (`C01` a `C08`). Es un identificador opaco: no hay nombre. |
| `producto` | string | Nombre del producto vendido (cafés de origen, prensa francesa, molino manual). |
| `ciudad` | string | Ciudad donde se realizó la venta o entrega. |
| `cantidad` | number | Unidades vendidas en la transacción. |
| `precioUnitario` | number | Precio por unidad en pesos colombianos (COP). Se infiere que es unitario porque el mismo producto repite el precio con cantidades distintas (p. ej. Huila 500 g = 42000 con cantidad 1, 2 y 4). |

Valor de una venta = `cantidad * precioUnitario`.

## Casos borde detectados

### 1. Ciudad con mayúsculas inconsistentes (registro `id: 5`)
- **Problema:** aparece `"medellín"` en minúscula, mientras los demás registros usan `"Medellín"`. Al agrupar por ciudad, JavaScript lo trataría como una ciudad distinta.
- **Decisión:** conservar el dato crudo en `datos.js` y normalizar en `analitica.js` (recortar espacios y poner la primera letra en mayúscula) antes de agrupar.

### 2. Cantidad igual a cero (registro `id: 8`)
- **Problema:** la venta de C06 en Cali tiene `cantidad: 0`, es decir, no se vendió nada. Aporta 0 en ingresos y unidades, pero cuenta como un registro y distorsiona promedios y conteos de transacciones.
- **Decisión:** excluirla de ingresos, unidades y del conteo de ventas válidas, pero no borrarla de `datos.js`. Se reportará aparte como registro descartado.

### 3. Clientes: identificadores opacos y cliente sin compras reales
- **Problema A:** `C06` solo aparece en el registro con cantidad 0. Si se cuentan clientes únicos sobre todos los registros, `C06` inflaría el total (8) aunque nunca compró nada.
- **Problema B:** `C01` aparece tres veces (ids 1, 4 y 11), así que contar filas no equivale a contar clientes. Además, los códigos no traen nombre y no se pueden validar contra otra fuente.
- **Decisión:** calcular clientes únicos solo sobre ventas válidas (7 clientes, sin `C06`), y tratar a `C01` como cliente recurrente, no como error.

### Observaciones adicionales
- `fecha` es texto. El formato ISO permite ordenar alfabéticamente, pero para cálculos por día o semana se convertirá a `Date`.
- No hay ids duplicados ni precios contradictorios para un mismo producto: esos controles pasaron.

## Notas de exploración
- `ventas[4]` (posición 4, índice base 0) es el registro `id: 5`: `Origen Sierra 500 g`, justamente el de la ciudad en minúscula.
