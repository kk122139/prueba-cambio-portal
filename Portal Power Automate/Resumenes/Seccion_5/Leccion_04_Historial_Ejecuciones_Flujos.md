# 4. Historial de ejecuciones de los flujos

## ¿Qué se aprende en esta lección?

Aprenderás a usar el historial de ejecuciones para monitorear si tus flujos funcionan correctamente, detectar errores, analizar tiempos de ejecución y optimizar rendimiento.

## Puntos clave explicados

* **Qué es el historial de ejecuciones**
  - Vista de todas las veces que se ejecutó tu flujo.
  - Muestra fecha, hora, duración y resultado.
  - Herramienta esencial para monitoreo.
  - Uno de los aspectos más útiles de Power Automate.

* **Utilidad principal**
  - Saber si tus flujos están funcionando correctamente.
  - Cuánto tarda en ejecutarse cada flujo.
  - Detectar rápidamente errores y fallos.
  - Monitoreo continuo del estado.

* **Limitación: 28 días**
  - El historial de ejecuciones guarda últimos 28 días.
  - Por temas de GDPR y almacenamiento.
  - Microsoft no puede mantener más en servidores.
  - Si necesitas más: debes descargar y guardar tú.

* **Estructura del historial**
  - Muestra columnas principales:
    - Fecha/hora de ejecución.
    - Duración de la ejecución.
    - Resultado final (succeeded, failed, etc.).

* **Estados posibles de una ejecución**

  **Succeeded:**
  - Flujo se ejecutó correctamente.
  - Completó sin errores.
  - Lanzado desde trigger o test.
  - Indica: todo funcionó bien.

  **Failed:**
  - Flujo encontró un error durante ejecución.
  - No completó correctamente.
  - Algo salió mal en algún paso.
  - Requiere investigación.

  **Cancelled:**
  - Flujo fue cancelado manualmente.
  - Se detuvo antes de terminar.
  - Usuario intervino.

  **Running:**
  - Flujo aún se está ejecutando.
  - No ha terminado aún.
  - Especialmente en bucles largos.

* **Lectura del historial**
  - Cada fila es una ejecución.
  - Escaneas desde arriba para ver ejecuciones recientes.
  - Buscas patrón: dónde empezaron los errores.
  - Ejemplo: hace 2 horas exitosa, hace 1 hora falló.

* **Ejemplo de análisis**
  - Registro 1: hace 2 horas, 176 ms, Succeeded.
  - Registro 2: hace 1 minuto, falló.
  - Conclusión: algo cambió entre esas dos ejecuciones.
  - Necesita investigación del cambio.

* **Investigar una ejecución específica**
  - Click en una fila del historial.
  - Se abre vista detallada de esa ejecución.
  - Muestra cada acción del flujo.
  - Información: duración de cada acción, inputs, outputs.
  - Exactitud: dónde falló (si falló).

* **Beneficio: debugging rápido**
  - Identifica exactamente qué acción falló.
  - Ve los datos que estaba procesando.
  - Entiende el contexto del error.
  - Soluciona mucho más rápido.

* **Análisis de rendimiento**
  - Puedes ver tiempos de ejecución.
  - Identifica acciones que tardan mucho.
  - Optimiza cuellos de botella.
  - Mejora eficiencia general del flujo.

* **Vista "Todas las ejecuciones"**
  - Click en "All executions" o "Todas las ejecuciones".
  - Muestra todo el historial completo.
  - Se va cargando conforme scrolleas.
  - En flujos con muchas ejecuciones, puede ser larga.

* **Descargar historial**
  - Botón para descargar como CSV.
  - Archivo con todas las ejecuciones.
  - Si necesitas más de 28 días, descarga antes de que se borren.
  - Tú responsable de mantener archivos antiguos.
  - Importa a tu sistema de almacenamiento.

* **Flujos abiertos/colgados**
  - Algunas veces un flujo se queda abierto.
  - Ejemplo: bucle que no termina.
  - Opción para cancelar todos los flujos abiertos.
  - Evita que se queden colgados indefinidamente.

* **Filtro por estado**
  - Desplegable para filtrar por estado.
  - Opciones: Succeeded, Failed, Cancelled, Running, etc.
  - Útil cuando tienes muchas ejecuciones.
  - Busca rápidamente "mostrar solo los que fallaron".

* **Casos de uso del filtro**
  - Listar solo fallos para investigar.
  - Ver cuántas ejecuciones exitosas hay.
  - Filtrar ejecuciones en ejecución para cancelar.
  - Análisis de tasa de éxito del flujo.

* **Monitoreo continuo**
  - Revisa regularmente el historial.
  - Detecta patrones de fallo temprano.
  - Permite intervención proactiva.
  - Evita que problemas se escalen.

* **Información disponible por ejecución**
  - Timestamp exacto de inicio/fin.
  - Duración total.
  - Duración de cada acción.
  - Estado de cada paso.
  - Inputs y outputs de acciones.
  - Mensajes de error (si los hay).

## Funciones, palabras clave o elementos importantes

* **Historial de ejecuciones**
  - Registro de todas las veces que se ejecutó el flujo.

* **Succeeded**
  - Ejecución exitosa sin errores.

* **Failed**
  - Ejecución que encontró un error.

* **Cancelled**
  - Ejecución que fue cancelada.

* **Running**
  - Ejecución que aún se está ejecutando.

* **Duración**
  - Tiempo que tardó la ejecución.

* **Debugging**
  - Proceso de encontrar y resolver errores.

* **Cuello de botella**
  - Acción o punto que ralentiza el flujo.

* **Rendimiento**
  - Eficiencia y velocidad de ejecución.

* **Filtro**
  - Herramienta para buscar ejecuciones específicas.

* **CSV**
  - Formato de archivo para datos tabulares.

* **GDPR**
  - Regulación que limita almacenamiento de datos.

* **Optimización**
  - Mejora de eficiencia.

* **Monitoreo**
  - Seguimiento continuo del estado.

* **Detección de errores**
  - Identificación de problemas rápidamente.

## Resumen final en pocas palabras

El historial de ejecuciones muestra todas las veces que se ejecutó tu flujo (últimos 28 días). Indica fecha, duración y resultado (Succeeded/Failed). Click en una ejecución ve detalles (qué acción falló, tiempos). Filtrar por estado para encontrar problemas rápido. Descarga como CSV si necesitas más de 28 días.
