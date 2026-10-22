# 16. Creación de un Entorno

## ¿Qué se aprende en esta lección?

Aprenderás paso a paso cómo crear un nuevo entorno en Power Platform, qué opciones debes configurar, y qué proceso se ejecuta en el fondo.

## Puntos clave explicados

* **Ubicación para crear entorno**
  - Ve a la pestaña de "Environments" en el Portal Administrativo.
  - Busca el botón para crear nuevo entorno.

* **Paso 1: nombrar el entorno**
  - Proporciona un nombre descriptivo.
  - Ejemplo: "Udemy Desarrollo", "Desarrollo", "Testing", etc.
  - El nombre debe ser reconocible para identificarlo fácilmente.

* **Paso 2: seleccionar región**
  - Elige la región donde se instanciará el entorno.
  - Opciones típicas incluyen:
    - Europa
    - Sudamérica (América del Sur)
    - Reino Unido
    - Estados Unidos
    - Otras regiones según disponibilidad.
  - El instructor eligió Europa en el ejemplo.

* **Paso 3: seleccionar tipo de entorno**
  - Opciones disponibles:
    - Sandbox: para desarrollo y pruebas en contextos profesionales.
    - Trial: temporal para pruebas.
    - Production: para entornos productivos.
    - Developer: específico para desarrolladores.
  - El instructor eligió "Developer" porque usa cuentas de desarrollador.

* **Importante: limitación según tipo de cuenta**
  - Si usas cuenta de desarrollador, debes seleccionar "Developer".
  - El sistema no te permitirá crear el entorno si seleccionas otro tipo.
  - Aunque veas otras opciones en el dropdown, no todas son creables con tu cuenta.

* **Paso 4: descripción (opcional)**
  - Puedes añadir una descripción del propósito del entorno.
  - No es obligatorio, pero es recomendable para claridad.

* **Paso 5: añadir Dataverse (opcional)**
  - Pregunta si deseas añadir una instancia de Dataverse.
  - Dataverse es la base de datos de Power Platform.
  - Más importante para Power Apps que para Power Automate.
  - El instructor decidió no añadirlo.

* **Paso 6: seleccionar idioma**
  - Elige el idioma del entorno.
  - Ejemplo: English (inglés), Español, etc.
  - El instructor eligió inglés.

* **Paso 7: configurar moneda (si aplica)**
  - Si añadiste Dataverse, selecciona la moneda.
  - Ejemplo: EUR (Euro), USD (Dólar), etc.
  - El instructor seleccionó Euro.

* **Paso 8: datos de prueba para Dataverse**
  - Si añadiste Dataverse, pregunta si generar datos de prueba.
  - Útil para PowerApps, menos para Power Automate.
  - El instructor eligió no generar.

* **Paso 9: configurar URL del entorno**
  - El sistema asigna automáticamente una URL con nombre aleatorio.
  - Puedes cambiar esta URL si es necesario.
  - Se combina con el dominio de CRM de Microsoft.
  - A menos que tengas un dominio personalizado (fuera del scope del curso).

* **Paso 10: guardar y crear**
  - Haz clic en "Save" o "Create" para crear el entorno.
  - El entorno comienza a crearse en el fondo.

* **Procesamiento en background**
  - El entorno tardará unos minutos en estar completamente listo.
  - El estado mostrado será "Preparing" o similar.
  - El instructor pausó la grabación y continuó cuando estuvo listo.

* **Límites de entornos**
  - Máximo 3 entornos de tipo Developer + 1 entorno por defecto = 4 total.
  - Con cuenta de desarrollador, estás limitado en cantidad.
  - Las cuentas empresariales pueden tener más.

## Ejemplo sencillo

Un usuario crea un entorno llamado "Udemy Desarrollo" en Europa, tipo Developer, en inglés, con moneda EUR. El sistema lo crea en background y después de unos minutos, el entorno está disponible.

## Funciones, palabras clave o elementos importantes

* **Crear entorno**
  - Acción de generar un nuevo espacio de trabajo.

* **Nombre del entorno**
  - Identificador único y descriptivo.

* **Región geográfica**
  - Localización física donde se aloja el entorno.

* **Tipo de entorno**
  - Clasificación según propósito (Developer, Sandbox, Production, Trial).

* **Dataverse**
  - Base de datos principal de Power Platform.

* **URL del entorno**
  - Dirección web única del entorno.

* **Dominio personalizado**
  - Nombre de dominio propio para el entorno (avanzado).

* **Background / Proceso en background**
  - Ejecución de operaciones sin bloqueador de interfaz.

* **Estado: Preparing**
  - Fase inicial de creación del entorno.

* **Idioma del entorno**
  - Localización de la interfaz.

* **Moneda**
  - Unidad monetaria para transacciones en Dataverse.

* **Datos de prueba (Sample data)**
  - Información ficticia para experimentar.

## Resumen final en pocas palabras

Para crear un entorno: nombra, selecciona región (Europa, EE.UU., etc.), elige tipo (Developer, Sandbox, etc.), opcionalmente añade descripción e idioma, configura URL, y guarda. El sistema lo crea en background en unos minutos. Con cuentas developer, puedes crear máximo 3 entornos + 1 por defecto.
