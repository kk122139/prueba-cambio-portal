# Probar el administrador en local

## Abrir la demo

Dirección: **http://127.0.0.1:8091/**.

Entra automáticamente como **Administrador Demo**, sin pedir credenciales. La franja inferior identifica la demo. Puedes probar Informes, Ajustes, cambio y borrado de foto, edición de miembros, proyectos y tareas con los datos de ejemplo.

Los guardados de perfiles, proyectos, tareas y progreso global se simulan en memoria. No hay usuarios ni contraseñas reales: el cambio de contraseña solo permite revisar el flujo de interfaz. Recargar reinicia los registros de ejemplo; el progreso local de cursos y preferencias del navegador puede permanecer en el almacenamiento del puerto de la demo. Los puertos 8090 y 8091 tienen almacenamiento separado.

El puerto **8090** conserva las integraciones habituales del proyecto y puede usar Supabase real. Para probar cambios de datos sin afectar registros reales, usa **8091**.

## Volver a iniciar el servidor

En PowerShell:

```powershell
python "C:\Users\thesk\.codex\worktrees\revision-nikohomie\prueba\servidor_demo_admin.py"
```

Dejar esa terminal abierta mientras se usa la demo. Ctrl+C detiene el servidor. Si ya está corriendo, basta con abrir la dirección. Se vincula exclusivamente a `127.0.0.1`.

## Aislamiento

Solo este servidor sustituye `/js/supabase-client.js` por `dev/admin-demo-client.js`. También sustituye los módulos de configuración de Supabase por un módulo que rechaza el acceso real. Una política CSP bloquea las conexiones de scripts a servicios externos; los recursos visuales de CDN siguen permitidos. Las subidas de fotos de ejemplo se leen en el navegador como imágenes de datos, sin subir archivos al bucket.

El HTML de producción no incluye el cliente demo ni el acceso automático. La autenticación y permisos reales del portal no cambian. No se ejecutan migraciones, escrituras de Supabase ni borrados de archivos remotos.

## Barra lateral

Al contraerla se ocultan visualmente los títulos de grupo que antes se cortaban, manteniendo la separación entre grupos. Los iconos conservan su nombre accesible y un título al pasar el cursor. Al expandirla, los textos se muestran de nuevo; el menú móvil conserva sus títulos.

## Verificación

Las pruebas nuevas en `tests/sidebar-demo-admin.test.cjs` levantan su propio servidor demo en un puerto temporal. Comprueban la barra contraída y expandida, navegación, menú móvil, entrada automática de administrador, subida y borrado simulados, reinicio de datos, generación de informes y bloqueo de conexiones externas. No necesitan el servidor 8091 que usa la persona.

Registros y capturas de la revisión están en `_revision_local/`, ignorados por Git. La demo y la corrección de la barra se incluyen en la misma rama con las mejoras anteriores, para revisión mediante pull request y sin despliegue.

Resultado conjunto final: **77 pruebas aprobadas, 0 fallos**. Registro: `_revision_local/verificacion-sidebar-demo-completa.txt`.
