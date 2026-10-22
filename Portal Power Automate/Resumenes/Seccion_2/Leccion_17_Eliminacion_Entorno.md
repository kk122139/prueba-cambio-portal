# 17. Eliminación de un Entorno

## ¿Qué se aprende en esta lección?

Aprenderás cómo eliminar un entorno que ya no necesitas y cuáles son las medidas de seguridad implementadas para evitar eliminaciones accidentales.

## Puntos clave explicados

* **Razón para eliminar entornos**
  - Con cuenta de desarrollador, tienes límite de 3 entornos + 1 por defecto.
  - Cuando necesitas espacio para nuevos entornos, debes eliminar los antiguos.
  - El instructor tenía entornos como Validación, Pruebas, Desarrollo.

* **Seleccionar el entorno a eliminar**
  - En la lista de entornos, selecciona el que deseas borrar.
  - Ejemplo: el instructor seleccionó "Validación".

* **Opción de eliminación**
  - Busca la opción "Delete" (Eliminar) en el menú o barra de acciones.
  - Esta opción solo aparece si tienes permisos administrativos.

* **Confirmación de seguridad**
  - El sistema pregunta si estás completamente seguro.
  - Te advierte que verifiques tus backups (copias de seguridad).
  - Es un paso de protección contra eliminaciones accidentales.

* **Medida de seguridad adicional: verificación de nombre**
  - Debes escribir el nombre exacto del entorno para confirmar la eliminación.
  - Esto asegura que realmente quieres eliminar ese entorno específico.
  - Previene eliminaciones por error o clics accidentales.

* **Proceso de eliminación: Verificación de nombre**
  - El sistema muestra el nombre del entorno a eliminar.
  - Debes teclear ese nombre exactamente como se muestra.
  - Si escribes incorrectamente, el botón de confirmación no funciona.

* **Confirmación final**
  - Después de escribir el nombre correcto, haces clic en "Confirm" o "Delete".
  - El entorno será marcado para eliminación.

* **Proceso en background**
  - La eliminación se ejecuta en background.
  - No es instantánea; tarda unos minutos.
  - El trabajo se pone en la cola de procesamiento.
  - El sistema mostrará un estado de "Pending deletion" o similar.

* **Momento de desaparición**
  - El entorno no desaparece inmediatamente de la lista.
  - Tardará algunos minutos antes de que sea completamente eliminado.
  - Paciencia: es normal que el proceso se complete después de un rato.

* **Importancia de respaldar datos**
  - Antes de eliminar, asegúrate de tener backups si necesitas los datos.
  - La eliminación es permanente.
  - No hay forma de recuperar un entorno eliminado fácilmente.

## Ejemplo sencillo

Un usuario selecciona el entorno "Validación" en la lista, hace clic en "Delete", confirma que está seguro, escribe "Validación" para verificación, y hace clic en "Confirm". El sistema pone el trabajo en cola y después de unos minutos, el entorno es eliminado.

## Funciones, palabras clave o elementos importantes

* **Eliminar / Delete**
  - Acción de remover permanentemente un entorno.

* **Entorno seleccionado**
  - Espacio de trabajo elegido para una acción.

* **Confirmación de seguridad**
  - Verificaciones adicionales para proteger datos.

* **Verificación de nombre**
  - Escribir el nombre exacto para confirmar una acción destructiva.

* **Backup / Respaldo**
  - Copia de seguridad de datos importantes.

* **En cola (Pending)**
  - En espera de ser procesado.

* **Eliminación permanente**
  - Proceso irreversible de remover datos.

* **Proceso en background**
  - Ejecución que ocurre sin bloquear la interfaz.

* **Estado de eliminación**
  - Fase actual del proceso de borrado.

* **Recuperación**
  - Posibilidad de restaurar datos eliminados (limitada en este caso).

## Resumen final en pocas palabras

Para eliminar un entorno: selecciona en la lista, haz clic en "Delete", confirma la seguridad, escribe el nombre exacto del entorno, y confirma. El sistema lo elimina en background en unos minutos. Es un proceso irreversible, así que asegúrate de tener backups si necesitas los datos.
