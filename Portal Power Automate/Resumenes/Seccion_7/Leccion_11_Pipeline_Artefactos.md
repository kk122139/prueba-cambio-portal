# 11. Crear pipeline para automatizar despliegue II - Artefactos

## ¿Qué se aprende en esta lección?

Aprenderás cómo crear artefactos en una pipeline para almacenar el paquete exportado de la solución, facilitando su transferencia a la release.

## Puntos clave explicados

* **Qué es un artefacto**
  - Producto generado por pipeline.
  - En nuestro caso: ZIP de solución.
  - Se almacena en Azure DevOps.
  - Se pasa a release.

* **Por qué artefactos**
  - Pipeline exporta solución.
  - Release necesita ese ZIP.
  - Artefacto gestiona paso.
  - Conexión entre pipeline y release.

* **Flujo sin artefactos**
  - Pipeline exporta: genera ZIP.
  - ¿A dónde va ZIP?
  - ¿Cómo accede release?
  - Desorganizado.

* **Flujo con artefactos**
  - Pipeline exporta: genera ZIP.
  - Artefacto: captura y almacena ZIP.
  - Release: accede a artefacto.
  - Organizado y limpio.

* **Pasos crear artefacto en pipeline**

  **Paso 1: En pipeline**
  - Después pasos que generan ZIP.
  - Último paso o uno de últimos.

  **Paso 2: Añadir tarea**
  - Buscar tarea para artefactos.
  - Típicamente: "Publish Artifacts".
  - O "Copy files" + "Publish".

  **Paso 3: Configurar tarea**
  - Especificar ruta del ZIP.
  - Dónde está generado.
  - Ejemplo: $(Build.ArtifactStagingDirectory).

  **Paso 4: Nombre artefacto**
  - Dar nombre reconocible.
  - Ejemplo: "PowerAutomate-Solution".
  - Para identificarlo en release.

* **Pasos detallados publicar artefacto**

  **Opción 1: Copy Files + Publish**
  - Tarea 1: Copy Files.
    - De: carpeta con ZIP.
    - A: ArtifactStagingDirectory.
  - Tarea 2: Publish Build Artifacts.
    - Publicar desde ArtifactStagingDirectory.

  **Opción 2: Direct Publish**
  - Si ya hay tarea Publish Artifacts.
  - Especificar ruta directa.
  - Menos pasos.

* **Ruta de artefactos típica**
  - $(Build.ArtifactStagingDirectory): carpeta staging.
  - Donde se copian ficheros para publicar.
  - Estándar en Azure DevOps.
  - Limpio y organizado.

* **Ejemplo completo pipeline**
  1. Trigger: cambio en repositorio.
  2. Obtener código.
  3. Exportar solución.
  4. Copy files a ArtifactStagingDirectory.
  5. Publish artifacts.
  6. ZIP disponible para release.

* **Verificación artefacto**
  - Pipeline ejecutada.
  - En resultados: ver artefacto.
  - ZIP disponible para release.
  - No esperas release a tomar ZIP.

* **Relación pipeline-release**
  - Pipeline: produce artefacto.
  - Release: consume artefacto.
  - Desacoplados pero conectados.
  - Permite flexibilidad.

* **Ventajas enfoque artefactos**
  - Separación responsabilidades.
  - Pipeline: exporta.
  - Release: despliega.
  - Ambos pueden evolucionar.

## Funciones, palabras clave o elementos importante

* **Artefacto**
  - Producto generado pipeline.

* **ZIP**
  - Archivo comprimido solución.

* **Publish Artifacts**
  - Tarea publicar artefacto.

* **ArtifactStagingDirectory**
  - Carpeta de almacenamiento temporal.

* **Release**
  - Proceso despliegue a entornos.

* **Pipeline**
  - Proceso compilación/exportación.

* **Tarea**
  - Paso dentro pipeline o release.

* **Repositorio**
  - Donde está código.

* **Trigger**
  - Evento que inicia pipeline.

## Resumen final en pocas palabras

Artefactos: publicar ZIP exportado para que release lo use. Pasos: Copy Files a ArtifactStagingDirectory → Publish Artifacts. Resultado: ZIP almacenado en Azure DevOps, accesible para release.
