# Reproductor y sincronización de tema

25 de octubre de 2026.

## Problemas comprobados

La cabecera del reproductor global usaba `--bg-main`, definido como fondo claro por los estilos del curso. El texto heredaba el color blanco del dashboard oscuro. Esta mezcla dejaba el título casi invisible. El resumen usaba otra paleta, y el título no tenía reglas específicas para ajustarse junto al botón de cierre.

Los nueve cursos tienen controles y preferencias de tema propios. El portal cambiaba únicamente `body.light-mode`; no comunicaba ese cambio al curso dentro del iframe. Por eso podían coexistir modos distintos. La animación `fadeIn` del visor también aplicaba `transform`, que podía encerrar y desplazar temporalmente el modal con posición fija al abrirlo.

## Cambios

- `assets/css/portal-video-modal.css`: estilos limitados al reproductor, colores del dashboard para cabecera y resumen, título que se ajusta, cierre con contraste en ambos temas, altura limitada al viewport y desplazamiento del contenido. Se desactiva la animación del visor que afectaba la posición del modal. El reproductor permanece dentro del visor para conservar la pantalla completa.
- `assets/js/portal-course-theme.js`: sincroniza el curso del mismo origen con el portal al cargar y al cambiar de tema. Usa los botones existentes de los cursos para conservar sus preferencias y el estado de React en N8N. Cambiar el tema desde el curso también actualiza el portal. Se desconectan los observadores al cambiar de curso y se atienden cambios de la preferencia global desde otra pestaña.
- `index.html`: carga los dos archivos anteriores, usa la nueva estructura del reproductor y centraliza la elección del tema en `changeTheme()`, manteniendo alineados el icono y el selector de Ajustes.

Los cursos abiertos de forma independiente mantienen sus controles. La sincronización se aplica al curso integrado en el portal, del mismo origen. No se modificaron los archivos internos de los cursos, sus videos ni sus resúmenes. Solo se escriben preferencias de tema mediante los controles existentes; no se cambian datos de progreso, evaluaciones o base de datos. La validación de esta tanda corresponde al entorno local.

## Pruebas sin servicios externos

En este equipo:

```powershell
$env:NODE_PATH = 'C:\Users\thesk\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\node_modules'
node --test tests/java-basico.test.cjs tests/progreso-secciones.test.cjs tests/reproductor-tema.test.cjs
```

Resultado: **36 pruebas aprobadas**. Las 13 nuevas comprueban el tema de los nueve cursos desde ambos controles, una preferencia local anterior diferente, persistencia al recargar, el resumen real del video de Spring Boot mostrado en la captura, contraste de título/resumen/cierre, pantallas de 1280 y 390 px, títulos largos, cierre por botón/Escape/fondo, pantalla completa, cambio de cursos y preferencia recibida desde otra pestaña. Las 23 anteriores siguen aprobadas.

Las pruebas usan un servidor local temporal y perfiles de navegador nuevos, sustituyen el acceso a Supabase y bloquean todas las solicitudes externas. El área del video queda vacía en las capturas porque no se contacta Drive ni YouTube. Tampoco se verifica la carga real de los CDN. En N8N se envían eventos DOM a los controles, cuyo tamaño depende del CDN bloqueado. No se afirma haber probado la reproducción real del video.

Registros y capturas: `_revision_local/2026-10-25-reproductor-tema/`, excluido de Git.

## Comprobación visual en el entorno local de pruebas

1. Cambiar a modo claro y entrar a Capacitación > Java Spring Boot.
2. Abrir «presentación caso uso global curso». El título superior y el resumen deben ser oscuros sobre fondo claro; el botón de cierre debe conservar la cruz blanca.
3. Cerrar el video, cambiar a oscuro desde el curso y volver a abrirlo. Tanto el curso como el portal y el resumen deben seguir el modo oscuro; el título superior debe verse claro sobre fondo oscuro.
4. Repetir en una ventana estrecha y en pantalla completa. El título debe ajustarse sin invadir el cierre; el contenido debe poder desplazarse.
5. Recargar y cambiar de curso: debe conservarse la preferencia global. Marcar y desmarcar videos debe seguir actualizando las barras de progreso.

Para comprobar estos cambios sin conectar servicios remotos, ejecutar las pruebas automatizadas anteriores. Abrir el portal principal con su configuración habitual puede activar sus integraciones existentes.
