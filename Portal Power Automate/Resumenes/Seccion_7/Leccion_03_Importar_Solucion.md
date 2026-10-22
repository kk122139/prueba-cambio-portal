# 3. Importar solución

## ¿Qué se aprende en esta lección?

Aprenderás cómo importar una solución exportada en un nuevo entorno, configurar conexiones y completar el despliegue.

## Puntos clave explicados

* **Cuándo importar**
  - Después de exportar solución.
  - En entorno destino (test o prod).
  - Antes de usar en producción.
  - Parte crítica del despliegue.

* **Requisito: tener ZIP exportado**
  - Necesitas archivo ZIP.
  - Generado en exportación.
  - Ten disponible para importar.

* **Pasos para importar**

  **Paso 1: Ir a entorno destino**
  - Acceder a entorno destino.
  - Test o producción típicamente.
  - Ir a soluciones.

  **Paso 2: Import solución**
  - Click "Import solution".
  - Seleccionar archivo ZIP.
  - Siguiente.

  **Paso 3: Revisión e importación**
  - Power Platform revisa.
  - Detecta referencias a conexiones.
  - Crea conexiones si no existen.
  - Click siguiente/importar.

* **Manejo de conexiones**
  - Power Platform detecta referencias.
  - Si conexión existe: usa la existente.
  - Si no existe: te pide crear.
  - Ejemplo: Outlook, OneDrive.

* **Crear nuevas conexiones**
  - Si no existen en destino.
  - El sistema pide autenticarse.
  - Proporciona credenciales.
  - Crea conexión en entorno.
  - Flujo puede usarla.

* **Conexiones a nivel de entorno**
  - NO viajan entre entornos.
  - Cada entorno sus conexiones.
  - Necesario configurar en cada uno.
  - Importante tener en cuenta.

* **Flujo después de importación**
  - Disponible en entorno.
  - Con nuevas conexiones.
  - Listo para ejecutar.
  - Usando credenciales del entorno.

* **Validación de importación**
  - Ver solución aparecer.
  - Flujos están disponibles.
  - Conexiones configuradas.
  - Todo debe funcionar.

* **Errores comunes**
  - Referencia a conexión no disponible.
  - Falta dependencia.
  - Usuario sin permisos.
  - Solución incompleta.

* **Solución a errores**
  - Revisar dependencias.
  - Asegurar conexiones.
  - Verificar permisos.
  - Re-importar si necesario.

## Funciones, palabras clave o elementos importantes

* **Importar**
  - Llevar solución a nuevo entorno.

* **ZIP**
  - Archivo de solución.

* **Entorno destino**
  - Donde importar.

* **Conexión**
  - Autenticación a servicio.

* **Referencia**
  - Puntero a conexión.

* **Credenciales**
  - Usuario y contraseña.

* **Validación**
  - Verificación de integridad.

## Resumen final en pocas palabras

Importar: ir a entorno destino, soluciones, import, seleccionar ZIP. El sistema detecta referencias a conexiones y las crea si no existen. Configura conexiones con credenciales del entorno. Flujo listo para usar.
