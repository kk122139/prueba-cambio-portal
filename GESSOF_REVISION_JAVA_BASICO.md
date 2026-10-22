# GESSOF: primera revisión de Java Básico

Fecha: 21 de octubre de 2026.

Se leyó `GESSOF_HANDOFF_CODEX.md` y se contrastaron sus hallazgos con el código. Esta entrega modifica archivos locales: no se consultó ni modificó Supabase, no se ejecutaron migraciones y no se desplegó a producción.

## Ruta activa y respaldo

El `index.html` principal abre `portales/java-basico/index.html`. Las correcciones del curso se aplicaron a esa carpeta. No se modificaron las copias `java-basico/`, `PortalPrincipal_Produccion/`, `Nueva carpeta (9)/` ni las copias bajo `css/`.

El repositorio no tenía commits y todos los archivos aparecían sin seguimiento. Antes de editar se copiaron los originales a `_revision_local/2026-10-21-java-basico/`, conservando sus rutas. Esta carpeta está excluida mediante `.gitignore`. Es un respaldo de código, **no un respaldo de la base de datos**.

`GESSOF_JAVA_BASICO_CAMBIOS.patch` permite revisar los cambios respecto de esos originales. Los cambios ya están aplicados; no es necesario aplicar nuevamente el parche. No se crearon commits ni se hizo push.

## Hallazgos y cambios

| Hallazgo comprobado | Resultado de esta entrega |
| --- | --- |
| `deleteObsoleteCourseProgress()` contenía un DELETE que solo conservaba tres IDs, frente a nueve cursos configurados. | La función queda inerte y se retiran su importación y su llamada desde el portal. No solicita siquiera un cliente de Supabase. |
| La supuesta ejecución automática tiene un matiz: la función se importaba dentro de un módulo, pero se comprobaba desde otro script con `typeof`. | En esta versión ese nombre no estaba expuesto globalmente; no se afirma que haya borrado datos en producción. Se elimina el riesgo de reactivación accidental. |
| `scrollCarousel()` buscaba un ID con espacios. | Usa `carousel-N`, que coincide con el elemento generado. Se probó desplazamiento en ambas direcciones. |
| El selector `[data - video= ...]` era inválido y lanzaba una excepción después de guardar. | Se usa `[data-video="..."]`; casilla, tarjeta y botón reflejan el estado persistido. |
| El índice de `CONFIG.SECCIONES` desplazaba los títulos y descripciones de las secciones 1 a 11. | Se busca la configuración por su `id`. Se mantienen los 39 videos y las 12 secciones. |
| Las casillas no enviaban `VIDEO_WATCHED`. | La persistencia centraliza la notificación: un mensaje por cambio guardado, con curso, video y estado. El modal reutiliza la lógica de la tarjeta. |
| El portal ya validaba `event.origin`, pero no `event.source` ni los tipos del contenido. | También exige que el emisor sea `courseFrame` y valida los campos básicos de `OPEN_VIDEO`. Java Básico envía al origen concreto del portal. Esto no constituye una sanitización general de HTML. |
| `JSON.parse` podía interrumpir la inicialización del curso. | Lecturas de videos y favoritos toleran JSON inválido y tipos incorrectos. No se sobrescribe el valor ilegible al intentar marcar; se avisa al usuario. Los fallos de escritura no dejan casillas marcadas como si se hubieran guardado. |
| La animación descendente saltaba al valor final en el primer paso. | Se completa en 20 pasos en ambas direcciones; una actualización real cancela la animación pendiente. |
| La búsqueda del glosario insertaba texto del usuario con `innerHTML`. | El mensaje sin resultados utiliza `textContent`, conservando su apariencia. |
| JDK estaba definido como compilador; las preguntas de `switch` y matriz eran ambiguas. | Se aclaran las tres preguntas y su documento fuente. También se corrige JDK en el resumen visible y sus dos fuentes Markdown. Se mantienen puntajes, alternativas aleatorias y reintentos. |

Las correcciones educativas se contrastaron con documentación de Oracle: [herramientas del JDK 11](https://docs.oracle.com/en/java/javase/11/tools/main-tools-create-and-build-applications.html), [switch](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/switch.html) y [arrays e índices](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/arrays.html). El glosario ya definía correctamente el JDK.

## Cómo probar sin conectar la base de datos

Desde PowerShell, en la raíz de este repositorio:

```powershell
python -m http.server 8090 --bind 127.0.0.1 --directory portales/java-basico
```

Abrir `http://127.0.0.1:8090/` en una ventana privada. Este comando sirve únicamente el curso independiente, que no importa Supabase. Detener el servidor con `Ctrl+C` al terminar. Los videos y los estilos externos siguen requiriendo sus servicios habituales.

1. Entrar a Curso y comprobar que la primera sección es «Descarga e Instalación de recursos», la segunda «Definición de Proyecto» y la última «Métodos y Clases (POO)».
2. En la sección 2, usar las flechas para ir y volver por el carrusel.
3. Marcar el primer video: debe cambiar la tarjeta y aparecer 3%. Recargar: el estado debe persistir.
4. Abrir ese video y desmarcarlo desde el modal: la casilla debe quedar vacía y el progreso debe volver a 0%.
5. Marcar un favorito, recargar y quitarlo: la estrella debe conservar su estado correcto.
6. En Glosario, buscar `<b>prueba</b>`: debe aparecer literalmente en el mensaje sin resultados, sin interpretarse como HTML.
7. Iniciar la evaluación y revisar la redacción de JDK, `switch` y matriz. Se mantienen 15 preguntas, 30 puntos y 24 para aprobar.

No usar el inicio de sesión del portal principal para esta comprobación manual: la configuración habitual del repositorio apunta a un Supabase remoto. El flujo del iframe y del portal principal se verifica en las pruebas automatizadas con el acceso a Supabase sustituido y las peticiones externas bloqueadas.

## Pruebas automatizadas

Archivo: `tests/java-basico.test.cjs`. Usa Playwright y Chrome/Chromium, un servidor local en un puerto temporal y un contexto nuevo de navegador por prueba. No usa el perfil ni las sesiones personales del navegador. Sustituye `getSupabase()` por una función que impide acceder a la base de datos y bloquea todos los recursos de otros orígenes, incluidos videos, SDK y CDN.

En este equipo Playwright está disponible en el runtime de Codex:

```powershell
$env:NODE_PATH = 'C:\Users\thesk\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\node_modules'
node --test tests/java-basico.test.cjs
```

En otro equipo se necesita Playwright disponible para Node y Chrome o Chromium instalado. Se puede indicar la ruta del navegador mediante `CHROME_PATH`.

Resultado: **13 de 13 pruebas aprobadas**. Cubren navegación, persistencia, datos inválidos, fallos de escritura, texto del glosario, animación, función de limpieza inerte, mensajes entre iframe y portal y estructura de la evaluación. Con los archivos originales, **11 pruebas fallan y 2 pasan**; esto reproduce los defectos sin contactar servicios reales.

Los registros de ejecución se guardan en `_revision_local/2026-10-21-java-basico/`. Para repetir la comparación con el código original:

```powershell
$env:GESSOF_BASELINE = '1'
node --test tests/java-basico.test.cjs
Remove-Item Env:GESSOF_BASELINE
```

Los fallos de esa comparación son esperados. No se probó la reproducción real de Drive, la sincronización remota ni las políticas RLS. Los cambios no alteran CSS ni la estructura visual de las pantallas.

## Pendientes prioritarios

1. **Sincronización:** `refreshCourseProgress()` todavía escribe listas locales no vacías a Supabase sin reconciliarlas con el remoto. Una lista antigua puede sobrescribir una más completa. El último desmarcado y el restablecimiento no se envían como lista vacía. No se ha dado por resuelto este riesgo.
2. **Usuarios:** las claves locales del curso no están separadas por usuario autenticado. Antes de migrar datos o reactivar cualquier limpieza, revisar propiedad del progreso, esquema real, restricción única, RLS y estrategia de conflictos; obtener un respaldo autorizado de `course_progress`.
3. **Reproductor global:** sigue sin botón propio para marcar visto. Dentro del portal se marca desde las casillas. Se conserva el comportamiento existente de `OPEN_VIDEO`; el botón del modal independiente sí está integrado.
4. **Seguridad del backend:** el código crea perfiles faltantes con `system_role: 'dev'`. No se puede concluir qué privilegios concede sin revisar las políticas reales. No se hallaron archivos SQL con el esquema/RLS en el repositorio inspeccionado.
5. **Evaluaciones:** los resultados siguen siendo locales y se puede comenzar sin completar los videos. Mantener ese comportamiento hasta decidir si serán práctica o acreditación oficial. No se añadió un registro central ni un bloqueo de acceso.
6. **Perfil y contraseña:** se confirmó el retorno anticipado de `updateProfileAndAuth()` cuando se envían ambos cambios; queda para la revisión de ese módulo.
7. **Copias del portal:** definir más adelante cuáles son archivos históricos y cuál es la fuente de despliegue. No propagar estas correcciones automáticamente a copias de producción.

La siguiente fase recomendada es revisar la sincronización de avances en un entorno de pruebas con esquema y políticas conocidos, antes de usar estas modificaciones con sesiones reales.
