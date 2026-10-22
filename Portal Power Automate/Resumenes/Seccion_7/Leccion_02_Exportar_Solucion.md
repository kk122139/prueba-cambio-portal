# 2. Exportar solución

## ¿Qué se aprende en esta lección?

Aprenderás paso a paso cómo exportar una solución desde un entorno de desarrollo o test para llevarla a producción o a otro entorno.

## Puntos clave explicados

* **Por qué exportar soluciones**
  - Muestra desarrollo a otros entornos.
  - Primer paso antes de importar.
  - Genera paquete transportable.
  - Necesario para despliegue.

* **Requisito previo: organizar en soluciones**
  - Los flujos deben estar dentro de soluciones.
  - Si están fuera: añadirlos primero.
  - Las soluciones contienen todos elementos.
  - Recomendación: siempre crear en soluciones.

* **Cómo añadir flujo existente a solución**
  - Ir a soluciones.
  - Seleccionar solución destino.
  - Opción "Add existing" o "Añadir existente".
  - Elegir tipo: Cloud Flow.
  - Seleccionar flujo.
  - Aparecerá en solución.

* **Referencias a conexiones**
  - Si flujo usa Outlook, OneDrive, etc.
  - Se añaden referencias automáticamente.
  - NO son conexiones, son referencias.
  - Las conexiones existen a nivel de entorno.
  - En cada entorno necesitas crear conexión.

* **Pasos para exportar solución**

  **Paso 1: Publicar cambios**
  - Ir a soluciones.
  - Abrir solución a exportar.
  - Click "Publish all customizations".
  - Asegura cambios están publicados.

  **Paso 2: Validación de dependencias**
  - Nuevo paso: valida que no falten dependencias.
  - Verifica que referencias existen.
  - Si falta algo: avisa y permite añadir.
  - Previene errores en importación.

  **Paso 3: Seleccionar tipo de exportación**
  - Opción: exportar como manejada o no manejada.
  - Manejada: producción (recomendado).
  - No manejada: para editar después.
  - Elegir según necesidad.

  **Paso 4: Exportar**
  - Click "Export".
  - Power Platform prepara solución.
  - Genera archivo ZIP.
  - Incluye versión en nombre.

* **Qué genera el ZIP**
  - Todos los componentes.
  - Configuraciones.
  - Referencias a conexiones.
  - Metadatos de solución.
  - Todo lo necesario para importar.

* **Descarga del archivo**
  - Una vez terminado: descargable.
  - Nombre incluye versión.
  - Se guarda en descargas.
  - Listo para compartir.

* **Historial de exportaciones**
  - Se registran todas exportaciones.
  - Visible en soluciones.
  - Muestra publicador.
  - Muestra resultado (OK/Error).
  - Útil para auditoría.

* **Si exportación falla**
  - Revisar historial.
  - Ver si se completó.
  - Intentar de nuevo.
  - Verificar dependencias.

* **Recomendaciones**
  - Siempre publicar primero.
  - Revisar dependencias.
  - Exportar como manejada para prod.
  - Guardar ZIP de forma segura.

## Funciones, palabras clave o elementos importantes

* **Exportar**
  - Crear paquete de solución.

* **Solución**
  - Contenedor de componentes.

* **ZIP**
  - Archivo comprimido generado.

* **Dependencia**
  - Elemento que se requiere.

* **Referencia**
  - Puntero a conexión.

* **Conexión**
  - A nivel de entorno.

* **Manejada**
  - Modo de exportación para prod.

* **No manejada**
  - Modo para editar después.

* **Publicar**
  - Confirmar cambios.

* **Historial**
  - Registro de exportaciones.

## Resumen final en pocas palabras

Exportar: ir a soluciones, publicar cambios, validar dependencias, elegir tipo (manejada/no manejada), exportar. Genera ZIP con todo. Importante: flujos deben estar en soluciones primero.
