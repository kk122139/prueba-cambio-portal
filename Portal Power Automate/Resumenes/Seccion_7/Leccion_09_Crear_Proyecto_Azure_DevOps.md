# 9. Crear un nuevo proyecto en Azure DevOps

## ¿Qué se aprende en esta lección?

Aprenderás cómo crear un nuevo proyecto dentro de tu organización de Azure DevOps para gestionar pipelines y despliegues.

## Puntos clave explicados

* **Qué es un proyecto**
  - Contenedor de trabajo dentro organización.
  - Agrupa repositorios, pipelines, etc.
  - Puede haber múltiples proyectos.
  - Organiza trabajo por áreas.

* **Objetivo del curso**
  - NO explicar todo Azure DevOps.
  - Solo lo necesario para despliegues.
  - Crear proyecto simple.
  - Enfoque: pipelines para Power Automate.

* **Pasos crear proyecto**

  **Paso 1: En organización**
  - Entra a tu organización Azure DevOps.
  - Busca opción "New Project".
  - O similar (interfaz puede variar).

  **Paso 2: Nombre del proyecto**
  - Nombre descriptivo.
  - Ejemplo: "Power Automate" o "PA-Pipelines".
  - Identificar fácilmente.

  **Paso 3: Visibilidad**
  - Public: acceso para todos.
  - Private: solo miembros autorizados.
  - Elegir Private para seguridad.

* **Configuraciones iniciales**

  **Sistema de control versiones:**
  - Git (recomendado).
  - TFVC (tradicional).
  - Elegir Git es estándar.

  **Plantilla de proceso:**
  - Agile, Scrum, Kanban, etc.
  - Para este curso: poco importa.
  - No usaremos work items.
  - Elegir cualquiera.

* **Importancia de plantilla de proceso**
  - Define estructura trabajo.
  - Cómo se organizan tareas.
  - En nuestro caso: ignorar.
  - Nos importan pipelines, no tareas.

* **Después de crear proyecto**
  - Página proyecto se abre.
  - Múltiples secciones disponibles.
  - Repos: para código.
  - Pipelines: para automatización.
  - Releases: para despliegues.

* **Navegación proyecto**
  - Menú izquierdo con opciones.
  - Repos: control versiones.
  - Pipelines: crear/editar pipelines.
  - Releases: gestionar despliegues.
  - Test Plans: pruebas.

* **Siguiente paso**
  - Proyecto creado y listo.
  - Próxima: configurar conexiones.
  - Luego: crear pipelines.
  - Finalmente: releases.

## Funciones, palabras clave o elementos importantes

* **Proyecto**
  - Contenedor de trabajo en Azure DevOps.

* **Organización**
  - Nivel superior en Azure DevOps.

* **Visibilidad**
  - Public vs Private.

* **Git**
  - Sistema control versiones.

* **TFVC**
  - Alternativa a Git.

* **Plantilla de proceso**
  - Framework para gestión trabajo.

* **Agile/Scrum/Kanban**
  - Tipos de plantillas.

* **Work items**
  - Tareas o elementos trabajo.

* **Repos**
  - Repositorios de código.

* **Pipelines**
  - Automatización y CI/CD.

* **Releases**
  - Despliegues a entornos.

## Resumen final en pocas palabras

Crear proyecto: New Project → Nombre → Private → Git → Plantilla cualquiera. Proyecto contiene repos, pipelines, releases. Para este curso: enfoque en pipelines y releases, ignorar tareas/plantilla proceso.
