# 8. Crear identidades - Aplicaciones de usuario

## ¿Qué se aprende en esta lección?

Aprenderás cómo crear identidades (aplicaciones de usuario) en Microsoft Entra ID para permitir que Azure DevOps se autentique en Power Platform.

## Puntos clave explicados

* **Por qué crear identidades**
  - Azure DevOps y Power Platform deben comunicarse.
  - Necesitan confiar mutuamente.
  - Solución: crear identidad de usuario.
  - Tercero autorizado para acceder.

* **Qué son identidades o aplicaciones de usuario**
  - Usuarios especiales no humanos.
  - Para comunicación entre sistemas.
  - Creadas en Microsoft Entra ID.
  - También llamadas "Service Principals".

* **Microsoft Entra ID**
  - Sistema gestión identidades Microsoft.
  - Maneja autenticación.
  - Gestiona permisos.
  - Acceso desde Azure Portal.

* **Pasos para acceder**

  **Paso 1: Ir a Power Platform Admin Center**
  - Desde Power Automate.
  - O directamente Power Platform.
  - Buscar Admin Center.

  **Paso 2: Acceder a Microsoft Entra ID**
  - Admin Center lleva a Entra ID.
  - O directamente Azure Portal.
  - Gestión centralizada identidades.

* **Sección aplicaciones**
  - En Entra ID: Aplicaciones.
  - Subsección: "App registrations".
  - Aquí crearás identidad.

* **Pasos crear nueva identidad**

  **Paso 1: New Registration**
  - Click "New Registration".
  - O "Registrar aplicación".

  **Paso 2: Tipo de aplicación**
  - Single Tenant: solo tu tenant.
  - Multi-Tenant: múltiples tenants.
  - Elegir Single Tenant (típico).

  **Paso 3: Nombre de aplicación**
  - Nombre reconocible.
  - Ejemplo: "Azure DevOps Pipelines".
  - Para identificarla fácilmente.

  **Paso 4: Registrar**
  - Click "Registrar".
  - Aplicación creada.

* **Crear secreto (crucial)**

  **Qué es secreto:**
  - Contraseña para la aplicación.
  - Necesario para autenticación.
  - GUARDAR EN LUGAR SEGURO.

  **Pasos:**
  1. En aplicación creada.
  2. Ir a "Certificates & secrets".
  3. Click "New client secret".
  4. Descripción (para referencia).
  5. Expiración (máximo 2 años recomendado).
  6. Click "Add".

  **IMPORTANTE: Copiar secreto inmediatamente**
  - Solo se muestra una vez.
  - Si salís y volvéis: NO SE VE.
  - Guardarlo en lugar muy seguro.
  - Puede ser bloc de notas temporal.

* **Advertencia sobre caducidad del secreto**

  **Problema:**
  - Los secretos expiran.
  - Típicamente 6 meses a 2 años.
  - No hay opción de "nunca expira".
  - Microsoft requiere expiración por seguridad.

  **Impacto:**
  - Pasada fecha: pipeline falla.
  - Comunicación Azure DevOps-Power Platform interrumpida.
  - Necesita nuevo secreto.

  **Solución:**
  - Registrar fecha expiración.
  - Recordatorio antes de vencer.
  - Crear nuevo secreto a tiempo.
  - Actualizar en Azure DevOps.

* **Añadir permisos API**

  **Paso 1: API permissions**
  - En aplicación creada.
  - Sección "API permissions".

  **Paso 2: Add Permission**
  - Click "Add a permission".

  **Paso 3: Seleccionar API**
  - Buscar "Dynamics CRM".
  - Seleccionar.

  **Paso 4: Tipo de permiso**
  - "Impersonation" o "user_impersonation".
  - Para acceder Power Platform.

  **Paso 5: Confirmar**
  - Add Permission.

* **Datos necesarios para después**

  **Application ID (Client ID):**
  - ID único de aplicación.
  - Necesario para pipelines.
  - Copiar y guardar.

  **Tenant ID:**
  - ID del tenant Microsoft.
  - Identificador único organización.
  - Guardar también.

  **Secret (Client Secret):**
  - Contraseña generada.
  - YA COPIADO (espero).
  - MUY IMPORTANTE GUARDARLO.

* **Resumen datos necesarios**
  1. Application ID / Client ID.
  2. Tenant ID.
  3. Client Secret (secreto).
  4. Estos tres para Azure DevOps después.

## Funciones, palabras clave o elementos importantes

* **Identidad**
  - Aplicación usuario no humana.

* **Service Principal**
  - Otro nombre para identidad.

* **Microsoft Entra ID**
  - Sistema gestión identidades.

* **Secreto (Secret)**
  - Contraseña para aplicación.

* **Aplicación**
  - Entidad que se autentica.

* **Tenant**
  - Organización Microsoft.

* **Registro de aplicación**
  - Proceso crear aplicación.

* **Permiso API**
  - Autorización a API.

* **Impersonación**
  - Actuar como usuario.

* **Single Tenant**
  - Acceso solo en tu organización.

## Resumen final en pocas palabras

Crear identidad: Entra ID → New Registration → Nombre → Single Tenant. Luego: crear secreto (guardar INMEDIATAMENTE), añadir permisos API (Dynamics CRM). Anotar: Application ID, Tenant ID, Secret. Estos tres para Azure DevOps después.
