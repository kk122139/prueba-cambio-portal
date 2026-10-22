# 7. Funciones para manipular array - Skip

## ¿Qué se aprende en esta lección?

Aprenderás a usar la función Skip para saltar los primeros N elementos de un array, permitiendo obtener un subconjunto a partir de una posición específica.

## Puntos clave explicados

* **Qué es Skip**
  - Función que salta los primeros N elementos.
  - Especificas cuántos elementos ignorar.
  - Retorna array sin esos elementos.
  - Complementaria a Take.

* **Para qué sirve Skip**
  - Obtener elementos después de primeros N.
  - Implementar paginación.
  - Saltar encabezados o líneas iniciales.
  - Procesar subconjuntos específicos.

* **Sintaxis de Skip**
  - skip(array, cantidad).
  - Primer parámetro: el array.
  - Segundo parámetro: número de elementos a saltar.
  - Retorna: array sin los N primeros.

* **Ejemplo simple**
  - Array: ["Juan", "Ana", "María", "Luis", "Dani"].
  - skip(array, 1) → ["Ana", "María", "Luis", "Dani"].
  - skip(array, 2) → ["María", "Luis", "Dani"].
  - skip(array, 3) → ["Luis", "Dani"].

* **Cantidad mayor que array**
  - Si array tiene 5 elementos y skipeas 10.
  - Resultado: array vacío [].
  - No hay elementos después de posición 10.
  - Sin error, simplemente vacío.

* **Cantidad cero**
  - skip(array, 0) → retorna array completo.
  - No salta nada.
  - Equivalente a no hacer Skip.
  - Útil si número viene de variable.

* **Casos de uso reales**

  **Paginación avanzada:**
  - Array: 1000 elementos.
  - Página 1: take(array, 10).
  - Página 2: skip(array, 10), take(20).
  - Página 3: skip(array, 20), take(30).

  **Saltar encabezados:**
  - Archivo CSV con encabezado.
  - skip(array, 1) para ignorar encabezado.
  - Procesa datos reales.

  **Exluir iniciales:**
  - Lista de tareas: skip primeras completadas.
  - Procesa pendientes.

* **Combinación: Skip + Take (Paginación)**
  - skip(array, 10) salta primeros 10.
  - take(resultado, 10) toma siguientes 10.
  - Resultado: elementos 11-20.
  - Patrón: skip((página-1)*tamaño), take(tamaño).

* **Ejemplo paginación**
  - Array: ["A", "B", "C", "D", "E"].
  - Página 1: skip(0), take(2) → ["A", "B"].
  - Página 2: skip(2), take(2) → ["C", "D"].
  - Página 3: skip(4), take(2) → ["E"].

* **Diferencia con First/Last**
  - First: solo primer elemento.
  - Last: solo último elemento.
  - Skip: salta N, devuelve resto.
  - Last es más específico.

* **Diferencia con Take**
  - Take: toma primeros N.
  - Skip: salta primeros N.
  - Operaciones opuestas pero complementarias.
  - Juntas crean paginación.

* **Orden importante**
  - skip(array, 2) → ignora A y B.
  - take(resultado, 2) → toma C y D.
  - Distinto de: take(array, 2) → A y B.
  - El orden cambia resultado.

* **Validación antes de Skip**
  - Verificar cantidad válida.
  - Verificar no es negativa.
  - Considerar si cantidad > longitud.
  - Código defensivo.

* **Caso real: procesar por lotes**
  1. Tienes 100 registros.
  2. Procesas 10 por vez (lotes).
  3. Lote 1: skip(0), take(10).
  4. Lote 2: skip(10), take(10).
  5. Lote 3: skip(20), take(10).

* **Combinación: Split + Skip + Take**
  1. Texto separado por coma.
  2. Split crea array.
  3. Skip salta primeros.
  4. Take obtiene cantidad.
  5. Procesa subconjunto específico.

## Funciones, palabras clave o elementos importantes

* **Skip**
  - Función que salta N elementos.

* **Cantidad**
  - Número de elementos a saltar.

* **Paginación**
  - División de resultados.

* **Lotes**
  - Procesamiento en grupos.

* **Página**
  - Subconjunto en paginación.

* **Saltar**
  - Ignorar elementos.

* **Siguiente**
  - Elemento después del saltado.

* **Resto**
  - Elementos que quedan.

* **Offset**
  - Cuánto saltamos (posición).

* **Subconjunto**
  - Parte del array.

* **Índice**
  - Posición en array.

* **Take**
  - Función complementaria a Skip.

## Resumen final en pocas palabras

Skip salta los primeros N elementos de un array, devolviendo el resto. Sintaxis: skip(array, cantidad). Combinada con Take crea paginación. Ejemplo: skip(10), take(10) = elementos 11-20. Si cantidad > longitud, retorna array vacío.
