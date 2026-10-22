# 07. Flujos Programados

## ¿Qué se aprende en esta lección?

Aprenderás cómo crear y configurar flujos que se ejecutan automáticamente en intervalos de tiempo específicos, desde cada minuto hasta patrones complejos de días y horas.

## Puntos clave explicados

* **¿Qué es un flujo programado?**
  - Flujo que se ejecuta cada X tiempo
  - Se ejecuta automáticamente sin intervención
  - Pueden configurarse diferentes frecuencias
  - Ejemplo: cada minuto, cada hora, específicos días

* **Casos de uso comunes**
  - Reportes automáticos cada lunes
  - Sincronización de datos cada hora
  - Limpieza de datos cada noche
  - Cualquier tarea repetitiva programada

* **Creación desde solución (recomendado)**
  - Recomendable crear desde la solución
  - No crear directamente en portal principal
  - Razón: vincula flujo a la solución automáticamente
  - Permite mover flujo entre entornos sin problemas
  - Paso: Solución → Nuevo → Automatismos → Flujos de nube → Schedule (Programado)

* **Creación desde portal (alternativa)**
  - También puedes crear desde "Nuevo flujo"
  - Menos recomendado porque no vincula a solución
  - Deberás añadirlo a solución después
  - Causa problemas con prefijos y despliegues

* **Configuración del flujo programado**
  - Nombre del flujo: ej. "Flujo programado"
  - Fecha de inicio: cuándo comienza la ejecución
  - Hora de inicio: qué hora del día
  - Frecuencia: cada minuto, hora, día, semana, mes

* **Opciones de frecuencia básicas**
  - Cada minuto
  - Cada hora
  - Cada día
  - Cada semana
  - Cada mes

* **Configuración avanzada de frecuencia**
  - Si seleccionas semanal: especifica días de semana
  - Lunes, martes, miércoles, jueves, viernes
  - Sábado, domingo (puedes excluir fin de semana)
  - Ejemplo: lunes a viernes solo

* **Configuración de horas específicas**
  - Puedes especificar horas concretas
  - Ejemplo: ejecutar a las 6, 10 y 17
  - Permite múltiples ejecuciones al día
  - A horas específicas solamente

* **Configuración de minutos específicos**
  - Puedes especificar minutos exactos
  - Ejemplo: ejecutar a las 17:30
  - Combina horas y minutos

* **Zona horaria**
  - Importante configurar zona horaria correcta
  - Se ejecuta respecto a tu zona horaria
  - Ejemplo: París, Madrid, Amsterdam para Europa
  - Diferentes regiones tienen diferentes opciones

* **Opciones avanzadas de configuración**
  - Expandir "Advanced options"
  - Más configuraciones disponibles
  - Timezone configuración más detallada
  - Otras opciones según necesidad

* **Ejemplo de configuración compleja**
  - Frecuencia: semanal
  - Días: lunes a viernes
  - Horas: 6, 10, 17
  - Minutos: 30
  - Resultado: se ejecuta L-V a las 6:30, 10:30, 17:30
  - Flexible según necesidad

* **Diferencia entre crear en solución vs portal**
  - En solución: flujo vinculado desde inicio
  - En portal: flujo desvinculado, hay que añadirlo después
  - Crear en solución es mejor práctica
  - Evita problemas con movimiento entre entornos

* **Alternativas de ubicación de creación**
  - Opción 1: Solución → Nuevo → Automatismos
  - Opción 2: Portal → Nuevo flujo
  - Opción 1 es mejor profesional

## Ejemplo sencillo

Creas flujo para enviar reporte cada semana: configuras "Programado", nombre "Reporte Semanal", inicios lunes a las 8:00 AM, frecuencia semanal, zona horaria Madrid. Resultado: cada lunes a las 8:00 AM se ejecuta automáticamente sin intervención.

## Funciones, palabras clave o elementos importantes

* **Flujo programado**
  - Flujo que se ejecuta en intervalos de tiempo

* **Frecuencia**
  - Patrón de repetición (minuto, hora, día, etc.)

* **Zona horaria**
  - Región geográfica que determina hora de ejecución

* **Días de semana**
  - Selección de qué días ejecutar

* **Hora específica**
  - Momento del día para ejecutar

* **Minuto específico**
  - Segundo exacto dentro de la hora

* **Intervalo**
  - Espacio de tiempo entre ejecuciones

* **Recurrencia**
  - Patrón repetitivo de ejecución

* **Trigger de horario**
  - Desencadenador basado en tiempo

* **Automatismo**
  - Ejecución sin intervención manual

## Resumen final en pocas palabras

Flujos programados se ejecutan automáticamente en intervalos de tiempo configurables. Puedes especificar frecuencia (minuto, hora, día, semana, mes), días de la semana, horas y minutos específicos, y zona horaria. Se recomienda crearlos desde la solución para mejor gestión. Ideales para reportes, sincronizaciones y tareas repetitivas.
