# 4. Aprobadores de fuera de la organización

## ¿Qué se aprende en esta lección?

Aprenderás cómo permitir que usuarios de fuera de tu organización (con email externo) puedan aprobar solicitudes dentro de Power Automate.

## Puntos clave explicados

* **El problema: aprobadores externos**
  - Por defecto, Power Automate no permite aprobadores con email fuera de la organización.
  - Si intentas enviar a email@external.com, obtendrás error.
  - Necesitas una solución para permitir aprobadores externos.

* **El error cuando intentas email externo**
  - "There is an error in your flow preventing the creation of approvals".
  - Significa: Power Automate no reconoce ese email como válido.
  - Email debe pertenecer a la organización (tenant).

* **Solución: invitar como invitado**
  - El email externo debe ser invitado al tenant como usuario invitado.
  - Actuará dentro de tu organización como invitado.
  - Necesita aceptar la invitación.
  - Luego podrá aprobar desde su email externo.

* **Pasos para invitar usuario externo**

  **Paso 1: Acceso al centro de administración**
  - Ir a Power Platform Admin Center.
  - Acceder a "Admin Centers".
  - Ir al Admin Center de Microsoft Entra.
  - Aquí se gestionan usuarios de la organización.

  **Paso 2: Sección de usuarios**
  - En el Admin Center, ir a "Users" (Usuarios).
  - Seleccionar "All users" (Todos los usuarios).

  **Paso 3: Añadir nuevo usuario**
  - Click en "Add user".
  - Seleccionar "Invite guest user" (Invitar usuario invitado).

  **Paso 4: Especificar email**
  - Proporcionar el email externo a invitar.
  - Ejemplo: usuario@gmail.com, usuario@hotmail.com, etc.

  **Paso 5: Datos del usuario**
  - Display name: nombre cómo aparecerá (recomendado añadir "externo").
  - Mensaje personalizado: opcional.
  - Enviar invitación.

  **Paso 6: Usuario acepta invitación**
  - El usuario externo recibe email de invitación.
  - Lee y acepta términos de invitación.
  - Acepta permisos que Microsoft requiere.
  - Ahora está dentro del tenant como invitado.

  **Paso 7: Verificar en Admin Center**
  - Volver a la lista de usuarios.
  - El nuevo usuario aparece con tipo "Guest" (Invitado).
  - Estado de invitación: "Accepted" (Aceptada).

* **Nota importante: primer acceso a Power Automate**
  - Cuando el usuario invitado intenta acceder a Power Automate por primera vez.
  - Hay un paso de configuración que tarda algunos segundos.
  - Después de esto, puede aprobar y rechazar aprobaciones.

* **Obtener el User Principal Name (UPN)**
  - En el Admin Center, ir a propiedades del usuario.
  - Copiar el "User principal name".
  - Es un identificador generado automáticamente.
  - Formato: email_usuario@dominio_tu_organizacion.
  - Ejemplo: usuario#EXT#@tuorganizacion.onmicrosoft.com.

* **Configurar flujo de aprobación con usuario externo**
  - En lugar de usar el email externo directo.
  - Usar el User Principal Name (UPN) en el campo "Assigned to".
  - Esto permite que Power Automate reconozca al usuario.

* **Experiencia del aprobador externo**
  - Recibe email de solicitud de aprobación.
  - En email hay botones: Approve, Reject, Comments.
  - Si está integrado (Outlook), puede responder directamente.
  - Si no está integrado, se redirige a página de Power Automate.
  - En primera visita a esa página, hay configuración.
  - Después, puede aprobar/rechazar normalmente.

* **Limitaciones y consideraciones**
  - Necesita licencia de Power Automate para funcionalidad completa.
  - Sin licencia, tiene funcionalidad limitada.
  - La experiencia interactiva es mejor si está integrado con su email.
  - Si no está integrado, debe entrar en página de Power Automate.

* **Proceso completo resumido**
  1. Intentar invitar email externo → falla.
  2. Invitar email externo como guest en Admin Center.
  3. Usuario externo acepta invitación.
  4. Obtener UPN del usuario.
  5. Usar UPN en flujo de aprobación.
  6. Usuario externo ya puede aprobar.

## Funciones, palabras clave o elementos importantes

* **Usuario externo**
  - Persona con email fuera de la organización.

* **Usuario invitado (Guest user)**
  - Usuario externo invitado a actuar dentro de la organización.

* **Tenant**
  - Instancia de la organización en Microsoft.

* **Admin Center de Microsoft Entra**
  - Portal donde se gestionan usuarios y permisos.

* **User Principal Name (UPN)**
  - Identificador único interno del usuario.

* **Invitación**
  - Proceso de añadir usuario externo como invitado.

* **Aceptación de invitación**
  - Usuario externo acepta términos y entra al tenant.

* **Email externo**
  - Dirección de email fuera de la organización.

* **Integración de email**
  - Conectar email del usuario con Power Automate.

* **Aprobador externo**
  - Usuario de fuera que puede aprobar solicitudes.

* **Licencia de Power Automate**
  - Requisito para acceso completo a funcionalidades.

## Resumen final en pocas palabras

Usuarios externos no pueden ser aprobadores directamente. Solución: invitarlos como usuarios invitados en Admin Center de Microsoft Entra. Aceptan invitación. Se obtiene su User Principal Name. Se usa ese UPN en el flujo en lugar del email externo. Ahora pueden aprobar desde su email externo.
