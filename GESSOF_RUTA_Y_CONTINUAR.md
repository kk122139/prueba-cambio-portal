# Ruta de aprendizaje y Continuar capacitación

26 de octubre de 2026.

## Organización acordada

La sección Capacitación incorpora una ruta de nueve cursos en tres etapas:

1. **Java y APIs:** Java Básico → Java Spring Boot → Apigee X.
2. **Angular, GitHub y Power BI:** se pueden completar en cualquier orden.
3. **Automatización y Power Platform:** N8N → Power Apps → Power Automate.

El orden orienta la recomendación del siguiente curso. Se conserva el catálogo original y el acceso directo a todos los cursos; no hay bloqueos por requisitos. En la etapa intermedia se prioriza un curso que ya tenga avance antes de proponer otro sin iniciar.

La ruta muestra el progreso de cada curso, cuántos están completados y su avance conjunto. Este último es el promedio de los porcentajes de los nueve cursos; cada curso tiene el mismo peso. Marcar videos sigue siendo la condición existente para contar avance, sin añadir requisitos de evaluación.

## Continuar capacitación

Hay una tarjeta en el Dashboard y otra en Capacitación. Sin historial permite comenzar la ruta. Tras abrir un curso o un video, muestra el curso, la clase pendiente y su sección.

- Si la última clase abierta sigue sin marcarse como vista, la retoma aunque existan otras pendientes anteriores.
- Si ya está vista, busca la siguiente pendiente; al llegar al final también busca huecos anteriores.
- Si el curso está completo, propone el siguiente curso de la ruta.
- Si todos están completos, permite repasar el catálogo.
- Continuar abre la pestaña Curso y el video mediante los controles existentes. En Apigee también abre su etapa de videos.
- En N8N enfoca la clase y conserva su enlace externo para abrirla con un clic, evitando ventanas bloqueadas tras una carga asíncrona.
- Retoma la clase, no el minuto exacto dentro de Drive o YouTube. Abrir un video no lo marca como visto.

El punto de retorno se guarda localmente con la clave `gessof_learning_resume_v1:<usuario>`, o `guest` en sesiones sin usuario identificado. Se conserva por navegador y por usuario; no se sincroniza entre dispositivos. Si el navegador impide guardar, funciona en memoria durante la sesión y muestra un aviso.

## Archivos

- `assets/js/portal-learning.js`: configuración de etapas, lectura de avance, recomendaciones, historial local y navegación de continuación. Solo escribe el punto de retorno.
- `assets/css/portal-learning.css`: tarjetas y etapas adaptables, usando las variables y colores del portal.
- `assets/js/course-section-progress.js`: expone `GessofCourseProgress.getLessons()`, un catálogo de solo lectura basado en las tarjetas reales. Excluye materiales, pendientes de publicación y los videos opcionales que no tienen seguimiento. La continuación reutiliza los mismos identificadores y estado del curso.
- `index.html`: incorpora las tarjetas, carga los módulos, añade la URL a la configuración existente de cursos y notifica aperturas, cambios de usuario y refrescos de progreso.
- `tests/rutas-continuar.test.cjs`: pruebas nuevas de la ruta y la continuación.

## Datos y límites existentes

No se modificó la base de datos, no se hicieron migraciones ni despliegues. La funcionalidad nueva no llama a Supabase ni guarda avance. Las integraciones y llamadas de sincronización que ya tenía el portal permanecen; su revisión está pendiente según `GESSOF_REVISION_JAVA_BASICO.md`.

La ruta lee las claves de progreso existentes de los cursos. Esas claves antiguas todavía no están separadas por usuario, por lo que no se debe interpretar esta entrega como una migración del progreso ni como un registro oficial individual. El historial nuevo de continuación sí está separado por usuario. Mientras un curso no se ha cargado, se utilizan sus totales configurados o el total dinámico guardado; al cargarlo se cuentan sus tarjetas elegibles y se descartan IDs ajenos a ese catálogo. Se toleran datos inválidos sin sobrescribirlos y se evitan recuentos duplicados.

## Cómo comprobarlo

Desde la raíz del repositorio, en este equipo:

```powershell
$env:NODE_PATH = 'C:\Users\thesk\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\node_modules'
node --test tests/java-basico.test.cjs tests/progreso-secciones.test.cjs tests/reproductor-tema.test.cjs tests/rutas-continuar.test.cjs
```

Las pruebas nuevas comprueban la composición de las tres etapas, la recomendación, la continuación en los nueve cursos, apertura sin marcar, salto de clases vistas, persistencia al recargar, separación del historial por usuario, manejo de datos inválidos, bloqueo de almacenamiento, texto que contiene HTML y cambios de curso durante una carga. Se verifican las vistas clara y oscura y el ancho de 390 px. Las pruebas de recomendación usan datos sintéticos para los escenarios de etapas completas; las de continuación usan los catálogos y controles reales.

Resultado conjunto: **52 pruebas aprobadas, 0 fallos**; 16 pruebas de esta tanda y 36 de las entregas anteriores.

El navegador y el servidor son temporales, se sustituye el acceso a Supabase y se bloquean todas las solicitudes externas. Las miniaturas externas se sustituyen por una imagen de prueba. No se verifica la reproducción real, los enlaces externos ni la carga de CDN. Capturas y registros están en `_revision_local/2026-10-26-rutas-continuar/`, excluido de Git.

Comprobación manual en un entorno local de pruebas:

1. Entrar a Capacitación y desplegar «Ver etapas y cursos»; verificar el orden acordado y el bloque intermedio sin orden.
2. Usar «Comenzar mi ruta» para abrir la primera clase pendiente de Java Básico.
3. Abrir otra clase, cerrar el reproductor y volver al Dashboard. «Continuar capacitación» debe retomar esa clase.
4. Marcarla como vista y volver: ahora debe ofrecer la siguiente pendiente.
5. Recargar y repetir. Revisar también móvil y ambos temas.

Para verificar sin conectar servicios, utilizar las pruebas automatizadas. Abrir el portal principal con su configuración habitual puede activar sus integraciones remotas existentes.

Esta implementación fue desarrollada y probada en local, junto con las correcciones anteriores de reproductor y tema. No se ejecutó un despliegue a producción.
