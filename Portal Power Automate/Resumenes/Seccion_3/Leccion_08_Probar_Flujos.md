# 08. Probar los Flujos

## ¿Qué se aprende en esta lección?

Aprenderás cómo probar tus flujos dentro de Power Automate, cómo ejecutarlos manualmente, cómo revisar los resultados, y cómo usar ejecuciones previas para testing más eficiente.

## Puntos clave explicados

* **Botón de prueba en el portal**
  - Ubicado en la parte superior del diseñador
  - Opción "Test" disponible
  - Permite ejecutar flujo para verificar funcionamiento
  - Esencial antes de desplegar a producción

* **Testing de flujos manuales/instantáneos**
  - Selecciona "Ejecutar manualmente" (Run manually)
  - Informa los parámetros requeridos
  - Ejecuta el flujo
  - Observa el resultado

* **Testing de flujos programados**
  - Después de la primera ejecución: aparece opción "Automático"
  - Inicialmente deshabilitada (sin ejecuciones previas)
  - Una vez ejecutado, se habilita
  - Puedes usar ejecuciones previas para testing

* **Alternativa: Usar ejecuciones previas**
  - Si flujo tiene trigger de evento (email, archivo, etc.)
  - Primera vez: ejecuta manualmente
  - Flujo registra los datos del evento
  - Luego: puedes reusar esa ejecución para testing
  - Selecciona ejecución previa
  - Testing más eficiente sin repetir el evento

* **Ventajas de usar ejecuciones previas**
  - No necesitas repetir evento cada vez
  - Ejemplo: no necesitas enviar nuevo email cada prueba
  - Ejemplo: no necesitas crear nuevo archivo cada prueba
  - Ahorra tiempo en testing
  - Permite probar cambios rápidamente

* **Revisión de resultados de ejecución**
  - Muestra estado general: exitoso o fallido
  - Tiempo total de ejecución
  - Desglose de tiempo por acción
  - Puedes expandir cada acción

* **Análisis detallado de acciones**
  - Click en acción para ver detalles
  - Muestra input: datos que entran
  - Muestra output: datos que salen
  - Muestra estado: exitosa o fallida
  - Útil para debug de problemas

* **Entorno de testing**
  - Importante: estás en entorno de desarrollo
  - Cambios no afectan a producción
  - Puedes probar sin miedo a romper nada
  - Entorno seguro para experimentación

* **Mejora continua del flujo**
  - Prueba el flujo
  - Si hay errores, corrige
  - Vuelve a probar
  - Repite hasta que funcione perfecto
  - Recién entonces pasa a producción

* **Ejemplo de debugging**
  - Flujo falla al procesar variable
  - Expandes la acción problemática
  - Ves que el input es vacío
  - Identificas que variable no se asignó correctamente
  - Corriges la asignación
  - Vuelves a probar
  - Flujo ahora funciona

* **Historial de ejecuciones**
  - Power Automate mantiene historial
  - Puedes ver todas las ejecuciones
  - Útil para revisar problemas pasados
  - Limited a últimas ejecuciones

* **Entornos de testing recomendados**
  - Siempre prueba en desarrollo
  - Antes de pasar a producción
  - Mejor práctica profesional
  - Evita problemas en datos reales

* **Testing de triggers automáticos**
  - Primera ejecución: realizar acción que dispara
  - Ejemplo: envía email si es trigger de email
  - Flujo se ejecuta con datos reales
  - Tienes registro de esa ejecución
  - Reutiliza esa ejecución para testing futuro

## Ejemplo sencillo

Creas flujo procesamiento email. Primera prueba: selecciona "Ejecutar manualmente" e ingresas datos. Flujo se ejecuta correctamente. Luego cambias algo. Segunda prueba: ya no necesitas ejecutar manualmente, seleccionas "Usar ejecución previa" de la primera prueba. Flujo usa mismos datos automáticamente.

## Funciones, palabras clave o elementos importantes

* **Botón de prueba**
  - Opción para ejecutar flujo manualmente

* **Ejecutar manualmente**
  - Ingresa parámetros y ejecuta

* **Ejecución previa**
  - Registros de ejecuciones pasadas

* **Automático (testing)**
  - Usa ejecuciones previas para testing

* **Input**
  - Datos que entran a una acción

* **Output**
  - Datos que salen de una acción

* **Desglose de tiempo**
  - Tiempo que toma cada acción

* **Debugging**
  - Encontrar y corregir errores

* **Status**
  - Estado de ejecución (exitoso/fallido)

* **Entorno de desarrollo**
  - Espacio seguro para testing

## Resumen final en pocas palabras

Para probar flujos: usa botón "Test" en la parte superior. Ejecuta manualmente ingresando parámetros. Revisar resultados detallados expandiendo acciones. Para triggers de eventos, reutiliza ejecuciones previas para testing eficiente sin repetir eventos. Siempre prueba en desarrollo antes de producción.
