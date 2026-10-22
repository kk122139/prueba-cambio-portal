# 10. Flujos Automáticos

## ¿Qué se aprende en esta lección?

Aprenderás cómo crear y configurar flujos automáticos, que son desencadenados por eventos externos, y cómo usar conectores para engancharse a aplicaciones como Outlook, OneDrive y SharePoint.

## Puntos clave explicados

* **¿Qué son flujos automáticos?**
  - Flujos cuyo trigger lo ejecuta un proceso externo
  - No los ejecuta manualmente el usuario
  - Se disparan por eventos que suceden en otras aplicaciones
  - Responden automáticamente sin intervención

* **Ejemplos de desencadenadores externos**
  - Cuando se crea un archivo en OneDrive
  - Cuando se crea una nueva tarea en Planner
  - Cuando se asigna una tarea en Planner
  - Cuando llega un correo electrónico
  - Y muchos otros eventos

* **Concepto fundamental**
  - Algo pasa en un proceso o aplicación externa
  - Power Automate lo detecta
  - Dispara automáticamente el flujo
  - Sin intervención del usuario

* **Creación de flujos automáticos**
  - Nuevo flujo → Selecciona "Automático"
  - O selecciona directamente el trigger que quieres
  - Ejemplo: "Cuando llega un nuevo correo electrónico"
  - El trigger define qué evento dispara el flujo

* **Conectores y autenticación**
  - Los triggers requieren conectores
  - Conector es la conexión a la aplicación externa
  - Requiere autenticación (login)
  - Ejemplo: conexión con Office 365 Outlook
  - Debes estar registrado en la aplicación

* **Ejemplo práctico: Email**
  - Trigger: "Cuando llega un nuevo correo electrónico"
  - Busca "Office 365 Outlook"
  - Selecciona "Cuando llega un nuevo correo electrónico"
  - El flujo ahora escucha entrada de emails

* **Parámetros de configuración del trigger**
  - Cada trigger tiene parámetros específicos
  - Ejemplo: ¿incluir adjuntos?
  - Ejemplo: ¿solo de ciertos remitentes?
  - Configurable según necesidad

* **Settings avanzados**
  - Algunas opciones se ocultan
  - Están disponibles en "Advanced settings"
  - Configuración más detallada
  - Veremos con más detalle en temas de email

* **Vista del código**
  - Detrás de la interfaz visual hay código
  - JSON y XML principalmente
  - Usuarios avanzados pueden ver el código
  - Ayuda a entender si hay problemas
  - No necesario para usuarios básicos

* **Adición de acciones después del trigger**
  - Un trigger automático necesita al menos una acción
  - Ejemplo: si llega email, envía respuesta automática
  - Ejemplo: si se crea archivo, guarda en base de datos
  - Las acciones definen qué hacer con el evento

* **Flujo que recibe email como ejemplo**
  - Trigger: llega nuevo correo
  - Acción: guarda información en variable
  - Acción: envía email de confirmación
  - Acción: registra en base de datos
  - Todo automático

* **Configuración de conexión**
  - Primer uso requiere autenticarse
  - Proporciona credenciales
  - Power Automate almacena conexión
  - Reutiliza conexión en futuros flujos
  - Seguro: requiere permiso para acceder

* **Diferencia con flujos manuales**
  - Manuales: usuario lo ejecuta
  - Automáticos: evento externo lo ejecuta
  - Manuales: requieren parámetros de entrada
  - Automáticos: usan datos del evento

* **Diferencia con flujos programados**
  - Programados: tiempo lo desencadena
  - Automáticos: evento externo lo desencadena
  - Ambos sin intervención manual
  - Ambos ejecutan en background

* **Casos de uso comunes**
  - Notificaciones automáticas
  - Procesamiento de documentos
  - Sincronización de datos
  - Workflow de aprobación
  - Respuestas automáticas

## Ejemplo sencillo

Creas flujo automático cuando llega email: Triggers "Office 365 Outlook → Cuando llega nuevo correo". Autenticas con tu Outlook. Añades acción "Enviar email" como respuesta automática. Ahora: cada email recibido genera automáticamente respuesta.

## Funciones, palabras clave o elementos importantes

* **Flujo automático**
  - Flujo disparado por evento externo

* **Desencadenador automático**
  - Trigger basado en evento externo

* **Conector**
  - Conexión a aplicación externa

* **Autenticación**
  - Process de login en aplicación externa

* **Trigger**
  - Evento que inicia el flujo

* **Parámetro de configuración**
  - Ajuste específico del trigger

* **Office 365 Outlook**
  - Servicio de email de Microsoft

* **Acción**
  - Tarea que realiza el flujo

* **Evento**
  - Algo que sucede en aplicación externa

* **Background**
  - Ejecución sin presencia del usuario

## Resumen final en pocas palabras

Flujos automáticos se disparan por eventos externos (email, archivo creado, etc.) sin intervención manual. Requieren conectar con la aplicación externa mediante conector y autenticación. Son perfectos para responder automáticamente a eventos de negocio. Pueden configurarse complejos con múltiples acciones en respuesta al evento.
