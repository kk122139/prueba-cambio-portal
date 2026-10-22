# Progreso por sección en todos los cursos

22 de octubre de 2026.

Cada encabezado de sección con videos muestra ahora **Progreso: [barra] porcentaje** después del título. La barra usa el color del curso y cambia a verde al completar la sección. En móvil baja a la siguiente línea si hace falta espacio. Incluye una descripción accesible con el número de videos vistos y el total.

## Cobertura comprobada

| Curso | Secciones con seguimiento |
| --- | ---: |
| Java Básico | 12 |
| Java Spring Boot, incluidos los bloques de microservicios | 15 |
| Apigee X, dentro de «Videos del Curso» | 6 |
| Angular | 24 |
| Git y GitHub | 7 |
| Power BI | 3 |
| N8N | 3 |
| Power Apps | 10 |
| Power Automate | 7 |

Son 87 indicadores. Se excluyen materiales, secciones que solo contienen documentos, videos pendientes de publicación y videos opcionales que el curso no permite marcar. Cada indicador cuenta únicamente los videos de su sección y evita duplicar un mismo identificador.

## Implementación

- `assets/js/course-section-progress.js`: componente compartido con adaptadores para las estructuras reales de los cursos. Solo lee el almacenamiento y el estado visual existentes; no guarda avances ni llama a servicios.
- `assets/css/course-section-progress.css`: presentación, colores, adaptación móvil y respeto por la preferencia de movimiento reducido.
- Los HTML que carga el portal principal incorporan el componente. En N8N se incluye tanto en `index.html` fuente como en `dist/index.html`; el cargador resuelve ambas ubicaciones y no modifica el bundle React.
- En N8N el indicador anterior al pie queda oculto visualmente; sus nodos permanecen en el árbol de React. El nuevo indicador se presenta junto al título, sin mover nodos administrados por React.
- El componente observa cambios de tarjetas, pestañas y renderizados, y agrupa la actualización en un frame. No utiliza sondeo periódico ni reemplaza los sistemas de progreso de los cursos.
- En Apigee se corrigieron los mismos dos selectores defectuosos que ya se habían reparado en Java Básico: carrusel y tarjeta marcada. Esto evita la excepción al usar sus casillas.

No se modificaron producción, Supabase, reglas de evaluación ni claves de almacenamiento. Siguen pendientes los problemas de sincronización remota descritos en `GESSOF_REVISION_JAVA_BASICO.md`.

## Pruebas

```powershell
$env:NODE_PATH = 'C:\Users\thesk\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\node_modules'
node --test tests/java-basico.test.cjs tests/progreso-secciones.test.cjs
```

Las 23 pruebas comprueban las correcciones anteriores y el nuevo indicador en los nueve cursos: marcar, desmarcar, recargar, aislamiento entre secciones, completar una sección, ausencia de barras duplicadas y límites del indicador en pantallas de 390 px. Se ejecutan con contextos de navegador temporales y solicitudes externas bloqueadas, sin sesiones personales ni conexión real a servicios. En N8N los clics se envían como eventos DOM porque las dimensiones de sus botones dependen del CDN de Tailwind, bloqueado durante la prueba; no se afirma haber validado ese CDN ni la reproducción real de videos.

Para ver el curso manualmente, servir **la raíz completa del repositorio** para que estén disponibles los archivos compartidos:

```powershell
python -m http.server 8090 --bind 127.0.0.1
```

Abrir `http://127.0.0.1:8090/portales/java-basico/index.html`, entrar a Curso y marcar un video de la primera sección: la barra de esa sección pasa a 25%; la barra general del curso pasa a 3%. Al desmarcar vuelve a 0%. El comando anterior que servía solo la carpeta de Java Básico ya no incluye los recursos compartidos de esta mejora.

Para comprobar los demás cursos sin conectar servicios, utilizar las pruebas automatizadas. Sus integraciones existentes pueden hacer solicitudes remotas al abrirlos manualmente; esta entrega no altera ese comportamiento.

Los originales previos a esta tanda, registros y capturas están en `_revision_local/2026-10-22-progreso-secciones/`. El parche `GESSOF_PROGRESO_SECCIONES.patch` contiene únicamente esta tanda. Los cambios ya están aplicados localmente.
