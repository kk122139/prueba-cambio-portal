# 2. Reutilización con flujos secundarios

## ¿Qué se aprende en esta lección?

Aprenderás cómo usar flujos secundarios para dividir procesos complejos en piezas reutilizables, mejorando la mantenibilidad, modularidad y profesionalismo de tus automatismos.

## Puntos clave explicados

* **Qué son flujos secundarios**
  - Flujos que se llaman desde otros flujos.
  - También llamados "flujos hijos" o "child flows".
  - Permiten reutilizar lógica sin duplicación.
  - Mejoran la estructura general de la automatización.

* **Problema que resuelven**
  - Sin flujos secundarios: repites el mismo código en múltiples flujos.
  - Con flujos secundarios: escribes una vez, llamas desde donde necesites.
  - Evita mantenimiento de código duplicado.
  - Cambios centralizados: un lugar para actualizar.

* **Casos de uso comunes para flujos secundarios**
  - Enviar correo electrónico estándar.
  - Validar un conjunto de datos.
  - Registrar un log (registro de eventos).
  - Guardar datos en base de datos.
  - Cualquier tarea que se repita en varios procesos.

* **Ventaja de reutilización**
  - Definieres una tarea una sola vez.
  - La llamas desde diferentes flujos principales.
  - Sin duplicar los pasos.
  - Ejemplo: guardar log es común → crea flujo secundario.

* **Beneficio: flujos más claros y modulares**
  - Flujos principales: solo lógica general.
  - Tareas repetitivas: en flujos secundarios.
  - Más fácil de entender.
  - Más fácil de mantener.

* **Beneficio: testing independiente**
  - Los flujos secundarios se pueden probar por separado.
  - Verificas que funcionan bien en aislamiento.
  - Luego los integras en procesos más grandes.
  - Debugging mucho más sencillo.

* **Estructura de un flujo secundario**

  **Trigger requerido:**
  - Debe ser trigger manual ("Instant Cloud Flow").
  - No puede ser automático o programado.
  - Esta es la única forma de que se pueda llamar desde otro flujo.

  **Inputs:**
  - Parámetros que el flujo secundario recibe.
  - Ejemplo: nombre para saludar.
  - Se definen en el trigger manual.
  - Pueden ser múltiples inputs.

  **Acciones internas:**
  - Lo que hace el flujo secundario.
  - Procesa los inputs.
  - Realiza operaciones.
  - Genera outputs.

  **Outputs/Respuesta:**
  - Datos que devuelve el flujo secundario.
  - Se definen con acción "Respond to a Power App or Flow".
  - Pueden ser múltiples outputs.
  - El flujo principal recibe estos datos.

* **Ejemplo práctico: flujo "Crear saludo"**
  - Input: nombre (texto).
  - Acción: Compose que crea "Hola [nombre]".
  - Salida: resultado del Compose.
  - Flujo muy simple pero demuestra el concepto.

* **Cómo llamar un flujo secundario**
  - Acción: "Run a Flow" (Ejecutar un flujo).
  - Solo aparece si estás en una solución.
  - Si no funciona: añade flujo a una solución.

* **Requisito importante: estar en una solución**
  - Los flujos secundarios SOLO funcionan dentro de soluciones.
  - Si creas flujos fuera de soluciones, no puedes llamarlos.
  - Pasos: crear solución → crear flujos dentro de solución.
  - Entonces la opción "Run a Flow" estará disponible.

* **Flujo principal que llama secundario**
  - Trigger: manual (para probar).
  - Input: nombre.
  - Acción: "Run a Flow" → seleccionar flujo secundario.
  - Pasar input del flujo principal al secundario.
  - Recibir output del flujo secundario.
  - Procesar el resultado (ej: Compose para mostrar).

* **Ejemplo completo**
  1. Flujo secundario "Crear saludo": recibe nombre, devuelve saludo.
  2. Flujo principal "Demo Flujo Secundario": llama al anterior.
  3. El secundario procesa y devuelve "Hola Dani".
  4. El principal lo recibe y lo muestra.

* **Mejores prácticas**
  - Identifica tareas repetitivas en tus procesos.
  - Crea flujos secundarios para ellas.
  - Reutiliza desde múltiples flujos principales.
  - Centraliza cambios.
  - Mantén lógica de negocio clara en flujos principales.

* **Resumen de beneficios**
  - Reutilización: escribe una vez, usa muchas veces.
  - Mantenibilidad: cambios en un único lugar.
  - Modularidad: separación de responsabilidades.
  - Testabilidad: pruebas independientes.
  - Profesionalismo: estructura escalable.

## Funciones, palabras clave o elementos importantes

* **Flujo secundario (Child flow)**
  - Flujo que se llama desde otro flujo.

* **Flujo principal (Parent flow)**
  - Flujo que llama a otros flujos.

* **Reutilización**
  - Usar el mismo código en múltiples lugares.

* **Modularidad**
  - Separación de responsabilidades en módulos.

* **Run a Flow**
  - Acción para llamar a un flujo secundario.

* **Trigger manual**
  - Tipo de trigger requerido para flujos secundarios.

* **Inputs**
  - Parámetros que recibe el flujo.

* **Outputs**
  - Datos que devuelve el flujo.

* **Respond to a Power App or Flow**
  - Acción para devolver datos desde flujo secundario.

* **Solución**
  - Contenedor necesario para flujos secundarios.

* **Lógica compartida**
  - Código o procesos reutilizados en varios lugares.

* **Escalabilidad**
  - Capacidad de crecer sin complicar la estructura.

## Resumen final en pocas palabras

Los flujos secundarios permiten reutilizar lógica diviendo procesos complejos en piezas pequeñas. Requieren trigger manual, inputs y outputs definidos. Solo funcionan dentro de soluciones. Llámalo con "Run a Flow" desde el principal. Mejora mantenibilidad, modularidad, testing y profesionalismo.
