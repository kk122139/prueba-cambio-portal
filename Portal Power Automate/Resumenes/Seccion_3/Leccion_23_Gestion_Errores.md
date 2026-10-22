# 23. Gestión de Errores

## ¿Qué se aprende en esta lección?

Los flujos se ejecutan desatendidos (sin supervisión). Si fallan, el usuario no se entera automáticamente. La gestión de errores permite capturar problemas, registrarlos y notificar responsables.

## Puntos clave explicados

* **El problema: flujos desatendidos**
  - Los flujos se ejecutan automáticamente sin una persona viendo.
  - Si algo falla (división por cero, conexión rota, etc.), nadie se entera.
  - El fallo sucede en silencio sin notificación.
  - Solo si vas manualmente al historial lo ves (en los últimos 28 días).

* **Impacto de los errores no capturados**
  - Datos no procesados.
  - Procesos incompletos.
  - Inconsistencias en los sistemas.
  - Pérdida de información.
  - Tiempo perdido investigando qué pasó.

* **Solución: gestión de errores**
  - Preparar el flujo para capturar errores cuando ocurran.
  - Registrar qué error ocurrió exactamente.
  - Notificar a un responsable para que tome acciones.
  - Permitir que el flujo continúe o se detenga controladamente.

* **Ejemplo práctico: división**
  - Entrada: dividendo = 10, divisor = 0.
  - División entre cero es matemáticamente imposible.
  - Sin gestión de errores: el flujo falla silenciosamente.
  - Con gestión de errores: captura el error, notifica, y detiene controladamente.

* **Estrategias de gestión de errores**

  **Validación previa:**
  - Validar datos antes de usarlos.
  - Comprobar: ¿el divisor es cero? Si sí, no ejecutar división.
  - Usar condiciones para evitar situaciones de error.

  **Try-Catch (Try-Catch estructura):**
  - En código tradicional, Try intenta algo, Catch captura errores.
  - En Power Automate, usar Scopes con manejadores de errores.
  - Un manejador de errores se ejecuta si algo dentro del Scope falla.

  **Notificación:**
  - Si ocurre un error, enviar email a responsable.
  - Incluir detalles del error: código, mensaje, contexto.
  - El responsable puede investigar y tomar acciones.

  **Logging:**
  - Registrar errores en una base de datos o log.
  - Mantener historial de errores para análisis.
  - Identificar patrones de errores recurrentes.

* **Scopes y manejadores de errores (preview futuro)**
  - Los Scopes vistos anteriormente serán útiles para esto.
  - Se pueden agregar manejadores que capturan errores de un Scope completo.
  - Todo lo que falla dentro del Scope activa el manejador.
  - Esto permitirá gestión centralizada de errores.

* **Importancia en automatización profesional**
  - Un flujo que falla silenciosamente es peor que no tener flujo.
  - Usuarios no se enteran, procesos quedan incompletos.
  - Gestión de errores es lo que separa automatización casual de profesional.

* **Enfoque proactivo vs reactivo**
  - Reactivo: esperar a que falle, investigar después.
  - Proactivo: preparar el flujo para fallos esperados, notificar inmediatamente.
  - Proactivo es mucho mejor en producción.

## Funciones, palabras clave o elementos importantes

* **Error**
  - Situación anormal que previene que la acción se ejecute correctamente.

* **Flujo desatendido**
  - Flujo que se ejecuta sin supervisión humana.

* **Capturar error**
  - Detectar cuando algo falla y reaccionar.

* **Manejador de errores**
  - Bloque de código que se ejecuta cuando ocurre un error.

* **Try-Catch**
  - Patrón donde Try intenta algo y Catch captura errores.

* **Scope**
  - Contenedor que puede tener manejadores de errores.

* **Notificación**
  - Envío de alerta cuando ocurre un error.

* **Logging**
  - Registro de errores para análisis posterior.

* **Validación**
  - Comprobación previa para evitar errores.

* **Código de error**
  - Número que identifica el tipo de error.

* **Mensaje de error**
  - Texto descriptivo de qué salió mal.

* **Condición**
  - Verificación para evitar situaciones de error.

## Resumen final en pocas palabras

Los flujos se ejecutan desatendidos sin notificación automática de errores. La gestión de errores captura problemas, los registra y notifica responsables. Usar validaciones previas, Try-Catch con Scopes, y notificaciones por email permite que flujos sean robustos y profesionales. Es la diferencia entre automatización casual y confiable.
