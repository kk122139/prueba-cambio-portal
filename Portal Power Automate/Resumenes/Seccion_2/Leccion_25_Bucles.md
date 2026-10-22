# 25. Bucles

## ¿Qué se aprende en esta lección?

Entenderás qué son los bucles, cómo funcionan, cómo se usan en Power Automate, y por qué son esenciales para procesar listas de datos.

## Puntos clave explicados

* **Analogía de las cartas**
  - Tienes una pila de cartas.
  - Quieres buscar cartas de corazones.
  - Proceso: toma una carta, revísala, toma la siguiente.
  - Repite hasta revisar todas.
  - Este proceso repetitivo es un BUCLE.

* **¿Qué es un bucle?**
  - Estructura que repite una serie de acciones.
  - Se repite varias veces.
  - Hasta que se cumple una condición.
  - Es como un circuito cerrado.
  - Te lleva por el mismo camino una y otra vez.
  - Hasta que decides salir.

* **Importancia del bucle**
  - Sin bucles, tendrías que hacer todo manualmente.
  - Un bucle automatiza la repetición.
  - Esencial para procesar listas de datos.

* **Ejemplo práctico: pedidos**
  - Contexto: procesar lista de pedidos en Power Automate.
  - Objetivo: para cada pedido, si total > 100€, enviar agradecimiento.

* **Paso 1: condición de inicio**
  - Comienza con el primer pedido de la lista.

* **Paso 2: ejecutar acciones**
  - Revisa el total del pedido.
  - Si total > 100€: envía email de agradecimiento.

* **Paso 3: pasar al siguiente**
  - Pasa al siguiente pedido de la lista.

* **Paso 4: condición de salida**
  - Si has llegado al final de la lista: DETÉN el bucle.
  - Si NO: vuelve al paso 2.

* **Paso 5: repetir**
  - El bucle continúa hasta que se cumple la condición de salida.

* **Tipos de bucles**
  - For Each: para cada elemento de una lista.
  - While: mientras se cumpla condición.
  - Do-While: ejecuta al menos una vez, luego verifica.
  - For: repite número específico de veces.

* **For Each (más común en Power Automate)**
  - Itera sobre cada elemento de una colección.
  - No necesitas saber cuántos elementos hay.
  - Se ejecuta automáticamente para cada uno.

* **Componentes de un bucle**
  - Variable de control: qué elemento procesar.
  - Acciones dentro: qué hacer con cada elemento.
  - Condición de salida: cuándo parar.

* **Uso con variables**
  - Dentro del bucle puedes usar variables.
  - Para acumular resultados.
  - Para contar elementos.
  - Para guardar datos procesados.

* **Casos de uso típicos**
  - Procesar lista de clientes: enviar email a cada uno.
  - Procesar lista de archivos: hacer algo con cada archivo.
  - Procesar lista de transacciones: sumar totales.
  - Procesar lista de tareas: marcar como completadas.

* **Ventaja sobre hacer manualmente**
  - Sin bucle: si tienes 1000 pedidos, 1000 acciones manuales.
  - Con bucle: 1 vez configura, procesa automáticamente los 1000.

* **Combinación con condicionales**
  - Dentro del bucle puedes usar condicionales.
  - Ejemplo: para cada pedido (bucle), si monto > 100 (condicional), envía agradecimiento.

* **Anidamiento de bucles**
  - Puedes tener bucles dentro de bucles.
  - Para situaciones complejas.
  - Requiere más cuidado y claridad.

* **Performance**
  - Bucles pueden ser lentos con listas muy grandes.
  - Power Automate tiene límites de ejecución.
  - Para optimización, verás en próximas lecciones.

* **Próximos pasos**
  - Cómo crear bucles en flujos de nube.
  - Cómo crear bucles en flujos de escritorio.
  - Ejemplos y casos de uso.

## Ejemplo sencillo

Un flujo que: (1) para cada archivo en OneDrive (bucle), (2) verifica si es imagen (condicional), (3) si sí, copia a carpeta especial. Procesa automáticamente todos los archivos sin intervención manual.

## Funciones, palabras clave o elementos importantes

* **Bucle (Loop)**
  - Estructura que repite acciones.

* **Iteración**
  - Una ejecución del bucle.

* **For Each**
  - Bucle que procesa cada elemento.

* **Colección**
  - Lista de elementos a procesar.

* **Variable de control**
  - Qué elemento del bucle se procesa.

* **Elemento actual**
  - El elemento que se está procesando ahora.

* **Condición de salida**
  - Cuándo detener el bucle.

* **Contador**
  - Variable que cuenta iteraciones.

* **Acumulador**
  - Variable que suma/recolecta valores.

* **Procesamiento**
  - Hacer algo con cada elemento.

* **Automatización**
  - Ejecutar sin intervención manual.

* **Repetición**
  - Ejecutar múltiples veces.

* **Anidamiento**
  - Bucle dentro de bucle.

* **Eficiencia**
  - Reducir trabajo manual repetitivo.

## Resumen final en pocas palabras

Un bucle es repetir una serie de acciones para cada elemento de una lista. Útil para procesar múltiples elementos sin hacerlo manualmente uno por uno. Combinado con condicionales permite tomar decisiones para cada elemento. Esencial para automatismos que procesan datos en lote.
