# Completar cursos, texto de Ajustes y tarjetas de tareas

28 de octubre de 2026. Rama local: `codex/completar-cursos-ajustes-tareas`, creada desde `origin/main` en `ab6e67c` después del merge de `nikohomie`.

## Completar todo en los nueve cursos

El bloque «Progreso del curso» con el botón **Completar todo** aparece dentro de la pestaña Curso, debajo de su cabecera o bloque introductorio, en los nueve cursos. En Apigee está debajo de «Videos del Curso» en la etapa de videos; en Spring Boot está debajo de «Programa de Estudios». Solicita confirmación, marca los videos con seguimiento y actualiza las tarjetas, las barras y el portal padre. Se mantiene el avance anterior, sin duplicar IDs, y se excluyen materiales, videos opcionales sin seguimiento y tarjetas pendientes de publicación.

Al terminar muestra **Curso completado** y queda deshabilitado. Al desmarcar una clase vuelve a permitir completar el curso. Se conservan favoritos y las acciones individuales. Angular y Power Automate mantienen además su acción existente de desmarcar todo el curso, desde el control compartido. Los controles globales anteriores de Angular, Power BI, N8N y Power Automate se ocultan para evitar duplicados; permanecen en el DOM para conservar sus controladores nativos.

La implementación comparte `assets/js/course-completion.js` y `assets/css/course-completion.css`. El componente de progreso por sección los carga para los nueve cursos, de modo que no se replican cambios en diez HTML. La persistencia se valida antes de actualizar el estado visual; se muestran errores del almacenamiento y se rechaza sobrescribir una lista ilegible.

Se usan las claves y los estados existentes: ProgressManager en los cuatro cursos que lo usan, el almacenamiento de Java Básico/Apigee y los estados propios de Power Apps/Power BI. N8N reutiliza su botón nativo para conservar el estado de React y sus preferencias de progreso.

La nueva acción de Power BI completa el avance local. No se añadió una llamada nueva a su sincronización remota: esa adición fue rechazada por la revisión automática por exceder el alcance local autorizado. Los archivos originales del curso y los servicios no se modificaron. Las integraciones existentes, incluido el manejo nativo de N8N y el del portal al recibir mensajes, conservan su comportamiento y no se validaron contra servicios reales.

## Caracteres rotos de Ajustes

Se repararon las etiquetas, placeholders y mensajes del flujo de cambio de contraseña: «Cambiar Contraseña», «Mínimo 6 caracteres», la descripción del modal, fortaleza, errores de validación y mensajes de resultado. La corrección está acotada a Ajustes y este diálogo; se conservaron la codificación UTF-8, el BOM y los finales de línea CRLF del HTML. No se cambiaron el servicio de autenticación ni las reglas de contraseña.

## Tarjetas de tareas

La sección conserva las tres prioridades y ahora presenta tarjetas con bordes y superficies contrastadas, estado explícito, título destacado, proyecto, vencimiento, responsable y acciones visibles. Se incluyen el contador por prioridad, los estados vacíos y una indicación textual de tareas vencidas. La grilla se apila en pantallas estrechas.

Se conserva el clic sobre la tarjeta para cambiar de estado y se añaden botones accesibles por teclado para hacerlo. Eliminar conserva la confirmación y los permisos existentes. Los usuarios dev/viewer siguen viendo solo sus asignaciones y no reciben el botón de eliminar.

El render se separó en `assets/js/portal-tasks.js` y los estilos en `assets/css/portal-tasks.css`. El título, proyecto y responsable se insertan como texto. Esto protege el nuevo render; no representa una auditoría ni reparación completa de las interpolaciones HTML del resto del portal.

Se corrigieron dos detalles necesarios al comprobar las tarjetas: las fechas sin hora se muestran como días locales para evitar el desplazamiento al día anterior, y eliminar una tarea utiliza su ID original en lugar de convertir un ID de texto en NaN. Los controladores y servicios existentes se mantienen.

## Verificación

Las pruebas nuevas están en `tests/completar-ajustes-tareas.test.cjs`: completar/cancelar/recargar/desmarcar en nueve cursos; favoritos y desmarcado global de Angular; datos ilegibles y fallo de escritura en Java Básico; notificación única al portal y actualización de la ruta; texto de contraseña y validación; cambios de estado y eliminación con ID numérico o de texto; filtros por usuario y contraste mínimo de 4,5:1 de los textos de tareas en ambos temas, a 1440 y 390 px.

En las pruebas de continuación se corrigieron dos esperas para que comprueben la disponibilidad de la API del curso durante la navegación antes de consultarla. No cambian las condiciones funcionales que se verifican.

```powershell
$env:NODE_PATH = 'C:\Users\thesk\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\node_modules'
node --test tests/java-basico.test.cjs tests/progreso-secciones.test.cjs tests/reproductor-tema.test.cjs tests/rutas-continuar.test.cjs tests/completar-ajustes-tareas.test.cjs
```

Se utilizan servidores temporales y contextos nuevos de Chrome, con el acceso a Supabase sustituido y todas las peticiones externas bloqueadas. Las pruebas de tareas sustituyen los servicios por funciones que capturan los parámetros. No se cambian datos reales. Los iconos de CDN y la reproducción de videos externos no se comprueban. N8N usa la compilación local existente del mismo código fuente, sin modificar su bundle.

Resultado conjunto final: **68 pruebas aprobadas, 0 fallos** (52 anteriores y 16 de esta tanda).

Las capturas de esta tanda están en `_revision_local/2026-10-28-completar-ajustes-tareas/` dentro de esta copia de trabajo; el registro conjunto también está en `_revision_local/pruebas-2026-10-28-completar-ajustes-tareas.txt` de la carpeta original del proyecto.

## Comprobación manual

1. Servir esta copia del repositorio desde su raíz con `python servidor.py` (puerto 3030). Si ya hay otro servidor en ese puerto, detenerlo o usar `servidor_preview.py` (8090). Recargar con Ctrl+Shift+R para cargar los archivos nuevos.
2. En cada curso, entrar a Curso y comprobar que Completar todo aparece debajo de su cabecera de contenido, con un único control global visible: cancelar no cambia el avance; confirmar marca los videos. Recargar y desmarcar una clase para comprobar que el botón vuelve a estar disponible.
3. En Ajustes, abrir Cambiar Contraseña y revisar las etiquetas y los mensajes de longitud y coincidencia. Esta comprobación no necesita enviar una contraseña real.
4. En Tareas, revisar prioridades, estados, responsables y fechas en ambos temas y en móvil. Cambiar estado y eliminar guardan mediante las integraciones existentes: para comprobar sin servicios, usar las pruebas automatizadas.

No se ejecutaron migraciones ni despliegues. Esta entrega se publica en la rama `codex/completar-cursos-ajustes-tareas` para revisión.

## Corrección tras comprobar las capturas del puerto 8090

La copia original en `C:\Users\thesk\OneDrive\Documentos\GitHub\prueba` todavía contiene el texto roto y no tiene `course-completion.js`. La versión corregida está en `C:\Users\thesk\.codex\worktrees\revision-nikohomie\prueba`. Al revisar, el puerto 8090 no respondía; se inició `servidor_preview.py` desde esta última copia y se comprobó que HTML, sincronización del tema y botón se sirven idénticos a los archivos actuales.

El servidor de vista previa ahora sirve siempre la carpeta donde está su propio script, indica esa carpeta al iniciar, envía UTF-8 explícito y desactiva la caché. Para volver a iniciarlo, ejecutar `python "C:\Users\thesk\.codex\worktrees\revision-nikohomie\prueba\servidor_preview.py"` y abrir `http://127.0.0.1:8090/`.

Se corrigió además el fondo de las cabeceras de los modales del portal: ahora usa la paleta activa, evitando la cabecera clara con el portal oscuro. Las pruebas de contraseña verifican sus acentos y el fondo en ambos modos.

Tras revisar la ubicación solicitada, el botón queda debajo del bloque introductorio de Curso y se comprueba en los nueve cursos, incluida la ausencia de controles globales duplicados. Power Automate oculta también el contenedor de su checkbox original, conservando el desmarcado global. En Spring Boot se conserva la cabecera mientras se muestra el estado de carga: antes se borraba y no reaparecía al terminar.

Los iconos de los cursos ahora siguen la misma convención que el portal: luna para el tema oscuro actual y sol para el claro. Antes indicaban el tema de destino y parecían invertidos. El título y la etiqueta accesible explican la acción de cambiar al otro modo. Las pruebas verifican las clases del tema, los iconos y las etiquetas en los nueve cursos, desde ambos controles, al recargar y al cambiar entre cursos. Se mantiene el comportamiento de la página de Capacitación.
