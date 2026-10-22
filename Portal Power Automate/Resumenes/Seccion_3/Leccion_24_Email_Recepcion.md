# 24. Trabajar con Email - Recepción de Correos

## ¿Qué se aprende en esta lección?

Aprenderás cómo crear flujos que reaccionen cuando llega un email, cómo procesar adjuntos y otras propiedades del email, usando el trigger de Outlook.

## Puntos clave explicados

* **Importancia de trabajar con emails**
  - Los emails son uno de los triggers más comunes en automatización.
  - Muchos procesos empresariales comienzan con un email.
  - Necesitas poder recibir, procesar y reaccionar a emails automáticamente.

* **Trigger: cuándo llega un correo electrónico**
  - Acción desencadenadora: "When a new email arrives" en Office 365 Outlook.
  - Se ejecuta cuando llega un nuevo email a tu bandeja.
  - Recomendado: usar Office 365 Outlook (para empresas).
  - Alternativa: Outlook.com (para cuentas personales).

* **Diferencia: Office 365 vs Outlook.com**
  - Office 365 Outlook: cuentas empresariales (usuario@company.com).
  - Outlook.com: cuentas personales (usuario@outlook.com).
  - Si tienes Power Automate en contexto empresarial, usa Office 365.

* **Configuración del trigger**

  **Carpeta (Folder):**
  - ¿De qué carpeta recibir emails? Típicamente "Inbox".
  - Puedes especificar una carpeta específica si lo deseas.

  **Incluir adjuntos (Include Attachments):**
  - Checkbox para indicar si procesarás adjuntos.
  - Si marques sí, el trigger incluye información de archivos adjuntos.
  - Es importante si tu automatización necesita trabajar con archivos.

  **Importancia (Importance):**
  - Puedes filtrar por nivel de importancia (alto, normal, bajo).
  - Si dejas en blanco, acepta cualquier nivel.

  **Otros triggers de Outlook disponibles**
  - Cuando un email es marcado como leído.
  - Cuando un evento de calendario es creado.
  - Cuando algo cambia en una carpeta.
  - Múltiples opciones según tus necesidades.

* **Acciones con emails recibidos**

  **Acceso a propiedades:**
  - De: dirección del remitente.
  - Asunto: tema del email.
  - Cuerpo: contenido del email.
  - Fecha recibida: cuándo llegó.
  - Importancia: nivel de urgencia.
  - Adjuntos: archivos incluidos.

  **Procesamiento de adjuntos:**
  - Un email puede tener 0, 1, o N adjuntos.
  - Necesitas iterar sobre cada uno (Apply to each).
  - Para cada adjunto puedes: guardarlo, analizarlo, procesarlo.

* **Ejemplo práctico: procesar adjuntos**
  - Trigger: cuando llega email a bandeja.
  - Acción: "Apply to each" sobre los adjuntos del email.
  - Dentro del loop: para cada adjunto, guardar en OneDrive.
  - Resultado: todos los adjuntos se guardan automáticamente.

* **Combinación con otras acciones**
  - Condición: ¿el remitente es conocido?
  - Si sí: procesar. Si no: ignorar o notificar.
  - Usar datos del email en otras acciones (nombre del remitente, etc.).
  - Automatizar el flujo completo basado en contenido del email.

* **Conexión requerida**
  - Necesitas conexión a Outlook (Office 365 o Outlook.com).
  - Se crea automáticamente al usar el trigger.
  - Usa tus credenciales de email para autenticación.

* **Frecuencia de verificación**
  - El trigger verifica periódicamente si hay nuevos emails.
  - No es "escucha en tiempo real" pero es casi inmediato.
  - Depende de la configuración y el plan (típicamente cada 1-3 minutos).

* **Casos de uso comunes**
  - Guardar adjuntos en OneDrive/SharePoint.
  - Crear tareas basadas en contenido del email.
  - Registrar información en base de datos.
  - Enviar confirmación de recepción.
  - Distribuir contenido a otros sistemas.

## Funciones, palabras clave o elementos importantes

* **Trigger**
  - Desencadenador que inicia el flujo.

* **Office 365 Outlook**
  - Conector para cuentas empresariales de email.

* **Carpeta (Folder)**
  - Ubicación de donde extraer emails (Inbox, etc.).

* **Adjunto (Attachment)**
  - Archivo incluido en un email.

* **Propiedades de email**
  - Datos del email: de, asunto, cuerpo, fecha, etc.

* **Apply to each**
  - Bucle para iterar sobre múltiples adjuntos.

* **Importancia (Importance)**
  - Nivel de urgencia del email (alto, normal, bajo).

* **Current item**
  - En un Apply to each, el adjunto actual en la iteración.

* **Conexión Outlook**
  - Autenticación hacia la cuenta de email.

* **Automatización desatendida**
  - El flujo procesa emails sin intervención manual.

* **Remitente (From)**
  - Quién envió el email.

* **Contenido dinámico**
  - Datos del email disponibles para usar en acciones posteriores.

## Resumen final en pocas palabras

El trigger "When a new email arrives" inicia flujos cuando llega un correo a Outlook. Puedes procesar adjuntos con Apply to each, acceder a propiedades (de, asunto, cuerpo), y realizar acciones como guardar archivos o crear registros. Ideal para automatizar procesos que comienzan con emails.
