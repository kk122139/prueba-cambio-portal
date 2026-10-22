# 12. Funciones de Expresión

## ¿Qué se aprende en esta lección?

Las funciones de expresión permiten transformar, manipular y calcular datos dentro de un flujo. Son fórmulas avanzadas que van más allá de los datos dinámicos simples, permitiendo operaciones complejas con textos, números, fechas y decisiones lógicas.

## Puntos clave explicados

* **Qué son las funciones de expresión**
  - Valores generados mediante funciones avanzadas en Power Automate.
  - Permiten transformar y manipular datos dinámicos según necesidades del flujo.
  - Brindan control avanzado permitiendo diseñar flujos más inteligentes.

* **Para qué sirven**
  - Concatenar textos: unir dos fragmentos de texto en uno.
  - Hacer cálculos matemáticos: sumar, restar, multiplicar, dividir.
  - Manejar fechas: sumar días, formatear fechas, obtener la fecha actual.
  - Tomar decisiones condicionales: if/else, equals, and, or.

* **Cómo acceder a las funciones**
  - En cualquier campo de entrada, busca el símbolo FX (rayo).
  - Al hacer clic aparece un cuadro de texto para escribir la función.
  - También ves una pestaña de "Dynamic Content" para contenido dinámico.
  - Puedes mezclar funciones con datos dinámicos en la misma expresión.

* **Principales tipos de funciones**

  **Funciones matemáticas:**
  - add: sumar números
  - sub: restar números
  - mul: multiplicar números
  - div: dividir números
  - mod: devuelve el residuo de una división

  **Funciones de texto:**
  - concat: concatenar (unir) múltiples textos
  - substring: extraer parte de un texto
  - toLower: convertir a minúsculas
  - toUpper: convertir a mayúsculas
  - replace: reemplazar caracteres

  **Funciones de fechas y horas:**
  - utcNow: obtener la fecha actual en UTC
  - addDays: sumar días a una fecha
  - addMinutes: sumar minutos a una fecha
  - formatDateTime: formatear fecha en un formato específico

  **Funciones condicionales:**
  - if: condicional si/entonces
  - equals: comparar igualdad
  - and: ambas condiciones deben cumplirse
  - or: una o la otra condición se cumple

  **Funciones de conversión y colecciones:**
  - Convertir entre tipos (entero a texto, etc.)
  - first: obtener el primer elemento de una lista
  - last: obtener el último elemento de una lista
  - contains: comprobar si un elemento está en una lista

* **Ejemplo práctico: sumar días a hoy**
  - Usar addDays para sumar 7 días a la fecha de hoy (utcNow).
  - El resultado es una fecha 7 días en el futuro.
  - Muy útil para establecer fechas de vencimiento o recordatorios.

* **Documentación y práctica**
  - Microsoft proporciona documentación completa de todas las funciones.
  - Lo importante es conocer que existen y qué utilidad tienen.
  - La mejor forma de aprender es experimentar y practicar.

## Funciones, palabras clave o elementos importantes

* **FX (símbolo de función)**
  - Ícono que abre el editor de expresiones.

* **Expresión**
  - Fórmula que realiza un cálculo o transformación.

* **Contenido dinámico**
  - Datos disponibles de acciones previas que se pueden mezclar en expresiones.

* **Transformación de datos**
  - Cambiar formato, tipo o contenido de un valor.

* **Concatenación**
  - Unir múltiples textos en uno solo.

* **Funciones matemáticas**
  - Operaciones aritméticas: suma, resta, multiplicación, división.

* **Funciones de texto**
  - Operaciones con cadenas de caracteres: unir, extraer, cambiar caso.

* **Funciones de fecha**
  - Operaciones con fechas y horas: sumar, restar, formatear.

* **Funciones lógicas**
  - Operaciones que devuelven verdadero o falso para tomar decisiones.

## Resumen final en pocas palabras

Las funciones de expresión permiten transformaciones avanzadas de datos mediante operaciones matemáticas, de texto, de fechas y lógicas. Se acceden con el símbolo FX y se pueden combinar con contenido dinámico. Elevan la potencia de los flujos permitiendo diseños más inteligentes y adaptables.
