# 17. Control - Terminar Flujo

## ¿Qué se aprende en esta lección?

La acción Terminate permite detener un flujo de forma controlada y decidida. Es útil para evitar que el flujo continúe ejecutando acciones cuando detecta una situación que lo justifica.

## Puntos clave explicados

* **Qué es Terminate**
  - Una acción de control que finaliza la ejecución del flujo inmediatamente.
  - Detiene el flujo de forma deliberada, no por error.
  - Es diferente a que el flujo falle accidentalmente.

* **Para qué sirve**
  - Validar condiciones antes de continuar.
  - Detener si los datos no son válidos.
  - Evitar ejecutar acciones innecesarias después de detectar un problema.
  - Importante en flujos desatendidos donde no hay supervisión manual.

* **Estados de terminación disponibles**

  **Succeeded:**
  - Termina el flujo indicando que fue exitoso.
  - Se usa cuando la condición de parada es normal (no es error).
  - Ejemplo: "He procesado todos los elementos, detienen aquí".

  **Failed:**
  - Termina el flujo indicando fallo.
  - Permite especificar un código de error.
  - Permite especificar un mensaje de error descriptivo.
  - Se usa cuando detectas una condición de error legítimo.
  - Ejemplo: "El usuario no es mayor de edad, no puedo continuar".

  **Cancelled:**
  - Termina el flujo indicando que fue cancelado.
  - No es un error, es una cancelación deliberada.
  - Se usa cuando una validación no se cumple pero no es "error".
  - Ejemplo: "El usuario no cumple requisitos, cancelo la operación".

* **Ejemplo práctico: validación de edad**
  - Condición: si edad < 18.
  - Si es verdadero: Terminate con estado Cancelled.
  - Flujo termina sin continuar.
  - En el historial se ve como "Cancelled".

* **Por qué es importante en flujos desatendidos**
  - Los flujos se ejecutan sin supervisión (sin una persona viendo).
  - Si el flujo continúa con datos inválidos, puede causar problemas.
  - Detener temprano previene errores posteriores.
  - Es mejor terminar controladamente que fallar después.

* **Diferencia entre Terminate y deixar que el flujo continúe**
  - Sin Terminate: el flujo continúa aunque detectes un problema.
  - Con Terminate: el flujo para inmediatamente.
  - Terminate es más seguro en automatización profesional.

* **Mensajes en la terminación**
  - Cuando terminas con "Failed", puedes incluir un código de error.
  - También puedes incluir un mensaje descriptivo.
  - Estos datos aparecen en el historial de ejecuciones.
  - Facilitan debugging posterior.

* **Ubicación de Terminate en el flujo**
  - Típicamente dentro de una rama false de una condición.
  - También puede estar dentro de un switch como fallback.
  - Colocado donde detectas una situación que justifica parar.

## Funciones, palabras clave o elementos importantes

* **Terminate**
  - Acción que detiene el flujo de forma controlada.

* **Succeeded**
  - Estado que indica terminación exitosa.

* **Failed**
  - Estado que indica terminación por error.

* **Cancelled**
  - Estado que indica terminación por cancelación.

* **Código de error**
  - Número que identifica el tipo de error.

* **Mensaje de error**
  - Texto descriptivo del error ocurrido.

* **Validación**
  - Comprobación de si datos cumplen requisitos.

* **Flujo desatendido**
  - Flujo que se ejecuta sin supervisión humana.

* **Ejecución controlada**
  - Parada deliberada en lugar de fallo accidental.

* **Historial de ejecuciones**
  - Registro donde aparece el estado de terminación.

## Resumen final en pocas palabras

Terminate detiene el flujo de forma deliberada con un estado específico: Succeeded (éxito), Failed (error), o Cancelled (cancelado). Es crítico en flujos desatendidos para validar condiciones y evitar que el flujo continúe con datos inválidos. Incluir Terminate después de validaciones es una buena práctica.
