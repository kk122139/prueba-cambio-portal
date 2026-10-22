# 26. Trabajar con SharePoint y Excel On-Line

## ¿Qué se aprende en esta lección?

Aprenderás cómo crear flujos que reaccionan a cambios en SharePoint, cómo procesar archivos, y cómo trabajar con Excel Online dentro de Power Automate.

## Puntos clave explicados

* **Importancia de SharePoint en automatización**
  - SharePoint es una plataforma común en entornos empresariales.
  - Muchas automatizaciones comienzan con cambios en SharePoint.
  - Es repositorio central de archivos y datos.
  - Necesitas poder reaccionar a esos cambios automáticamente.

* **Trigger: cuando se crea un archivo**
  - Acción desencadenadora: "When a file is created" en SharePoint.
  - Se ejecuta cuando alguien crea un nuevo archivo en una carpeta específica.
  - Configurable: especificar qué site (sitio) y qué carpeta monitorear.

  **Configuración del trigger:**
  - Site (Sitio): ¿cuál sitio de SharePoint monitorear?
  - Folder (Carpeta): ¿cuál carpeta dentro del sitio?
  - Ejemplo: Site = "Proyectos", Folder = "Documentos entrada".
  - El trigger se ejecuta cada vez que se crea archivo en esa carpeta.

* **Otros triggers de SharePoint**
  - Cuando un archivo es creado (usado en este ejemplo).
  - Cuando un archivo es modificado.
  - Cuando un archivo es eliminado.
  - Cuando un elemento de lista es creado.
  - Cuando un elemento de lista es modificado.
  - Variantes con "Properties only" (solo metadatos, sin contenido).

* **Propiedades dinámicas del archivo**
  - Después de crearse un archivo, el trigger proporciona datos dinámicos.
  - Path (ruta): ubicación completa del archivo.
  - Name (nombre): nombre del archivo.
  - Modified date (fecha modificación): cuándo se cambió.
  - Created date (fecha creación): cuándo se creó.
  - ID: identificador único del archivo.

* **Acceso a propiedades desde el trigger**
  - Path: típicamente combinación de carpeta + nombre.
  - Name: útil para referencias en acciones posteriores.
  - Estos datos se usan como contenido dinámico en acciones siguientes.

* **Ejemplo práctico con Compose**
  - Compose para guardar el Path del archivo.
  - Referenciar Path desde el trigger.
  - Usar ese dato en acciones posteriores (copiar, procesar, etc.).

* **Trabajar con Excel Online**
  - Acción "Get table" o "Get rows" para acceder a datos en Excel.
  - Puedes leer datos de tablas en Excel Online.
  - Procesar esos datos con lógica en el flujo.
  - Muy útil para procesos que comienzan en Excel.

* **Conectores necesarios**
  - SharePoint connector para acceder a SharePoint.
  - Excel Online (Business) connector para acceder a Excel.
  - Ambos requieren conexiones (autenticación).
  - Importantes en contextos empresariales.

* **Flujo típico: procesar archivo creado**
  1. Trigger: archivo creado en SharePoint.
  2. Acción: obtener contenido del archivo.
  3. Acción: procesar datos (si es Excel, leer tabla).
  4. Acción: enviar notificación o guardar en otro lugar.
  5. Resultado: automatización completa del proceso.

* **Integración entre SharePoint, Excel y otros sistemas**
  - Un archivo se crea en SharePoint.
  - Se procesa con lógica del flujo.
  - Se envían datos a Excel, email, base de datos, etc.
  - Todos los pasos automatizados sin intervención manual.

* **Cambio en el enfoque del instructor**
  - Anteriormente construía flujos desde cero paso a paso.
  - Ahora usa flujos pre-construidos como referencia.
  - Razón: enfoque en características vs construcción repetitiva.
  - Permite profundizar en cómo se usan las acciones.

## Funciones, palabras clave o elementos importantes

* **Trigger SharePoint**
  - Desencadenador cuando ocurre evento en SharePoint.

* **Site (Sitio)**
  - Colección de SharePoint que contiene documentos.

* **Folder (Carpeta)**
  - Contenedor dentro del sitio para organizar archivos.

* **Path (Ruta)**
  - Ubicación completa del archivo en SharePoint.

* **File metadata (Metadatos)**
  - Información sobre el archivo (nombre, tamaño, fecha, etc.).

* **File content (Contenido)**
  - Datos internos del archivo.

* **Excel Online (Business)**
  - Conector para trabajar con archivos Excel en la nube.

* **Tabla (Table)**
  - Estructura de datos en Excel con columnas y filas.

* **Get table**
  - Acción para obtener una tabla completa de Excel.

* **Get rows**
  - Acción para obtener filas de una tabla en Excel.

* **Propiedades dinámicas**
  - Datos disponibles del archivo que se pueden usar después.

* **Integración**
  - Conectar múltiples sistemas en un flujo único.

* **Conexión**
  - Autenticación necesaria para acceder a SharePoint/Excel.

## Resumen final en pocas palabras

El trigger "When a file is created" reacciona a nuevos archivos en SharePoint. Puedes acceder a propiedades como Path y Name como contenido dinámico. Combina con Excel Online para procesar datos. Permite automatización completa: archivo creado → procesado → distribuido a otros sistemas.
