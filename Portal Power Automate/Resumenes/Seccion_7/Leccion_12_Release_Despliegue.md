# 12. Crear release para automatizar despliegue

## ¿Qué se aprende en esta lección?

Aprenderás cómo crear una release en Azure DevOps para automatizar el despliegue de la solución desde el artefacto de la pipeline a los diferentes entornos.

## Puntos clave explicados

* **División de responsabilidades**

  **Pipeline (Build):**
  - Exporta solución.
  - Genera artefacto (ZIP).
  - Cumple función: crear paquete.

  **Release:**
  - Toma artefacto.
  - Despliega a entornos.
  - Cumple función: distribuir.

* **Por qué Release separada**
  - Más control despliegue.
  - Múltiples entornos.
  - Aprobaciones entre entornos.
  - Rollback si necesario.

* **Flujo típico empresarial**
  1. Pipeline: exporta solución.
  2. Artefacto: almacenado.
  3. Release: desplega a Test.
  4. Validar en Test.
  5. Aprobación para Prod.
  6. Release: desplega a Prod.
  7. Listo para usuarios.

* **Pasos crear Release**

  **Paso 1: En proyecto**
  - Menú lateral.
  - Buscar "Releases".
  - O "Release Pipelines".

  **Paso 2: New Release Pipeline**
  - Click "New".
  - O "Create release".

  **Paso 3: Seleccionar plantilla**
  - Si pregunta: "Empty job" es simple.
  - O ver plantillas disponibles.
  - Para empezar: empty job.

* **Configuración Release**

  **Paso 1: Añadir artefacto**
  - Click "Add artifact".
  - Seleccionar pipeline que crea artefacto.
  - Elegir última versión o latest.

  **Paso 2: Crear etapas (Stages)**
  - Cada etapa = un entorno.
  - Ejemplo: Test, Staging, Prod.
  - Para este curso: simple, una etapa.

  **Paso 3: Nombrar etapa**
  - Ejemplo: "Deploy to Test".
  - Reconocible.

  **Paso 4: Añadir tarea a etapa**
  - Click "Add task" en etapa.
  - Buscar tarea despliegue.
  - Buscar tareas Power Platform.
  - Puede haber extensiones.

* **Tarea despliegue Power Platform**
  - Extensión de Microsoft.
  - Puede requerir instalación.
  - Buscar en marketplace.
  - "Power Platform Pipeline" o similar.

* **Configuración tarea despliegue**
  - Service Connection: elegir creada.
  - Tipo despliegue: importar solución.
  - Path artefacto: ZIP a importar.
  - Target environment: URL entorno destino.

* **Ejemplo configuración simple**
  1. Una etapa: "Deploy Test".
  2. Una tarea: Desplegar solución.
  3. Service Connection: configurada.
  4. Artefacto: del pipeline.
  5. Entorno: URL Test.

* **Flujo ejecución Release**
  1. Usuario dispara release.
  2. O automático de pipeline.
  3. Toma artefacto.
  4. Ejecuta tarea despliegue.
  5. Importa solución en Test.
  6. Listo.

* **Contexto empresarial**
  - Múltiples etapas.
  - Test → Staging → Prod.
  - Aprobadores entre etapas.
  - Gates de validación.
  - Para este curso: simplificado.

* **Próximos pasos avanzados**
  - Añadir segunda etapa.
  - Configurar aprobadores.
  - Variables por entorno.
  - Condiciones despliegue.
  - Gates de calidad.

## Funciones, palabras clave o elementos importantes

* **Release**
  - Proceso despliegue a entornos.

* **Etapa (Stage)**
  - Un entorno destino.

* **Artefacto**
  - ZIP de solución.

* **Service Connection**
  - Credenciales para Power Platform.

* **Tarea**
  - Paso dentro release.

* **Despliegue**
  - Llevar solución a entorno.

* **Entorno destino**
  - Test, Staging, Producción.

* **Aprobador**
  - Persona autoriza despliegue.

* **Rollback**
  - Volver versión anterior.

* **Gate**
  - Validación antes avanzar.

## Resumen final en pocas palabras

Release: New Release Pipeline → Añadir artefacto (del pipeline) → Crear etapa (Test) → Añadir tarea despliegue → Configurar Service Connection. Ejecutar para desplegar solución a entorno. Empresarialmente: múltiples etapas con aprobadores.
