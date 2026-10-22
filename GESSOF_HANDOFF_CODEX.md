# GESSOF — Documento de traspaso a Codex

**Fecha:** 21 de octubre de 2026  
**Proyecto:** Portal de Capacitación GESSOF  
**Sitio web:** https://portalcapacitacion.gessof.cl/  
**Estado:** Auditoría técnica inicial realizada. No se han aplicado modificaciones.

---

## 1. Contexto del proyecto

Estamos revisando y mejorando el portal de GESSOF.

El portal tiene módulos de Dashboard, Proyectos, Equipo, Tareas, Capacitación, Informes, Integraciones y Ajustes.

**La prioridad es Capacitación**, especialmente:

- Organización de cursos y videos.
- Registro del progreso individual.
- Sincronización de avances con Supabase.
- Evaluaciones y calificaciones.
- Seguimiento del progreso de los integrantes.
- Experiencia de usuario y navegación.

Una vez estabilizado este módulo, continuaremos con las demás secciones.

## 2. Tecnologías utilizadas

- HTML, CSS y JavaScript.
- Bootstrap y Font Awesome.
- Supabase Auth, base de datos y almacenamiento.
- `localStorage` para progreso y preferencias locales.
- `iframe` y `postMessage` para integrar cursos con el portal principal.

El usuario trabaja en Windows y continuará el desarrollo usando Codex desde la aplicación de escritorio.

## 3. Estructura conocida

En la raíz del proyecto se observaron directorios y archivos como:

```text
index.html
js/
css/
assets/
portales/
java-basico/
java-springboot/
apigee/
Portal Angular/
PowerApps/
Portal Power Automate/
servidor.py
servidor_preview.py
```

**Importante:** verificar las rutas reales y posibles versiones duplicadas. El portal principal referencia algunos cursos dentro de `portales/`, pero también existen carpetas independientes.

## 4. Archivos revisados

### Portal principal

- `index.html`
- `js/supabase-client.js`
- `js/supabase-config.js`

### Curso Java Básico

- `index.html`
- `assets/js/core/config.js`
- `assets/js/core/storage.js`
- `assets/js/core/progressBar.js`
- `assets/js/core/modal.js`
- `assets/js/core/userManager.js`
- `assets/js/components/sections.js`
- `assets/js/components/evaluacion.js`
- `assets/js/data/evaluacionData.js`
- `assets/js/main.js`

La auditoría se realizó leyendo código. Los problemas todavía deben comprobarse ejecutando el proyecto.

## 5. Estado de la capacitación

El portal principal contiene nueve cursos:

1. Java Básico.
2. Java Spring Boot.
3. Apigee X.
4. Portal Angular.
5. Git y GitHub.
6. Power BI.
7. N8N.
8. Power Apps.
9. Power Automate.

Java Básico contiene 12 secciones y 39 videos.

El archivo `config.js` utiliza correctamente:

```javascript
const TOTAL_VIDEOS = 39;
```

Y sus claves locales son:

```javascript
VIDEOS_VISTOS: 'java_basico_videos_vistos'
FAVORITOS: 'java_basico_favoritos'
USUARIO_ACTUAL: 'java_basico_usuario'
TEMA_ACTUAL: 'java_basico_tema'
```

Algunos comentarios de los scripts mencionan Apigee X, probablemente porque se reutilizó código. Las claves de Java Básico sí son específicas del curso.

## 6. Problemas encontrados

### CRÍTICO — Riesgo de eliminación de avances

**Archivo:** `js/supabase-client.js`  
**Función:** `deleteObsoleteCourseProgress()`

La función utiliza:

```javascript
const VALID_IDS = [
    'java_basico',
    'apigee',
    'springboot'
];
```

Y elimina los registros cuyos `course_id` no pertenezcan a esa lista.

Esto es peligroso porque el portal contiene nueve cursos, pero la limpieza solo conserva tres identificadores.

Además, el `index.html` principal invoca esta función al cargar datos.

**Acción necesaria:**

- Desactivar la limpieza automática.
- Respaldar `course_progress`.
- Verificar los identificadores reales de todos los cursos.
- No eliminar ni migrar registros sin revisar los datos y las políticas de Supabase.

### ALTO — Sincronización incompleta del progreso

**Archivos:** `index.html`, `supabase-client.js`, `storage.js`.

El portal obtiene los videos vistos desde `localStorage` y llama a `saveCourseProgress()` para enviarlos a Supabase.

Esta función utiliza `upsert` con las columnas `user_id` y `course_id`.

**Riesgo:** una lista local antigua y no vacía podría sobrescribir un progreso más completo almacenado en Supabase.

Se necesita una estrategia de sincronización segura entre dispositivos.

Antes de implementar, verificar:

- Esquema real de `course_progress`.
- Restricción única `(user_id, course_id)`.
- Políticas RLS.
- Lectura del progreso remoto.
- Comportamiento al marcar y desmarcar videos.
- Separación del progreso por usuario.

### ALTO — Error en los carruseles

**Archivo:** `assets/js/components/sections.js`  
**Función:** `scrollCarousel()`.

Código actual:

```javascript
const carousel = document.getElementById(
    `carousel - ${seccion} `
);
```

Debe ser:

```javascript
const carousel = document.getElementById(
    `carousel-${seccion}`
);
```

Los espacios hacen que no coincida con el ID de los carruseles generados.

### ALTO — Error visual al marcar videos

**Archivo:** `assets/js/components/sections.js`  
**Función:** `toggleVideo()`.

Código actual:

```javascript
const card = document.querySelector(
    `[data - video= "${videoId}"]`
);
```

Debe ser:

```javascript
const card = document.querySelector(
    `[data-video="${videoId}"]`
);
```

El selector actual no coincide con el atributo `data-video`.

### ALTO — Notificación incompleta de videos vistos

**Archivos:** `sections.js`, `modal.js`.

`Modal.toggleVideoVisto()` envía al portal principal:

```javascript
window.parent.postMessage(
    { type: 'VIDEO_WATCHED' },
    '*'
);
```

Pero `Curso.toggleVideo()`, utilizado por las casillas de las tarjetas, modifica el progreso local sin emitir esa notificación.

**Acción:** centralizar el cambio de estado y la notificación para que todas las formas de marcar videos funcionen de manera consistente.

### ALTO — Reproductor global sin acción de progreso integrada

Cuando Java Básico está dentro de un iframe, `Modal.abrirVideo()` envía `OPEN_VIDEO` al portal principal y retorna antes de construir su propio reproductor.

El modal global recibe URL, título y resumen, pero no se observó un identificador de video asociado a una acción para marcarlo como visto.

**Mejora:** agregar el botón «Marcar como visto» al reproductor global, con identificación del curso y del video.

Validar también los orígenes y tipos de mensajes `postMessage`.

### ALTO — Seguridad y permisos por verificar

Supabase se utiliza directamente desde JavaScript del navegador mediante una clave pública `anon`, lo cual es normal.

Sin embargo, debemos comprobar las políticas RLS de:

- `profiles`
- `course_progress`
- `projects`
- `tasks`
- Almacenamiento de avatares

El frontend utiliza roles para mostrar u ocultar funcionalidades, pero esto no reemplaza las restricciones de la base de datos.

**Punto especialmente importante:** `loginWithSupabase()` puede crear un perfil faltante con `system_role: 'dev'`. Verificar qué permisos concede realmente ese rol y asegurar que un usuario no pueda asignarse privilegios indebidamente.

Nunca incluir `service_role` ni claves secretas en el frontend.

### MEDIO — Actualización de perfil y contraseña

**Archivo:** `supabase-client.js`  
**Función:** `updateProfileAndAuth()`.

Si se reciben actualizaciones de perfil y una nueva contraseña simultáneamente, la función retorna después de actualizar el perfil y no ejecuta el cambio de contraseña.

Separar o corregir esas operaciones.

### MEDIO — Almacenamiento local

**Archivo:** `storage.js`.

`getVideosVistos()` y otras funciones realizan `JSON.parse()` sin manejar datos inválidos.

Además, `resetearProgreso()` elimina datos locales, pero no tiene una sincronización explícita con Supabase.

Proteger la lectura y definir el comportamiento del restablecimiento remoto.

### MEDIO — Animación de barra de progreso

**Archivo:** `progressBar.js`.

La función `animar()` está pensada para porcentajes crecientes. Al disminuir, la condición de término no funciona de manera correcta.

### MEDIO — Seguridad de contenido dinámico

**Archivo:** `sections.js`.

Se generan fragmentos HTML mediante interpolación de contenido. En particular, la búsqueda del glosario inserta el texto buscado directamente con `innerHTML` cuando no encuentra resultados.

Revisar escapado y uso de `textContent` para evitar inyección de HTML.

## 7. Evaluación de Java Básico

**Archivos:**

- `assets/js/components/evaluacion.js`
- `assets/js/data/evaluacionData.js`

Configuración actual:

- 15 preguntas.
- 30 puntos máximos.
- 24 puntos para aprobar (80%).
- 5 fáciles, 5 medias y 5 difíciles.
- Preguntas y alternativas aleatorias.
- Retroalimentación al finalizar.
- Reintentos habilitados.

**Problemas identificados:**

1. Los resultados se guardan solamente en `localStorage`, no en un registro centralizado confirmado.
2. La pregunta sobre el JDK contiene una definición técnicamente incorrecta. El JDK es un kit de desarrollo que incluye herramientas como `javac`, no solo el compilador.
3. La pregunta sobre `switch` presenta una ambigüedad, porque `if - else if` también puede resolver múltiples condiciones.
4. Conviene aclarar la pregunta sobre índices de una matriz para evitar confundir posiciones ordinales con índices desde cero.
5. El cuestionario puede comenzar sin comprobar si el usuario completó los videos.

**Decisión pendiente del usuario:** determinar si las evaluaciones son únicamente prácticas o si la aprobación debe ser oficial y visible para administradores.

Si las calificaciones tendrán validez oficial, no confiar exclusivamente en la corrección realizada en el navegador.

## 8. Aspectos que conviene conservar

- Organización modular de Java Básico.
- Estructura de 12 secciones y 39 videos.
- Recursos y glosario.
- Uso existente de Supabase.
- Algoritmo de mezcla de preguntas y alternativas.
- Retroalimentación después del cuestionario.
- Estructura de navegación y diseño visual actual, salvo mejoras justificadas.

No es necesario reconstruir el portal desde cero.

## 9. Trabajo pendiente

Todavía falta:

- Verificar la estructura real del repositorio.
- Revisar las políticas RLS y el esquema SQL de Supabase.
- Comprobar la sincronización con pruebas reales.
- Revisar `utils.js`, datos de videos y otros scripts complementarios.
- Validar la reproducción de los videos desde el iframe.
- Decidir las reglas oficiales de evaluación.
- Mejorar la interfaz de capacitación.
- Revisar posteriormente el resto de módulos del portal.

## 10. Orden de implementación recomendado

**Fase 1 — Proteger los datos**

Desactivar las eliminaciones automáticas peligrosas, respaldar avances y revisar rutas reales.

**Fase 2 — Corregir errores identificados**

Reparar selectores en `sections.js` y unificar la notificación de videos vistos.

**Fase 3 — Sincronización y seguridad**

Revisar esquema/RLS e implementar una estrategia segura para conservar progreso entre dispositivos y usuarios.

**Fase 4 — Reproductor global**

Agregar una opción integrada para registrar videos vistos desde el reproductor del portal principal.

**Fase 5 — Evaluaciones**

Corregir el contenido de las preguntas y, según la decisión del usuario, desarrollar el registro centralizado de notas.

**Fase 6 — Mejoras de UX**

Incorporar funciones como «Continuar aprendiendo», progreso por módulo y navegación más intuitiva.

**Fase 7 — Resto del portal**

Revisar Dashboard, Proyectos, Equipo, Tareas, Informes, Integraciones y Ajustes.

## 11. Instrucciones para Codex

Al continuar este proyecto:

1. Lee este documento completo.
2. Inspecciona el repositorio real y confirma las rutas de archivos.
3. Verifica cada hallazgo antes de editar.
4. Trabaja en una rama o copia segura.
5. No ejecutes eliminaciones de datos ni migraciones destructivas.
6. No modifiques producción sin aprobación.
7. Prioriza Capacitación y Java Básico.
8. Aplica primero las correcciones de código cuya causa está claramente identificada.
9. Antes de modificar Supabase, inspecciona esquema, permisos y políticas RLS.
10. Entrega los cambios con archivos o diffs claros, explicación y pruebas de verificación.

## 12. Estado exacto del traspaso

**Auditoría inicial realizada. No se ha modificado código ni base de datos.**

Se encontraron problemas concretos en la conservación de avances, la navegación de los videos y el registro de evaluaciones.

El siguiente paso no es comenzar nuevamente la auditoría, sino verificar estos hallazgos en el repositorio y comenzar con las correcciones seguras.
