# 21. Trabajar con JSON en Power Automate

## ¿Qué se aprende en esta lección?

Aprenderás cómo procesar JSON en Power Automate usando la acción Parse JSON, generando esquemas automáticos y accediendo a propiedades específicas del JSON.

## Puntos clave explicados

* **El problema: JSON como texto**
  - Cuando llega JSON desde una acción o API, suele ser texto plano.
  - Como texto, no puedes acceder fácilmente a propiedades individuales.
  - Necesitas "parsear" el JSON para convertirlo a formato usable.

* **Solución: Parse JSON**
  - Acción dentro de "Data Operations" en Power Automate.
  - Toma JSON como texto y lo convierte a formato usable.
  - Genera automáticamente un esquema con la estructura del JSON.
  - Después puedes acceder a propiedades como contenido dinámico.

* **Pasos para trabajar con JSON**

  **Paso 1: Obtener JSON como texto**
  - Crear una acción Compose con el JSON (como texto).
  - O recibir JSON de una API/conector (output de una acción).
  - Ejemplo: respuesta HTTP, resultado de SharePoint, etc.

  **Paso 2: Parse JSON**
  - Añadir acción "Parse JSON" (en Data Operations).
  - Especificar el "Content": dónde está el JSON (output del Compose anterior).
  - Especificar el esquema: estructura del JSON.

  **Paso 3: Generar esquema automático**
  - Click en "Use sample to generate schema".
  - Pegar un ejemplo del JSON que esperas recibir.
  - Click OK.
  - Power Automate genera automáticamente el esquema.

  **Paso 4: Usar propiedades en acciones posteriores**
  - Después de Parse JSON, sus propiedades aparecen como contenido dinámico.
  - Puedes referenciar "nombre", "teléfono", "email" directamente.
  - Ya no necesitas extraer manualmente del texto.

* **Ejemplo práctico: lista de personas**
  - JSON: array con dos objetos (dos personas).
  - Cada objeto tiene: nombre, teléfono, email.
  - Parse JSON lo convierte en estructura usable.
  - Luego puedes acceder a nombre (str), teléfono (str), email (str).

* **Acceso a propiedades después de Parse JSON**
  - El output de Parse JSON tiene propiedades definidas.
  - Ejemplo: Parse JSON output → nombre, teléfono, email.
  - Puedes usarlas en variables: "Asignar nombre = Parse JSON.nombre".
  - O en acciones: "Enviar email a: Parse JSON.email".

* **Manejo de arrays en JSON**
  - Si el JSON es un array (múltiples elementos).
  - Parse JSON lo reconoce como array en el esquema.
  - Puedes usar "Apply to each" para iterar cada elemento.
  - Dentro de la iteración accedes a propiedades de cada elemento.

* **Extracción de un elemento específico**
  - Si recibiste un array pero necesitas solo el primero.
  - Usa la función first() en una expresión.
  - Ejemplo: first(parse_JSON_output).
  - Resultado: solo el primer elemento del array.

* **Esquema manual (alternativa)**
  - Si no tienes un ejemplo, puedes escribir el esquema manualmente.
  - Menos recomendado, más propenso a errores.
  - Mejor: usar "Use sample to generate schema" siempre.

* **Validación del esquema**
  - Si el JSON real no coincide con el esquema, puede fallar.
  - Importante: el ejemplo que usas debe ser representativo.
  - Si algunos campos son opcionales, el esquema debe reflejarlo.

## Funciones, palabras clave o elementos importantes

* **Parse JSON**
  - Acción que convierte JSON texto a formato usable.

* **Content**
  - Campo donde especificas dónde está el JSON (output de acción previa).

* **Schema (Esquema)**
  - Definición de la estructura del JSON.

* **Use sample to generate schema**
  - Opción para generar esquema automáticamente de un ejemplo.

* **Propiedades**
  - Campos individuales del JSON que se pueden acceder después de parsear.

* **Data Operations**
  - Categoría de acciones en Power Automate para manipular datos.

* **Contenido dinámico**
  - Datos disponibles de acciones previas (aquí, propiedades del JSON parseado).

* **Array en JSON**
  - Colección de múltiples objetos en JSON.

* **first()**
  - Función para extraer el primer elemento de un array.

* **Mapeo de propiedades**
  - Correspondencia entre nombres en JSON y propiedades accesibles.

## Resumen final en pocas palabras

Para trabajar con JSON: 1) Tener JSON como texto, 2) Usar Parse JSON especificando el Content, 3) Generar esquema automáticamente con un ejemplo, 4) Acceder a propiedades como contenido dinámico en acciones posteriores. Parse JSON transforma JSON texto en estructura usable para manipulación de datos.
