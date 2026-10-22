# 25. Trabajar con Email - Envío de Correos

## ¿Qué se aprende en esta lección?

Aprenderás cómo enviar emails de forma automática usando Power Automate, incluyendo adjuntos obtenidos de otros sistemas como OneDrive.

## Puntos clave explicados

* **Acción: Enviar email**
  - Acción "Send an email" en Office 365 Outlook.
  - Permite enviar correos automáticamente desde un flujo.
  - Recomendado: usar Office 365 para contextos empresariales.
  - Alternativa: Outlook.com para cuentas personales.

* **Configuración básica de un email**

  **To (Para):**
  - Dirección de correo del destinatario.
  - Puede ser dato dinámico (de un trigger anterior).
  - Puede ser un input del usuario (request manual).
  - Puede ser una propiedad extraída de datos.

  **Subject (Asunto):**
  - Tema del email.
  - Típicamente combina texto fijo + contenido dinámico.
  - Ejemplo: "Reporte generado para " + nombre.

  **Body (Cuerpo):**
  - Contenido del email.
  - Puede ser texto simple o HTML formateado.
  - Combina texto fijo con datos dinámicos.
  - Ejemplo: "Adjunto el archivo " + nombre del archivo.

* **Usar contenido dinámico en el email**
  - En To, Subject, Body: puedes insertar datos dinámicos.
  - Acceder a propiedades de acciones anteriores.
  - Ejemplo: send_to_email = trigger.email_input.
  - Ejemplo: subject = "Reporte para: " + variable_nombre.

* **Adjuntos en emails**
  - Sección "Add attachment" para incluir archivos.
  - Puede tener múltiples adjuntos en un mismo email.
  - Los archivos pueden venir de OneDrive, SharePoint, etc.

* **Ejemplo práctico: adjunto de OneDrive**

  **Paso 1: Obtener archivo de OneDrive**
  - Acción "Get file metadata" (obtener metadatos del archivo).
  - Especificar ruta y archivo específico en OneDrive.
  - Resultado: información del archivo.

  **Paso 2: Obtener contenido del archivo**
  - Acción "Get file content" (obtener contenido del archivo).
  - Esto trae el contenido binario del archivo.
  - Necesario para enviar como adjunto.

  **Paso 3: Enviar email con adjunto**
  - Acción "Send an email".
  - Especificar To, Subject, Body.
  - En "Add attachment": usar el contenido obtenido en Paso 2.
  - El archivo se adjunta al email.

* **Por qué obtener metadatos si luego obtienes contenido**
  - Metadatos: nombre, tamaño, tipo, etc.
  - Contenido: datos binarios del archivo.
  - Los metadatos se usan para referencia y nombre del archivo.
  - El contenido se usa para adjuntar.
  - Ambos pueden ser útiles en el flujo.

* **Diferencia: Office 365 vs Outlook.com**
  - Office 365: para entornos empresariales.
  - Outlook.com: para cuentas personales.
  - Interfaz similar, misma funcionalidad base.
  - Usa Office 365 si tienes cuenta de empresa.

* **Casos de uso comunes**
  - Enviar reportes generados.
  - Confirmar recepción de un email.
  - Notificar errores o cambios.
  - Distribuir archivos a destinatarios.
  - Resúmenes diarios o periódicos.
  - Confirmaciones de procesos completados.

* **Variables en emails**
  - Usar variables para personalizar emails.
  - Cada ejecución puede tener contenido diferente.
  - Ejemplo: "Hola " + variable_nombre + ", tu reporte está listo".
  - Email es completamente automatizado pero personalizado.

* **Conexión requerida**
  - Necesitas conexión a Outlook.
  - Se crea automáticamente al usar la acción.
  - Usa la cuenta desde la que se envían los emails.

## Funciones, palabras clave o elementos importantes

* **Send an email**
  - Acción que envía correos automáticamente.

* **To (Destinatario)**
  - Dirección del email receptor.

* **Subject (Asunto)**
  - Tema del email.

* **Body (Cuerpo)**
  - Contenido del email.

* **Attachment (Adjunto)**
  - Archivo incluido en el email.

* **Get file metadata**
  - Acción que obtiene información del archivo.

* **Get file content**
  - Acción que obtiene el contenido binario del archivo.

* **Office 365 Outlook**
  - Conector para emails empresariales.

* **Contenido dinámico**
  - Datos de acciones anteriores insertados en el email.

* **Personalización**
  - Adaptar el email a cada ejecución del flujo.

* **OneDrive**
  - Sistema de almacenamiento donde obtener archivos.

* **HTML formateado**
  - Email con estilos, colores, tablas (no solo texto plano).

## Resumen final en pocas palabras

La acción "Send an email" permite enviar correos automáticamente. Configura To, Subject, Body con contenido dinámico. Para adjuntos: obtén archivo de OneDrive (metadata + content), luego usa el contenido en "Add attachment". Ideal para notificaciones, reportes, confirmaciones automáticas.
