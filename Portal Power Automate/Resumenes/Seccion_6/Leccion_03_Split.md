# 3. Funciones para manipular texto - Split

## ¿Qué se aprende en esta lección?

Aprenderás a usar la función Split para dividir un texto en múltiples partes usando un separador, creando un array que puedes procesar elemento por elemento.

## Puntos clave explicados

* **Qué es Split**
  - Función que divide un texto en partes.
  - Usa un separador común (delimitador).
  - Devuelve un array con los elementos.
  - Muy útil para procesar datos estructurados.

* **Para qué sirve Split**
  - Descomponer texto en componentes.
  - Procesar datos CSV o delimitados.
  - Extraer elementos individuales.
  - Convertir texto en lista procesable.

* **Cómo funciona Split**
  - Input: texto y separador.
  - Busca el separador en el texto.
  - Divide en cada ocurrencia.
  - Output: array con los elementos.

* **Ejemplo simple**
  - Texto: "Juan,Ana,María,Luis,Dani".
  - Separador: coma (,).
  - Resultado: array ["Juan", "Ana", "María", "Luis", "Dani"].
  - Cada nombre es un elemento separado.

* **Sintaxis de Split**
  - split(texto, separador).
  - Primer parámetro: texto a dividir.
  - Segundo parámetro: carácter separador (entre comillas).
  - Retorna: array de strings.

* **Ejemplos de separadores**
  - Coma: split(texto, ",").
  - Punto y coma: split(texto, ";").
  - Espacio: split(texto, " ").
  - Guión: split(texto, "-").
  - Salto de línea: split(texto, "\n").

* **Casos de uso reales**

  **Procesamiento de CSV:**
  - Datos separados por comas.
  - Split divide en columnas.
  - Procesa cada valor.

  **Listas separadas:**
  - "producto1;producto2;producto3".
  - Split por punto y coma.
  - Obtiene lista de productos.

  **Direcciones:**
  - "Calle,Ciudad,Código Postal".
  - Split por coma.
  - Extrae cada componente.

* **Combinación con Apply to each**
  - Split crea array.
  - Apply to each itera sobre array.
  - Procesa cada elemento individualmente.
  - Patrón común y poderoso.

* **Ejemplo práctico**
  - Entrada: "Juan,Ana,María,Luis,Dani".
  - Split por coma.
  - Array: [Juan, Ana, María, Luis, Dani].
  - Apply to each: procesa cada nombre.

* **Comportamiento especial**
  - Si separador no existe: retorna array con texto completo.
  - Espacios se preservan: " Juan " sigue con espacios.
  - Distinción mayúscula/minúscula: depende del separador.
  - Separador se descarta: no aparece en resultado.

* **Limitaciones**
  - Solo usa un separador simple.
  - No reconoce patrones complejos.
  - No divide por expresiones regulares.
  - Para casos complejos: considerar alternativas.

* **Recomendaciones**
  - Combina con Trim para limpiar espacios.
  - Usa después de validar separador existe.
  - Considera cantidad de elementos esperados.
  - Length() para contar elementos resultado.

* **Comparación con Join**
  - Split: divide texto en array.
  - Join: une array en texto.
  - Operaciones inversas.
  - Complementarias.

## Funciones, palabras clave o elementos importantes

* **Split**
  - Función que divide texto por separador.

* **Separador**
  - Carácter usado para dividir.

* **Delimitador**
  - Otro nombre para separador.

* **Array**
  - Colección de elementos resultado.

* **CSV**
  - Formato separado por comas.

* **Elemento**
  - Cada parte después de split.

* **Índice**
  - Posición de elemento en array.

* **Descomponer**
  - Dividir en partes más pequeñas.

* **Procesamiento**
  - Trabajar con elementos resultado.

* **Apply to each**
  - Iterar sobre cada elemento.

* **Estructura de datos**
  - Organización de información.

## Resumen final en pocas palabras

Split divide un texto usando un separador, creando un array. Sintaxis: split(texto, separador). Muy útil para CSV y datos delimitados. Combina con Apply to each para procesar cada elemento. Usa Trim después para limpiar espacios.
