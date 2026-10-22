# 14. Control - Condiciones

## ¿Qué se aprende en esta lección?

Las condiciones permiten que el flujo tome decisiones: si se cumple una condición, ejecuta un camino; si no, ejecuta otro. Es como un "si/entonces" que bifurca el flujo en dos ramas.

## Puntos clave explicados

* **Qué es una condición**
  - Una acción de control que evalúa si algo es verdadero o falso.
  - Si la condición es verdadera, se ejecutan las acciones en la rama true.
  - Si la condición es falsa, se ejecutan las acciones en la rama false.
  - El flujo continúa después de cualquiera de las dos ramas.

* **Estructura visual**
  - La acción condición muestra dos ramas: true y false.
  - Cada rama es un contenedor donde agregas acciones específicas.
  - Las acciones dentro de cada rama se ejecutan solo si esa rama es seleccionada.

* **Operadores de comparación disponibles**
  - contains: contiene (para texto).
  - doesn't contain: no contiene (para texto).
  - equals: es igual a.
  - is not equal: no es igual a.
  - is greater than: es mayor que (para números).
  - is greater or equal: es mayor o igual.
  - is less than: es menor que (para números).
  - is less or equal: es menor o igual.
  - starts with: empieza con (para texto).
  - ends with: termina con (para texto).

* **Estructura de una condición**
  - Selecciona un valor (dinámico o variable).
  - Selecciona un operador de comparación.
  - Proporciona el valor a comparar.

* **Ejemplo simple**
  - Evaluar: edad es mayor que 18.
  - Si es verdadero: mostrar mensaje "Es adulto".
  - Si es falso: mostrar mensaje "Es menor de edad".

* **Combinación de múltiples condiciones con AND**
  - Puedes añadir más filas de condiciones.
  - AND significa: TODAS las condiciones deben cumplirse.
  - Ejemplo: edad > 18 AND edad < 99 (rango de edad válido).
  - Si una falla, toda la condición es falsa.

* **Combinación de múltiples condiciones con OR**
  - OR significa: CUALQUIERA de las condiciones puede cumplirse.
  - Ejemplo: nombre contiene "Annie" OR nombre contiene "Daniel".
  - Si al menos una se cumple, la condición es verdadera.

* **Agrupación de condiciones**
  - Puedes crear grupos de condiciones con AND u OR.
  - Útil para lógicas complejas.
  - Ejemplo: (edad > 18 AND edad < 99) AND (nombre contiene "Daniel").

* **Importancia de nombrar las acciones**
  - Es crítico poner nombres descriptivos a las acciones de control.
  - Cuando el flujo crece, un nombre genérico "Condition" no es suficiente.
  - Nombres claros como "¿Es mayor de edad?" hacen el flujo legible.
  - Un flujo bien nombrado es mantenible en el tiempo.

* **Flujo de ejecución**
  - El flujo evalúa la condición.
  - Sigue una rama (true o false).
  - Ejecuta todas las acciones en esa rama.
  - Continúa con las acciones que estén después de la condición (nivel raíz).

## Funciones, palabras clave o elementos importantes

* **Condición**
  - Acción de control que bifurca el flujo en dos caminos.

* **Rama true**
  - Camino que se ejecuta si la condición es verdadera.

* **Rama false**
  - Camino que se ejecuta si la condición es falsa.

* **Operador de comparación**
  - Símbolo o palabra que compara dos valores.

* **AND (Y lógico)**
  - Todas las condiciones DEBEN cumplirse.

* **OR (O lógico)**
  - Al menos UNA condición debe cumplirse.

* **Valor dinámico**
  - Dato que viene de acciones previas o variables.

* **Bifurcación**
  - División del flujo en dos caminos diferentes.

* **Flujo de control**
  - El camino que sigue la ejecución según condiciones.

## Resumen final en pocas palabras

Las condiciones bifurcan el flujo: si se cumple, ejecuta rama true; si no, rama false. Se combinan con operadores (es mayor que, contiene, etc.) y se pueden concatenar con AND (todas deben cumplirse) u OR (cualquiera puede cumplirse). Nombra las acciones claramente para mantener el flujo legible.
