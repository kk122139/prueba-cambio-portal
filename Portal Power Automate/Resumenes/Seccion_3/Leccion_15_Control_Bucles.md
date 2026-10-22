# 15. Control - Bucles

## ¿Qué se aprende en esta lección?

Los bucles permiten repetir acciones automáticamente múltiples veces. Existen dos tipos: Do-Until (ejecuta hasta cumplir condición) y Apply to each (recorre un array).

## Puntos clave explicados

* **Qué es un bucle**
  - Una acción de control que repite otras acciones múltiples veces.
  - Automatiza tareas repetitivas sin duplicar código.
  - Procesa listas de elementos de uno en uno.

* **Tipo 1: Do-Until (Haz hasta que)**
  - Ejecuta un bloque de acciones hasta que se cumpla una condición.
  - Requiere definir explícitamente un punto de ruptura.
  - El punto de ruptura es una condición: cuando se cumple, se detiene.
  - Útil cuando no sabes cuántos elementos hay, pero sabes cuándo parar.

  **Estructura Do-Until:**
  - Dentro del bucle colocas acciones que se repiten.
  - Una de esas acciones típicamente modifica una variable (contador).
  - En el pie del bucle especificas: "hasta que [condición]".
  - Ejemplo: "añade número al array" → "incrementa contador" → "hasta que contador = 10".

  **Ejemplo práctico:**
  - Tienes un contador en 0.
  - Dentro del bucle: añades el contador a un array.
  - Luego incrementas el contador.
  - Estableces: "hasta que contador = 10".
  - Resultado: array con números del 0 al 9.

* **Tipo 2: Apply to each (Aplica a cada)**
  - Recorre un array elemento por elemento.
  - Para cada elemento, ejecuta un bloque de acciones.
  - No necesitas definir punto de ruptura: se detiene cuando no hay más elementos.
  - Útil cuando ya tienes una colección que quieres procesar.

  **Estructura Apply to each:**
  - Especificas sobre qué array quieres iterar.
  - Power Automate asigna automáticamente "current item" a cada elemento.
  - Dentro del bucle usas "current item" para referenciar el elemento actual.
  - Se repite tantas veces como elementos haya.

  **Ejemplo práctico:**
  - Tienes un array de números [0, 1, 2, 3...].
  - Quieres multiplicar cada uno por otro número.
  - Apply to each itera: primera ejecución con 0, segunda con 1, etc.
  - Dentro: multiplica "current item" por el valor deseado.

* **Diferencia clave entre Do-Until y Apply to each**
  - Do-Until: tú defines cuándo parar (punto de ruptura).
  - Apply to each: para automáticamente al agotar el array.

* **Uso de variables dentro de bucles**
  - Las variables deben inicializarse FUERA del bucle (primer nivel).
  - DENTRO del bucle puedes modificarlas (incrementar, decrementar, asignar).
  - Esto permite contar iteraciones o acumular resultados.

* **Ejemplo combinado: llenar array con Do-Until**
  - Inicializar variable contador = 0.
  - Inicializar variable array = vacío.
  - Do-Until:
    - Añadir contador al array.
    - Incrementar contador.
    - Hasta que contador = 10.
  - Resultado: array contiene [0, 1, 2...9].

* **Ejemplo combinado: procesar array con Apply to each**
  - Teniendo el array anterior [0, 1, 2...9].
  - Apply to each sobre ese array:
    - Para cada elemento (current item).
    - Calcular: current item × otro valor.
    - Mostrar el resultado.
  - Resultado: 10 cálculos diferentes, uno por cada elemento.

## Funciones, palabras clave o elementos importantes

* **Bucle**
  - Control que repite acciones múltiples veces.

* **Do-Until**
  - Bucle que ejecuta hasta cumplir una condición.

* **Apply to each**
  - Bucle que procesa cada elemento de una colección.

* **Punto de ruptura**
  - Condición que detiene un bucle (en Do-Until).

* **Iteración**
  - Cada repetición del bucle.

* **Current item**
  - Elemento actual en una iteración (en Apply to each).

* **Contador**
  - Variable que cuenta iteraciones en un Do-Until.

* **Array**
  - Colección de elementos que se itera.

* **Incrementar/Decrementar**
  - Sumar o restar 1 a un contador.

* **Automatización repetitiva**
  - Ejecución automática de la misma acción múltiples veces.

## Resumen final en pocas palabras

Los bucles repiten acciones automáticamente. Do-Until itera hasta cumplir una condición (requiere punto de ruptura explícito). Apply to each itera sobre cada elemento de un array (se detiene automáticamente). Ambos evitan trabajo manual repetitivo y procesan colecciones eficientemente.
