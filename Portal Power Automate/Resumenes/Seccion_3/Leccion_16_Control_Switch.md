# 16. Control - Switch

## ¿Qué se aprende en esta lección?

El control Switch permite evaluar un valor y ejecutar diferentes caminos según casos específicos. Es más flexible que una simple condición binaria (true/false) porque puede tener múltiples opciones.

## Puntos clave explicados

* **Qué es un Switch**
  - Una acción de control que evalúa un valor contra múltiples casos.
  - Según qué caso coincida, ejecuta un camino específico.
  - Si ningún caso coincide, ejecuta el default.
  - Muy útil para decisiones con múltiples opciones.

* **Diferencia entre Switch y Condición**
  - Condición: evaluación binaria (verdadero/falso, true/false).
  - Switch: evaluación multi-opción (caso 1, caso 2, caso 3, default).

  **Ejemplo de condición:**
  - ¿El usuario es mayor de 18? Sí o No.

  **Ejemplo de Switch:**
  - ¿Qué número tiene el usuario? 1, 2, 5, 8, u otro.
  - Cada número ejecuta un camino diferente.

* **Estructura de un Switch**
  - Especificas un valor a evaluar (variable, dato dinámico, etc.).
  - Añades casos (case 1, case 2, etc.).
  - Para cada caso definimos qué valor debe coincidir.
  - Dentro de cada caso colocas acciones a ejecutar si coincide.
  - Al final va default (qué hacer si ningún caso coincide).

* **Casos en un Switch**
  - Cada caso compara el valor evaluado contra un valor específico.
  - Si coincide, se ejecutan las acciones dentro de ese caso.
  - Solo se ejecuta UN caso (el que coincide).
  - Los otros casos se ignoran.

* **El Default**
  - Rama que se ejecuta si el valor no coincide con ningún caso.
  - Es opcional pero recomendado.
  - Actúa como "todo lo demás" o "ninguno de los anteriores".

* **Ejemplo práctico: Switch con números**
  - Evaluar: variable "día" (0, 1, 2, 3...).
  - Case 0: ejecutar acción "Lunes".
  - Case 1: ejecutar acción "Martes".
  - Case 2: ejecutar acción "Miércoles".
  - Default: ejecutar acción "Otro día".

* **Ejemplo práctico dentro de un bucle**
  - Tienes un bucle Apply to each iterando números.
  - Dentro del bucle hay un Switch.
  - Cada iteración evalúa el current item.
  - Según su valor, ejecuta un caso diferente.
  - Permite lógica complejas dentro de iteraciones.

* **Ventaja del Switch sobre condicionales anidados**
  - Si usaras condicionales para lo mismo, necesitarías múltiples niveles anidados.
  - Switch es más limpio y fácil de leer.
  - No hay ambigüedad sobre qué se ejecuta.

* **Continuación después del Switch**
  - Las acciones después del Switch (a nivel raíz) se ejecutan SIEMPRE.
  - Independientemente de qué caso se ejecutó.
  - El Switch solo controla qué sucede dentro de sus casos.

## Funciones, palabras clave o elementos importantes

* **Switch**
  - Control que evalúa múltiples casos.

* **Case (Caso)**
  - Una opción específica dentro del Switch.

* **Default**
  - Rama que se ejecuta si ningún caso coincide.

* **Valor evaluado**
  - El dato que compara el Switch contra los casos.

* **Coincidencia**
  - Cuando el valor evaluado iguala a un caso.

* **Bifurcación multi-opción**
  - División del flujo en múltiples caminos posibles.

* **Estados**
  - Diferentes valores posibles que pueden tomar una variable.

* **Categorización**
  - Usar Switch para clasificar en categorías.

* **Flujo de control**
  - El camino que sigue la ejecución según el Switch.

## Resumen final en pocas palabras

El Switch evalúa un valor contra múltiples casos: si coincide con caso 1, ejecuta rama 1; si coincide con caso 2, ejecuta rama 2; si no coincide con ninguno, ejecuta default. Es más limpio que condicionales anidados para decisiones multi-opción y muy útil dentro de bucles.
