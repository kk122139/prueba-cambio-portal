# 5. Funciones para manipular array - First y Last

## ¿Qué se aprende en esta lección?

Aprenderás a usar las funciones First y Last para extraer el primer y último elemento de un array, sin necesidad de iterar sobre todos los elementos.

## Puntos clave explicados

* **Qué son First y Last**
  - First: extrae el primer elemento de un array.
  - Last: extrae el último elemento de un array.
  - Son funciones complementarias.
  - Muy eficientes para estos casos.

* **Para qué sirven**
  - Acceder rápido al inicio o final.
  - Validar primero/último elemento.
  - Crear lógica condicional.
  - Sin necesidad de iterar.

* **Sintaxis de First**
  - first(array).
  - Parámetro único: el array.
  - Retorna: el primer elemento del array.
  - Muy simple.

* **Sintaxis de Last**
  - last(array).
  - Parámetro único: el array.
  - Retorna: el último elemento del array.
  - Idéntica a First excepto que es Last.

* **Ejemplo simple**
  - Array: ["Juan", "Ana", "María", "Luis", "Dani"].
  - first(array) → "Juan".
  - last(array) → "Dani".
  - Ambas operaciones instantáneas.

* **Casos de uso de First**

  **Obtener primero:**
  - En lista de resultados: obtener primero.
  - En emails: primer remitente.
  - En datos: elemento inicial.

  **Validación:**
  - Verificar que array no está vacío.
  - Procesar solo el primero.
  - Condicionales basadas en primero.

* **Casos de uso de Last**

  **Obtener último:**
  - Último elemento procesado.
  - Última acción realizada.
  - Elemento más reciente.

  **Validación:**
  - Verificar final de lista.
  - Procesar último elemento.
  - Condicionales basadas en último.

* **Diferencia con índices**
  - First/Last: no necesitas índices.
  - Más limpio que array[0] o array[length-1].
  - Más legible.
  - Menos propenso a errores.

* **Comportamiento con arrays especiales**
  - Array vacío: retorna error o null (depende contexto).
  - Un elemento: first y last retornan el mismo.
  - Dos elementos: first distinto de last.
  - N elementos: siempre funciona.

* **Combinación con Split**
  - Split crea array.
  - First extrae primer elemento.
  - Last extrae último elemento.
  - Patrón muy común.

* **Ejemplo práctico**
  - Texto: "Juan,Ana,María,Luis,Dani".
  - Split por coma: ["Juan", "Ana", "María", "Luis", "Dani"].
  - first(array) → "Juan".
  - last(array) → "Dani".

* **Caso real: procesamiento de lista**
  1. Recibir lista de nombres.
  2. Split para crear array.
  3. First para obtener primero.
  4. Last para obtener último.
  5. Procesar con lógica específica.

* **Alternativa a Apply to each**
  - Si solo necesitas primero/último.
  - No necesitas iterar todo array.
  - First/Last mucho más eficiente.
  - Reduce complejidad.

* **Combinación: First + Last**
  - Extraer inicio y final.
  - Útil para validar rango.
  - Comparar primero vs último.
  - Crear lógica especial.

* **Ventajas sobre índices**
  - No necesitas conocer longitud.
  - Código más legible.
  - Menos propenso a índices incorrectos.
  - Más mantenible.

## Funciones, palabras clave o elementos importantes

* **First**
  - Función que extrae primer elemento.

* **Last**
  - Función que extrae último elemento.

* **Array**
  - Colección de elementos.

* **Elemento**
  - Un item del array.

* **Índice**
  - Posición en array (0, 1, 2...).

* **Primero**
  - Elemento al inicio.

* **Último**
  - Elemento al final.

* **Extracción**
  - Obtener elemento específico.

* **Acceso directo**
  - Sin iterar todo array.

* **Eficiencia**
  - Rápido y directo.

* **Split**
  - Crea array de texto.

* **Aplicación**
  - Uso en caso real.

## Resumen final en pocas palabras

First extrae el primer elemento de un array. Last extrae el último. Sintaxis simple: first(array), last(array). Muy útil con Split. Más eficiente que iterar todo array. Código más legible que usar índices.
