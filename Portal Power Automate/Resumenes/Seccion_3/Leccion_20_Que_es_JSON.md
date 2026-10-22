# 20. Qué es JSON y por qué es importante

## ¿Qué se aprende en esta lección?

JSON es un formato estándar para intercambio de datos. Es fundamental en Power Automate porque la mayoría de conectores y APIs lo utilizan.

## Puntos clave explicados

* **Qué es JSON**
  - JSON = JavaScript Object Notation (Notación de Objetos de JavaScript).
  - Es un formato ligero para intercambio de datos.
  - Es independiente del lenguaje de programación.
  - Se usa en prácticamente todas las aplicaciones modernas.

* **Estructura básica de JSON**
  - Usa llaves {} para delimitar un objeto.
  - Contiene pares nombre-valor (key-value).
  - Cada nombre va seguido de dos puntos (:).
  - Los pares van separados por comas (,).
  - El último par NO lleva coma.

  **Ejemplo simple:**
  ```
  {
    "nombre": "Juan",
    "edad": 30,
    "email": "juan@example.com"
  }
  ```

* **Tipos de datos en JSON**
  - String (texto): "Juan", "correo@example.com".
  - Número: 30, 99.99, 0, -5.
  - Booleano: true, false.
  - Null: ausencia de valor.
  - Array: lista de elementos [1, 2, 3] o [{"nombre": "Juan"}, {"nombre": "María"}].
  - Objeto: estructura anidada con más pares.

* **Por qué JSON es importante en Power Automate**
  - Es el estándar de la industria para intercambio de datos.
  - La mayoría de APIs (aplicaciones externas) usan JSON.
  - Los conectores de Power Automate devuelven JSON.
  - Excel, SharePoint, Outlook, etc. devuelven datos en JSON.
  - Necesitas poder leer, entender y manipular JSON.

* **Ejemplos de JSON en Power Automate**

  **JSON de una persona:**
  ```
  {
    "nombre": "Elena",
    "teléfono": "555-1234",
    "email": "elena@example.com"
  }
  ```

  **JSON de múltiples personas (array):**
  ```
  [
    {"nombre": "Elena", "teléfono": "555-1234", "email": "elena@example.com"},
    {"nombre": "Carlos", "teléfono": "555-5678", "email": "carlos@example.com"}
  ]
  ```

* **Comparación: JSON vs otros formatos**
  - XML: más verboso, más etiquetas.
  - CSV: menos estructurado, difícil para datos complejos.
  - JSON: equilibrio entre legibilidad y compacidad.
  - Por eso JSON se usa en la mayoría de APIs modernas.

* **JSON en conectores**
  - Cuando obtienes información de una acción, suele ser JSON.
  - Ejemplo: "Get item" en SharePoint devuelve JSON.
  - Ejemplo: respuesta de una API HTTP es JSON.
  - Necesitas poder extraer propiedades específicas del JSON.

* **Por qué dominar JSON**
  - Es crítico para automatizar correctamente.
  - Sin entender JSON, no puedes extraer datos de respuestas.
  - Muchos errores en flujos vienen de JSON mal tratado.
  - Es la base de la comunicación entre sistemas.

* **Visualización de JSON**
  - A veces JSON viene en una sola línea (comprimido).
  - Puede parecer confuso y difícil de leer.
  - Las herramientas online pueden "formatear" JSON para hacerlo legible.
  - Con formato legible, es fácil entender la estructura.

## Funciones, palabras clave o elementos importante

* **JSON**
  - Formato de intercambio de datos basado en pares nombre-valor.

* **Object (Objeto)**
  - Estructura JSON delimitada por llaves {}.

* **Array (Arreglo)**
  - Colección de elementos entre corchetes [].

* **Key (Clave)**
  - Nombre de una propiedad en JSON.

* **Value (Valor)**
  - Dato asociado a una clave.

* **Propiedad**
  - Un par nombre-valor en JSON.

* **String**
  - Texto entre comillas en JSON.

* **Number**
  - Valor numérico en JSON.

* **Booleano**
  - true o false en JSON.

* **Null**
  - Ausencia de valor en JSON.

* **API**
  - Interfaz que comunica aplicaciones, típicamente con JSON.

* **Conector**
  - Herramienta en Power Automate para conectar con aplicaciones externas (JSON).

## Resumen final en pocas palabras

JSON es un formato estándar para intercambio de datos usando pares nombre-valor dentro de llaves {}. Es independiente del lenguaje y fundamental en Power Automate porque prácticamente todos los conectores y APIs lo utilizan. Dominar JSON es crítico para extraer y manipular datos en automatizaciones.
