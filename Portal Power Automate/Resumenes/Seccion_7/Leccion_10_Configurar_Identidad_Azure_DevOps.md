# 10. Configurar identidad en Azure DevOps - Conexiones de servicio

## ¿Qué se aprende en esta lección?

Aprenderás cómo crear una "Service Connection" en Azure DevOps para conectarlo con Power Platform usando la identidad que creamos anteriormente.

## Puntos clave explicados

* **Qué es Service Connection**
  - Conexión entre Azure DevOps y servicio externo.
  - En nuestro caso: Power Platform.
  - Usa credenciales para autenticarse.
  - Necesaria para pipelines.

* **Por qué necesaria**
  - Pipelines necesitan acceder Power Platform.
  - No pueden sin autenticación.
  - Service Connection proporciona credenciales.
  - Seguro y centralizado.

* **Pasos crear Service Connection**

  **Paso 1: Entrar a proyecto**
  - En Azure DevOps, tu proyecto.
  - Menú izquierdo.

  **Paso 2: Configuración de proyecto**
  - Click "Project settings".
  - O similar (buscar configuración).

  **Paso 3: Service Connections**
  - Buscar sección "Service connections".
  - O "Connections" o similar.

  **Paso 4: Create Service Connection**
  - Click "Create service connection".
  - O "New service connection".

  **Paso 5: Tipo de conexión**
  - Buscar "Power Platform".
  - Seleccionar.

* **Información requerida para conexión**

  **URL del entorno:**
  - URL de tu entorno Power Platform.
  - Dónde va a desplegar pipelines.
  - Ejemplo: https://...crm.dynamics.com/

  **Protocolo:**
  - Cómo conectarse.
  - Típicamente: "Default" o similar.

  **Tenant ID:**
  - ID del tenant Microsoft.
  - Anotamos en creación identidad.

  **Application ID (Client ID):**
  - ID de aplicación creada.
  - También anotado anteriormente.

  **Client Secret:**
  - Secreto de la aplicación.
  - QUE COPIAMOS Y GUARDAMOS.

* **Obtener URL del entorno**

  **Opción 1: Power Platform Admin Center**
  - Ir a entornos.
  - Seleccionar tu entorno.
  - Copiar URL mostrada.

  **Opción 2: Desde Power Automate**
  - Crear nuevo flujo.
  - URL en barra navegador.
  - Pero confusa, mejor Admin Center.

* **Completar información**
  1. URL: copiar de Admin Center.
  2. Protocolo: dejar defecto.
  3. Tenant ID: anotado antes.
  4. Application ID: anotado antes.
  5. Client Secret: el secreto guardado.

* **Guardando conexión**
  - Proporcionar todos datos.
  - Click "Save" o "Create".
  - Azure DevOps valida conexión.
  - Si error: verificar datos.

* **Validación conexión**
  - Se intenta conectar a Power Platform.
  - Si correcta: conexión lista.
  - Si error: revisar datos proporcionados.
  - Común: secreto mal copiado.

* **Uso de Service Connection**
  - En pipelines después.
  - Referenciarás esta conexión.
  - Pipelines usarán credenciales.
  - Sin guardarlas en código.

* **Seguridad**
  - Credenciales centralizadas.
  - No en código o scripts.
  - Azure DevOps maneja seguridad.
  - Buena práctica.

## Funciones, palabras clave o elementos importantes

* **Service Connection**
  - Conexión entre Azure DevOps y servicio.

* **URL del entorno**
  - Dirección de Power Platform.

* **Tenant ID**
  - ID de organización Microsoft.

* **Application ID (Client ID)**
  - ID de aplicación usuario.

* **Client Secret**
  - Contraseña de aplicación.

* **Credenciales**
  - Usuario/contraseña para autenticarse.

* **Autenticación**
  - Verificar identidad.

* **Power Platform**
  - Donde desplegaremos.

* **Pipeline**
  - Proceso automatizado.

* **Admin Center**
  - Centro administración Power Platform.

## Resumen final en pocas palabras

Service Connection: Project settings → Service connections → Create → Power Platform. Proporcionar: URL entorno, Tenant ID, Application ID, Client Secret. Valida conexión. Lista para usar en pipelines.
