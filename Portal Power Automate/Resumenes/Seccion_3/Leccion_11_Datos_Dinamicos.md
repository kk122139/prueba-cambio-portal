# 11. Datos Dinámicos

## ¿Qué se aprende en esta lección?

Entenderás cómo los valores se generan y circulan a través de un flujo en Power Automate. Los datos dinámicos son valores capturados durante la ejecución que puedes reutilizar en pasos posteriores del mismo flujo.

## Puntos clave explicados

* **Qué son los datos dinámicos**
  - Valores generados o capturados durante la ejecución del flujo.
  - Se generan a partir de acciones dentro del flujo.
  - Reflejan información específica del contexto en ese momento.

* **De dónde vienen los datos dinámicos**
  - Provienen de las acciones que se ejecutan dentro del flujo.
  - Cada acción produce una salida (output) con datos específicos.
  - Esos outputs pueden usarse en acciones posteriores.

* **Ejemplo de datos dinámicos**
  - Si un flujo obtiene información de una lista SharePoint, los datos dinámicos incluyen detalles como el título del elemento, fecha de creación, o autor.
  - Si tienes una variable con el valor "Barcelona", ese es un dato dinámico que puedes usar después.
  - Un dato dinámico puede ser un nombre de usuario, la fecha actual, o un resultado calculado.

* **Asignación de valores dinámicos**
  - En Power Automate se pueden asignar de dos formas: con datos dinámicos directos o con expresiones.
  - Cuando configuras un campo en una acción, puedes seleccionar un valor dinámico disponible de acciones previas.
  - El valor se actualiza en cada ejecución del flujo.

* **Diferencia entre datos fijos y dinámicos**
  - Dato fijo: siempre tiene el mismo valor (ej: escribes "Barcelona" a mano).
  - Dato dinámico: cambia según la ejecución (ej: el nombre del usuario que activó el flujo).

* **Reutilización en todo el flujo**
  - Una vez tienes un dato dinámico disponible, puedes usarlo en cualquier acción posterior.
  - Eso permite automatizar procesos con precisión y flexibilidad.
  - El flujo responde a información en tiempo real, no se limita a valores fijos.

* **Ejemplo práctico con variables**
  - Defines una variable llamada "ciudades".
  - Le asignas valores: "Barcelona", "Madrid".
  - Luego en una acción Compose usas esa variable como entrada.
  - El Compose mostrará los valores que asignaste a la variable.

## Funciones, palabras clave o elementos importantes

* **Datos dinámicos**
  - Valores que cambian según la ejecución y circulan dentro del flujo.

* **Output / Salida de acción**
  - Resultado que produce una acción al ejecutarse.

* **Trigger**
  - Desencadenador inicial que genera el primer conjunto de datos dinámicos.

* **Contenido dinámico**
  - Información disponible para usar en acciones posteriores.

* **Reutilización de valores**
  - Capacidad de usar un output en múltiples acciones.

* **Variables**
  - Contenedores que almacenan datos dinámicos para uso posterior.

* **Compose**
  - Acción que permite visualizar o transformar datos dinámicos.

## Resumen final en pocas palabras

Los datos dinámicos son valores generados durante la ejecución del flujo que se pueden reutilizar en pasos posteriores. Vienen de acciones previas y reflejan la información real del contexto. Esto permite que los flujos sean flexibles y respondan a cada situación específica, no a valores fijos predefinidos.
