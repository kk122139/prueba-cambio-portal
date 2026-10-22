# 2. Creando un flujo de aprobación por correo electrónico

## ¿Qué se aprende en esta lección?

Aprenderás cómo crear un flujo de aprobación práctico paso a paso, desde el trigger hasta el envío de solicitudes y recepción de respuestas.

## Puntos clave explicados

* **Estructura básica del ejemplo**
  - Trigger: flujo manual (se ejecuta con botón).
  - Input: número que será evaluado en la aprobación.
  - Acción: iniciar flujo de aprobación.
  - Prueba: validar que la solicitud llega correctamente.

* **Tipos de acciones de aprobación disponibles**

  **Crear una aprobación:**
  - Solo crea la solicitud, sin esperar respuesta.
  - Útil si harás otras acciones mientras esperas.

  **Iniciar y esperar una aprobación:**
  - Crea la solicitud Y espera la respuesta.
  - El flujo se queda en pausa hasta recibir respuesta.
  - Recomendado para ejemplos sencillos.

  **Esperar una aprobación:**
  - Solo espera, sin iniciar.
  - Se usa después de "Crear una aprobación".
  - Permite hacer otras cosas entre medio.

* **Tipos de aprobación disponibles**

  **Aprobar y rechazar (Everyone must approve):**
  - Todos los aprobadores deben aprobar.
  - Si hay 3 aprobadores, todos deben aprob si uno rechaza, se rechaza todo.
  - Requiere unanimidad.

  **Aprobar y rechazar (First to respond):**
  - Se envía a un grupo de aprobadores.
  - Solo necesita que UNO apruebe.
  - El primero en responder define el resultado.
  - Más flexible que unanimidad.

  **Respuestas custom:**
  - Opciones personalizadas (no solo aprobar/rechazar).
  - No cubierto en detalle en este video.

  **Aprobaciones secuenciales:**
  - Grupo de personas aprueba uno tras otro.
  - No en paralelo, sino en secuencia.
  - Veremos más adelante.

* **Configuración de una aprobación**

  **Título:**
  - Texto que aparecerá en el mensaje de aprobación.
  - Importante: los aprobadores lo ven primero.
  - Debe ser descriptivo.
  - Ejemplo: "Solicitud de aprobación".

  **Assigned to:**
  - ¿A quién va dirigida la solicitud?
  - Dirección de email del aprobador.
  - Puede ser contenido dinámico (de un trigger anterior).
  - En el ejemplo: se envía a uno mismo.

  **Details (Detalles):**
  - Texto que aparece en el cuerpo de la solicitud.
  - Soporta Markdown (negritas, subrayado, formato).
  - Puede incluir contenido dinámico (valores de variables).
  - Puede incluir enlaces a páginas con más información.

  **Enable notifications:**
  - Sí: se envían notificaciones.
  - Se reciben en Outlook, Teams, Power Apps según configuración.

  **Enable assignment:**
  - Sí: permite reasignar la solicitud a otra persona.
  - Útil si el aprobador original no está disponible.

* **Ejemplo práctico: flujo simple**
  - Trigger: botón manual.
  - Input: un número.
  - Acción: "Iniciar y esperar aprobación".
  - Título: "Solicitud de aprobación".
  - Detalles: "Hola, se está solicitando una aprobación para el valor [número dinámico]".
  - Assigned to: tu propio email.

* **Ejecución del flujo**
  - Al hacer click en el botón, el flujo inicia.
  - Se envía la solicitud de aprobación.
  - El flujo se queda esperando respuesta.
  - En Outlook, Teams o Power Apps llega la notificación.
  - Se puede aprobar o rechazar desde el email/Teams/app.

* **Respuesta en el email**
  - Título de la aprobación.
  - Quién solicita la aprobación (usuario que lanzó el flujo).
  - Cuándo se solicitó.
  - El texto de detalles con contenido dinámico.
  - Botones para aprobar o rechazar.
  - Área para comentarios.

* **Estados después de responder**
  - El email muestra el estado de aprobación (aprobado/rechazado).
  - Los botones de acción desaparecen una vez respondido.
  - El sistema detecta que ya se respondió.

* **Resultado en el flujo**
  - Después de responder, el flujo continúa.
  - Se puede ver un resumen de la respuesta.
  - Muestra: quién respondió, cuándo, comentarios, etc.
  - Propiedad "outcome" contiene el resultado (approve, reject, etc.).

## Funciones, palabras clave o elementos importantes

* **Acción de aprobación**
  - Componente que inicia proceso de aprobación.

* **Trigger manual (Button trigger)**
  - Flujo que se ejecuta al presionar un botón.

* **Input dinámico**
  - Valor que el usuario proporciona al ejecutar flujo.

* **Título de aprobación**
  - Texto descriptivo de la solicitud.

* **Assigned to**
  - Destinatario de la solicitud de aprobación.

* **Details**
  - Cuerpo/contenido de la solicitud.

* **Markdown**
  - Formato de texto que soporta aprobaciones.

* **Notificación**
  - Alerta al aprobador de nueva solicitud.

* **Outcome**
  - Propiedad que contiene la respuesta (aprobado/rechazado).

* **Enable notifications**
  - Opción para activar/desactivar notificaciones.

* **Esperando (Waiting)**
  - Estado del flujo mientras espera respuesta.

## Resumen final en pocas palabras

Para crear un flujo de aprobación: usa trigger manual, añade acción "Iniciar y esperar aprobación", configura título y detalles, especifica aprobador. Se envía solicitud por email/Teams. El flujo espera respuesta. La propiedad outcome contiene el resultado. Muy sencillo de implementar en Power Automate.
