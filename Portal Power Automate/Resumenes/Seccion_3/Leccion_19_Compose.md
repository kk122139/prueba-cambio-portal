# 19. Compose

## ¿Qué se aprende en esta lección?

Compose es una acción para almacenar y transformar datos temporales. A diferencia de las variables, Compose permite manipular datos sin crear variables persistentes, produciendo outputs reutilizables.

## Puntos clave explicados

* **Qué es Compose**
  - Una acción que toma un valor (o expresión) y lo "compone" en su entrada.
  - El output puede usarse en acciones posteriores como contenido dinámico.
  - Útil para transformaciones de datos sin crear variables.
  - Similar a una variable temporal de un solo uso.

* **Diferencia entre Compose y Variable**
  - Variable: almacena un valor que persiste durante todo el flujo.
  - Compose: almacena un valor transformado solo para uso posterior.
  - Variable: requiere inicialización y ocupan espacio.
  - Compose: se crea al momento, sin inicialización previa.
  - Variable: se modifica (incrementa, asigna, etc.).
  - Compose: solo se usa una vez, no se modifica.

* **Para qué sirve Compose**
  - Concatenar textos: unir nombre + apellido sin crear variable.
  - Formatear fechas: transformar formato sin variable intermedia.
  - Transformaciones complejas: antes de usar en otra acción.
  - Evitar contaminar el espacio de variables con datos temporales.

* **Ejemplo práctico 1: concatenación**
  - Variable nombre = "Juan".
  - Variable apellido = "García".
  - En Compose: concat(nombre, " ", apellido).
  - Output: "Juan García".
  - Luego usas este output en otras acciones (email, mensaje, etc.).

* **Ejemplo práctico 2: formateo de fecha**
  - Quieres la fecha de hoy en formato específico: "01/06/2024".
  - En Compose usas: formatDateTime(utcNow(), 'dd/MM/yyyy').
  - Output: fecha formateada exactamente como deseas.
  - Usas ese output en mensajes, documentos, etc.

* **Uso en acciones posteriores**
  - El output de un Compose aparece como dato dinámico disponible.
  - Nombre: generalmente "Outputs" o el nombre del Compose si lo renombraste.
  - Puedes referenciarlo en acciones que vienen después.
  - No puedes referenciarlo en acciones que vienen antes (regla de flujo).

* **Importancia de nombrar Compose**
  - Es recomendable poner nombres descriptivos.
  - En lugar de "Compose" (nombre por defecto), usa algo como "Nombre Completo".
  - Esto hace que el output sea identificable fácilmente.
  - "Nombre Completo" es más claro que "Compose.outputs".

* **Múltiples Compose en un flujo**
  - Puedes tener tantos Compose como necesites.
  - Cada uno produce un output diferente.
  - Es limpio y no contamina el espacio de variables.

* **Funciones dentro de Compose**
  - Puedes usar expresiones complejas.
  - Combinar múltiples funciones: concat(upper(nombre), " ", lower(apellido)).
  - Hacer cálculos: mul(precio, cantidad).
  - Transformaciones de cualquier tipo.

* **Diferencia: cuándo usar variable vs Compose**
  - Variable: cuando necesitas el valor durante todo el flujo.
  - Compose: cuando necesitas transformar y usarlo una o pocas veces.
  - Variable: más apropiada para contadores, flags, datos que cambian.
  - Compose: más apropiada para transformaciones puntuales.

## Funciones, palabras clave o elementos importantes

* **Compose**
  - Acción que transforma datos en un output.

* **Output**
  - Resultado/salida de una acción Compose.

* **Contenido dinámico**
  - Datos disponibles de acciones previas.

* **Transformación**
  - Cambio de formato, tipo o contenido de un valor.

* **Concatenación**
  - Unir múltiples textos en uno.

* **Expresión**
  - Fórmula que realiza transformación.

* **Reutilización**
  - Usar el output de Compose en acciones posteriores.

* **Almacenamiento temporal**
  - Mantener un valor solo mientras se necesita.

* **Nombres descriptivos**
  - Etiquetas claras para outputs de Compose.

## Resumen final en pocas palabras

Compose transforma datos en outputs reutilizables sin crear variables persistentes. Útil para concatenaciones, formateos de fechas y transformaciones puntuales. El output puede usarse en acciones posteriores. Es limpio para transformaciones temporales, evitando llenar el espacio de variables.
