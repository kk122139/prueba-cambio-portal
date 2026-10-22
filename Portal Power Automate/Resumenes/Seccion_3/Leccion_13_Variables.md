# 13. Variables

## ¿Qué se aprende en esta lección?

Las variables son contenedores que almacenan valores dentro de un flujo. Aprenderás qué tipos existen, cómo inicializarlas, cómo modificarlas y dónde deben estar ubicadas en la estructura del flujo.

## Puntos clave explicados

* **Qué es una variable**
  - Un contenedor que almacena un valor durante la ejecución del flujo.
  - Tiene un nombre único que la identifica.
  - Puedes usar ese nombre para referirte al valor almacenado.
  - Similar a una etiqueta con una caja: la etiqueta (nombre) identifica el contenido.

* **Obligatorio: inicializar la variable**
  - Antes de usar una variable, siempre debes inicializarla.
  - Inicializar significa crear la variable y asignarle un valor inicial.
  - Sin inicialización, la variable no existe y causará error.

* **Tipos de variables disponibles**

  **Booleano:**
  - Puede ser verdadero (sí) o falso (no).
  - Se usa para decisiones simple: ¿es esto verdadero?

  **Entero:**
  - Números sin decimales: 0, 1, 5, 100, -10.
  - Se usa para contar, iterar, hacer cálculos enteros.

  **Float (decimal):**
  - Números con decimales: 3.14, 99.99, 0.5.
  - Se usa para dinero, mediciones con precisión.

  **String (texto):**
  - Cadenas de caracteres: "Barcelona", "Juan López", "Automatización".
  - Se usa para almacenar nombres, direcciones, descripciones.

  **Objeto:**
  - Estructuras complejas como JSON.
  - Se usa para almacenar datos complejos con múltiples propiedades.

  **Array:**
  - Lista de múltiples elementos del mismo tipo.
  - Se usa para almacenar colecciones: lista de ciudades, lista de números.

* **Operaciones con variables según el tipo**

  **Para variables numéricas (entero, float):**
  - Incrementar: sumar 1 al valor actual.
  - Decrementar: restar 1 al valor actual.
  - Asignar: dar un nuevo valor.

  **Para cualquier tipo:**
  - Asignar: establecer un nuevo valor.

  **Para arrays:**
  - Añadir elemento: agregar un valor nuevo a la lista.

* **Ejemplo práctico: variable contador**
  - Crear variable tipo entero llamada "contador" con valor inicial 0.
  - Incrementarla: el valor pasa de 0 a 1.
  - Decrementarla: el valor vuelve de 1 a 0.

* **Ejemplo práctico: variable array**
  - Crear variable tipo array llamada "ciudades" sin valor inicial.
  - Añadir "Barcelona" a la variable.
  - Añadir "Madrid" a la variable.
  - Ahora "ciudades" contiene dos elementos.

* **Restricción importante: ubicación en el flujo**
  - Las variables SIEMPRE deben inicializarse en el PRIMER NIVEL del flujo.
  - No pueden inicializarse dentro de bucles o condicionales.
  - Sí se pueden usar dentro de bucles y condicionales después de inicializadas.

* **Recomendación del instructor**
  - Inicializa todas las variables que necesitarás al principio del flujo.
  - Si se te olvida una, puedes insertar una nueva antes después, aún en el primer nivel.
  - Esto mantiene el flujo organizado y evita errores.

## Funciones, palabras clave o elementos importantes

* **Variable**
  - Contenedor que almacena un valor con un nombre único.

* **Inicializar**
  - Crear una variable y asignarle un valor inicial.

* **Tipo de dato**
  - La clasificación de qué tipo de valor puede almacenar.

* **Booleano**
  - Tipo que solo puede ser verdadero o falso.

* **Entero (Integer)**
  - Números sin decimales.

* **Float o Decimal**
  - Números con punto decimal.

* **String o Texto**
  - Cadena de caracteres.

* **Array o Lista**
  - Colección de múltiples elementos del mismo tipo.

* **Objeto**
  - Estructura compleja con múltiples propiedades.

* **Incrementar/Decrementar**
  - Sumar o restar 1 a una variable numérica.

* **Asignar**
  - Cambiar el valor de una variable.

* **Primer nivel del flujo**
  - La ubicación raíz donde deben inicializarse todas las variables.

## Resumen final en pocas palabras

Las variables son contenedores con nombre que almacenan valores. Existen varios tipos: booleano, entero, float, string, objeto y array. Siempre deben inicializarse en el primer nivel del flujo antes de usarse. Se pueden incrementar, decrementar, asignar o extender (si son arrays).
