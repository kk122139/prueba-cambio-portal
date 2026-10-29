# Informes y fotos de administrador

28 de octubre de 2026. Cambios en la rama `codex/completar-cursos-ajustes-tareas`, junto con las mejoras de cursos, tareas y navegación.

## Informes

Se conserva el selector de proyectos y su filtro por usuario. La vista previa ahora tiene identificación del autor y período, fecha de generación, resumen de proyectos y avance promedio, tareas completadas de los proyectos seleccionados, tabla de proyectos, actividades, bloqueos/riesgos y próximos pasos. El período es una etiqueta del autor: se indica expresamente que las métricas corresponden al estado actual, sin inventar un historial por fechas.

El documento usa una superficie blanca legible en ambos temas, columnas adaptables y tabla desplazable en móvil. Los datos interpolados se escapan. La impresión carga los estilos del documento antes de abrir el diálogo y avisa si el navegador bloquea la ventana. Desde ese diálogo puede elegirse Guardar como PDF; no se genera un archivo automáticamente.

## Fotos

En Ajustes y en la edición de miembros hay vista previa de la foto actual/nueva, instrucciones, marcador local con iniciales si no hay foto o falla su URL y botón Borrar foto. Se aceptan JPG, PNG, WebP y GIF de hasta 5 MB desde el selector. Las URL manuales se limitan a HTTP/HTTPS.

Borrar foto limpia la selección y prepara `avatar: null` para el guardado existente. No ejecuta solicitudes por su cuenta ni borra objetos del bucket. Hasta pulsar Guardar, la foto guardada se conserva. Cancelar la edición de un miembro descarta la selección pendiente; los errores de guardado permiten reintentar. Ajustes y los flujos de inicio de sesión respetan el valor vacío para evitar recuperar la foto anterior como fallback. Los controles de fotos siguen restringidos al administrador; la autorización del servidor sigue dependiendo de las políticas existentes, que no se modifican.

## Cómo probar

1. Abrir `http://127.0.0.1:8090/` y recargar con Ctrl+Shift+R usando el servidor de esta copia de trabajo.
2. En Informes, completar colaborador y período, seleccionar proyectos y generar la vista previa. Revisar actividades, bloqueos y próximos pasos, y usar Imprimir para revisar la salida o guardarla como PDF.
3. En Ajustes, seleccionar una imagen y revisar la vista previa. Borrar foto prepara las iniciales; Guardar aplica el cambio mediante el servicio existente.
4. En Equipo, editar un miembro: revisar la foto actual, probar una nueva y Borrar foto. Cancelar no cambia su foto. Guardar cambios sí actualiza su perfil.

Los pasos de guardado manual usan las integraciones existentes. Para probar sin datos reales, ejecutar las pruebas automatizadas con sus servicios sustituidos.

## Verificación y alcance

`tests/admin-informes-foto.test.cjs` contiene seis pruebas de navegador para estructura/métricas del informe, contenido seguro, impresión y popup bloqueado, vista móvil, eliminación pendiente y guardado nulo, fallo de guardado, cancelación del editor, ID de miembro, selección/subida simulada y permisos. Los accesos externos están bloqueados y las funciones de guardado se sustituyen por mocks.

Resultado conjunto: **74 pruebas aprobadas, 0 fallos**; después del ajuste visual de la tabla móvil, las seis pruebas de administrador se repitieron y pasaron. Los estilos y controles anteriores de cursos/tareas también pasan su regresión. Los iconos externos y el diálogo nativo de impresión no se validan visualmente en estas pruebas.

Implementación compartida: `assets/js/admin-tools.js`, `assets/css/admin-tools.css` e integración en `index.html`. Registros y capturas: `_revision_local/` (ignorados por Git).

No se hicieron migraciones, escrituras en datos reales, borrados de archivos remotos ni despliegues. El commit y el pull request reúnen esta entrega con las mejoras anteriores.
