# 3. Controlar la respuesta de un flujo de aprobación

## ¿Qué se aprende en esta lección?

Aprenderás cómo procesar la respuesta de una solicitud de aprobación usando condiciones para ejecutar acciones diferentes según la decisión (aprobado/rechazado).

## Puntos clave explicados

* **El siguiente paso después de enviar aprobación**
  - Ya hemos enviado la solicitud de aprobación.
  - Ya estamos esperando la respuesta.
  - Ahora necesitamos controlar qué hacer cuando venga la respuesta.

* **Usar una condición para procesar la respuesta**
  - Añade una acción de control: Condición.
  - Evalúa la respuesta de la aprobación.
  - Ejecuta caminos diferentes según el resultado.

* **Configuración de la condición**

  **Valor a evaluar:**
  - Tomar el valor dinámico de la acción "Start and wait for approval".
  - Específicamente, la propiedad "outcome".
  - Outcome contiene la respuesta: "approve", "reject", etc.

  **Comparación:**
  - Usar operador: "is equal to".
  - Comparar contra: "approve" (texto).

  **Ramas:**
  - True: se ejecuta si outcome = "approve".
  - False: se ejecuta si outcome = "reject" o cualquier otro valor.

* **Ejemplo práctico: Compose simple**
  - En rama true: añadir Compose con "true".
  - En rama false: añadir Compose con "false".
  - Permite ver visualmente qué rama se ejecuta.

* **Acciones reales en cada rama**
  - En rama true (aprobado):
    - Enviar email confirmando aprobación.
    - Actualizar registro en base de datos.
    - Crear evento en calendario.
    - Lo que sea necesario según tu proceso.

  - En rama false (rechazado):
    - Enviar email con motivo del rechazo.
    - Escribir en SharePoint un registro del rechazo.
    - Notificar al solicitante.
    - Lo que sea necesario según tu proceso.

* **Prueba del flujo con diferentes escenarios**
  - Lanzar flujo con un valor (ej: 100).
  - Esperar a que llegue la solicitud.
  - Responder "No" en la aprobación.
  - Ver que el flujo toma la rama false.
  - Verificar que se ejecutan las acciones correctas.

* **Importancia de procesar la respuesta**
  - Sin procesar respuesta, no sabes si fue aprobado o rechazado.
  - La condición permite automatización completa.
  - Cada rama puede tener lógica diferente.

* **Extensibilidad**
  - La estructura es flexible.
  - Puedes poner cualquier acción dentro de cada rama.
  - Desde enviar emails hasta modificar datos en sistemas externos.
  - Power Automate permite todo esto.

* **Propiedades disponibles de la aprobación**
  - Outcome: aprobado/rechazado/comentarios.
  - Responder: quién respondió.
  - Fecha/hora: cuándo se respondió.
  - Comentarios: texto que el aprobador incluyó.
  - Todo esto disponible como contenido dinámico.

## Funciones, palabras clave o elementos importantes

* **Outcome**
  - Propiedad que contiene la respuesta (approve, reject).

* **Condición**
  - Control que bifurca según resultado de evaluación.

* **Rama true**
  - Camino cuando la condición se cumple.

* **Rama false**
  - Camino cuando la condición NO se cumple.

* **Start and wait for approval**
  - Acción que envía solicitud y espera respuesta.

* **Contenido dinámico**
  - Datos disponibles de acciones previas (outcome, etc.).

* **Automatización de respuesta**
  - Acciones automáticas según decisión.

* **Lógica condicional**
  - Flujo que cambia según condiciones.

* **Acciones posteriores**
  - Qué pasa después de procesar respuesta.

* **Email de notificación**
  - Comunicación al solicitante del resultado.

* **Registro de decisión**
  - Guardar datos sobre aprobación/rechazo.

## Resumen final en pocas palabras

Después de enviar solicitud de aprobación, usa una condición para evaluar el outcome. Si outcome = "approve", rama true (ejecutar acciones de aprobación). Si no, rama false (ejecutar acciones de rechazo). Permite automatizar el flujo completo según la decisión tomada.
