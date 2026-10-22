# 22. Flujos de Trabajo

## ¿Qué se aprende en esta lección?

Entenderás qué son los flujos de trabajo en Power Automate, la diferencia entre flujos de nube y flujos de escritorio, y los componentes básicos que forman un flujo.

## Puntos clave explicados

* **¿Qué es un flujo de trabajo?**
  - Serie automatizada de pasos o acciones.
  - Se ejecutan en respuesta a un desencadenante específico.
  - Permiten automatizar procesos repetitivos.
  - Reducen errores humanos.
  - Mejoran la eficiencia.

* **Objetivo central del curso**
  - Desarrollar automatismos que faciliten el día a día.
  - Los flujos de trabajo son el centro de Power Automate.

* **Flujos de nube (Cloud Flows)**
  - Se ejecutan en la nube de Microsoft.
  - No requieren interacción directa con dispositivo local.
  - Se ejecutan automáticamente en respuesta a eventos.
  - Altamente escalables.
  - Se benefician de procesamiento en la nube.
  - Ideales para procesos que NO necesitan acceder al dispositivo local.

* **Flujos de escritorio (Desktop Flows)**
  - Se ejecutan en el entorno local del dispositivo.
  - Interactúan directamente con la máquina.
  - Útiles para acceder a recursos locales.
  - Interactúan con aplicaciones instaladas en el dispositivo.
  - Ideales para procesos que requieren aplicaciones de escritorio.
  - Dependen de recursos locales.

* **Diferencia clave**
  - Nube: procesos digitales entre servicios online.
  - Escritorio: procesos que tocan aplicaciones o archivos locales.

* **Importancia de la base teórica**
  - Necesario comprender conceptos antes de crear flujos.
  - El instructor pide paciencia antes de pasar a lo práctico.
  - Final de la primera parte teórica.

* **Taxonomía de un flujo (estructura)**
  - Los componentes que forman un flujo.
  - Cómo están organizados los flujos.

* **Desencadenador (Trigger)**
  - Primera acción de un flujo de nube siempre.
  - Es el evento que inicia el flujo.
  - Ejemplos:
    - Recibir un correo electrónico.
    - Agregar un elemento en OneDrive.
    - Agregar un elemento en SharePoint.
  - Se verán más en detalle adelante.

* **Acciones (Actions)**
  - Pasos o tareas específicas que realiza el flujo.
  - Ejemplos:
    - Enviar un correo electrónico.
    - Crear un elemento en SharePoint.
  - Múltiples acciones forman un flujo.

* **Condiciones (Conditions)**
  - Permiten al flujo tomar decisiones.
  - Permite seguir diferentes caminos.
  - Se basan en condiciones verdaderas/falsas.
  - Ejemplo: si el email es positivo/negativo, actúa diferente.

* **Bucles (Loops)**
  - Permiten repetir tareas para lista de elementos.
  - Útiles para procesar múltiples elementos.
  - Ejemplo: ejecutar una acción para cada archivo en OneDrive.

* **Variables y datos**
  - Almacenar información temporalmente.
  - Trabajar con información dentro del flujo.
  - Veremos en próximas lecciones.

* **Manejo de errores (Error Handling)**
  - Gestionar errores que ocurran durante ejecución.
  - Muy importante en automatismos.
  - Opciones:
    - Reintentar una acción.
    - Enviar notificación de error.

* **Conexiones a servicios externos**
  - Power Automate tiene cientos de conectores.
  - Permiten conectarse con servicios y aplicaciones.
  - Ejemplos: SharePoint, Outlook, Dropbox.
  - Facilita integración con múltiples servicios.

* **Componentes completos de un automatismo**
  - Eventos iniciales (desencadenadores).
  - Acciones que ejecutar.
  - Decisiones basadas en condiciones.
  - Repeticiones para listas de datos.
  - Almacenamiento temporal (variables).
  - Manejo de errores.
  - Conexiones con servicios externos.

* **Taxonomía básica**
  - Facilita diseño intuitivo.
  - Permite crear flujos sin programación.
  - Interfaz visual: arrastra y suelta componentes.

## Ejemplo sencillo

Un flujo que: (1) se desencadena cuando llega un email, (2) verifica si es positivo/negativo (condición), (3) si es positivo envía un agradecimiento, (4) si es negativo crea un ticket de soporte (acciones), (5) registra todo en una variable de contador.

## Funciones, palabras clave o elementos importantes

* **Flujo de trabajo**
  - Serie automatizada de pasos.

* **Desencadenador (Trigger)**
  - Evento que inicia un flujo.

* **Acción (Action)**
  - Tarea específica dentro del flujo.

* **Condición (Condition)**
  - Decisión basada en criterios.

* **Bucle (Loop)**
  - Repetición de acciones.

* **Variable**
  - Almacenamiento temporal de datos.

* **Flujos de nube**
  - Ejecutados en la nube.

* **Flujos de escritorio**
  - Ejecutados localmente.

* **Conector**
  - Conexión a servicio externo.

* **Manejo de errores**
  - Gestión de fallos.

* **Escalable**
  - Capacidad de crecer sin problemas.

* **Ejecución automática**
  - Sin intervención manual.

* **Interfaz visual**
  - Diseño sin código mediante arrastrar-soltar.

## Resumen final en pocas palabras

Un flujo es una serie de acciones disparadas por un evento. Tiene desencadenadores (qué lo inicia), acciones (qué hace), condiciones (decisiones), bucles (repeticiones), variables (datos), manejo de errores y conectores (integraciones). Flujos de nube: para servicios online. Flujos de escritorio: para aplicaciones locales.
