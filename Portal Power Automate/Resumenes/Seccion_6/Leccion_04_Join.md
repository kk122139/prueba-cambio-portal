# 4. Funciones para manipular array - Join

## ¿Qué se aprende en esta lección?

Aprenderás a usar la función Join para convertir un array en un texto, uniendo elementos con un separador específico. Es la operación inversa a Split.

## Puntos clave explicados

* **Qué es Join**
  - Función que une elementos de un array.
  - Los junta en una sola cadena de texto.
  - Especificas el separador entre elementos.
  - Operación inversa a Split.

* **Para qué sirve Join**
  - Convertir array a texto.
  - Crear lista formateada de elementos.
  - Generar strings para enviar.
  - Crear salida legible de datos.

* **Relación con Split**
  - Split: texto → array.
  - Join: array → texto.
  - Son operaciones complementarias.
  - Puedes ir y volver sin problemas.

* **Sintaxis de Join**
  - join(array, separador).
  - Primer parámetro: el array a unir.
  - Segundo parámetro: separador (entre comillas).
  - Retorna: texto con elementos unidos.

* **Ejemplo simple**
  - Array: ["Juan", "Ana", "María", "Luis", "Dani"].
  - Separador: coma (,).
  - Resultado: "Juan,Ana,María,Luis,Dani".
  - Los elementos se unen con comas.

* **Ejemplos con distintos separadores**
  - Coma: join(array, ",") → "Juan,Ana,María".
  - Espacio: join(array, " ") → "Juan Ana María".
  - Guión: join(array, "-") → "Juan-Ana-María".
  - Punto y coma: join(array, ";") → "Juan;Ana;María".
  - Sin separador: join(array, "") → "JuanAnaMaría".

* **Casos de uso reales**

  **Crear emails:**
  - Array de direcciones: ["a@example.com", "b@example.com"].
  - join(array, ",") → "a@example.com,b@example.com".
  - Campo "To:" del email.

  **Crear listas legibles:**
  - Array: ["producto1", "producto2", "producto3"].
  - join(array, ", ") → "producto1, producto2, producto3".
  - Para mostrar a usuario.

  **Crear rutas:**
  - Array: ["datos", "usuarios", "john"].
  - join(array, "/") → "datos/usuarios/john".
  - Ruta de carpeta.

* **Diferencia con Concat**
  - Concat: une dos strings.
  - Join: une múltiples elementos de array.
  - Join es más poderoso para arrays.
  - Ambas tienen propósitos diferentes.

* **Ejemplo práctico completo**
  1. Tienes array de nombres.
  2. Split lo creó dividiendo texto.
  3. Ahora lo quieres volver a texto.
  4. Join lo une con nuevo separador.
  5. Resultado: lista formateada.

* **Comportamiento especial**
  - Array vacío: retorna string vacío.
  - Un elemento: retorna sin separador.
  - Espacios en elementos: se preservan.
  - Separador no afecta elementos internos.

* **Combinación frecuente: Split + Join**
  - Split por separador A.
  - Procesa array si necesario.
  - Join con separador B.
  - Útil para cambiar formato.

* **Ejemplo Split → Join**
  - Original: "Juan,Ana,María".
  - Split por coma.
  - Join con guión.
  - Resultado: "Juan-Ana-María".

* **Recomendaciones de uso**
  - Siempre especifica separador.
  - Considera formato final deseado.
  - Valida que array no es vacío.
  - Usa con Apply to each si necesitas procesar.

## Funciones, palabras clave o elementos importantes

* **Join**
  - Función que une array en texto.

* **Separador**
  - Carácter entre elementos en resultado.

* **Array**
  - Colección de elementos a unir.

* **Cadena de texto**
  - Resultado de unir elementos.

* **Elemento**
  - Cada item del array.

* **Delimitador**
  - Otro nombre para separador.

* **Split**
  - Función inversa a Join.

* **Conversión**
  - Cambio de array a texto.

* **Formato**
  - Cómo se presenta resultado.

* **Email**
  - Caso de uso para Join.

* **Lista legible**
  - Texto formateado para mostrar.

* **Transformación**
  - Cambio de estructura de datos.

## Resumen final en pocas palabras

Join une elementos de un array en una cadena de texto con separador. Sintaxis: join(array, separador). Inversa a Split. Útil para crear listas legibles, emails con múltiples destinatarios, o cambiar formato de separador.
