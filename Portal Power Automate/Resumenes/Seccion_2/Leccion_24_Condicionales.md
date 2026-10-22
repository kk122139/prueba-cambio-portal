# 24. Condicionales

## ¿Qué se aprende en esta lección?

Entenderás qué son los condicionales, cómo funcionan, cómo se usan en Power Automate, y por qué son esenciales para tomar decisiones en automatismos.

## Puntos clave explicados

* **Analogía cotidiana**
  - Escenario: quieres salir a pasear.
  - Condición: si NO llueve.
  - Decisión basada en condición.
  - Tomas caminos diferentes según si llueve o no.

* **¿Qué es un condicional?**
  - Bifurcación en el camino.
  - Te lleva por diferentes rutas.
  - Depende de si una condición es verdadera o falsa.
  - Fundamental en programación.
  - Fundamental en Power Automate.

* **Lógica básica**
  - Si condición es VERDADERA: haces una cosa.
  - Si condición es FALSA: haces otra cosa.

* **Ejemplo práctico: tienda online**
  - Contexto: procesar pedidos en tienda online.
  - Objetivo: dar 10% descuento a clientes que gastan más de 100€.

* **Paso 1: establecer condición**
  - Verifica si total del carrito es mayor a 100€.
  - Esta es la condición.

* **Paso 2: tomar decisión**
  - Si total es MAYOR a 100€ (verdadero): aplica 10% descuento.
  - Si total NO es mayor a 100€ (falso): no aplica descuento.

* **Paso 3: ejecutar acción**
  - Verdadero: aplica descuento.
  - Falso: procede sin descuento.

* **Combinación con variables**
  - En el ejemplo se usa variable "total del carrito".
  - Variable almacena el monto.
  - La condición verifica esa variable.
  - La decisión usa el resultado de la condición.

* **Comparadores comunes**
  - Mayor que (>)
  - Menor que (<)
  - Igual a (=)
  - Mayor o igual a (≥)
  - Menor o igual a (≤)
  - No igual a (≠)

* **Importancia del condicional**
  - Permite "inteligencia" en automatismos.
  - Sin condicionales, todos los flujos harían lo mismo.
  - Con condicionales, el flujo se adapta a la situación.

* **Casos de uso típicos**
  - Verificar si un campo está vacío.
  - Comprobar si un monto es válido.
  - Determinar si un usuario tiene permisos.
  - Validar formato de dato.

* **Estructura if-else**
  - If (Si): condición es verdadera.
  - Else (Si no): condición es falsa.
  - Ambas ramas son opcionales en algunos contextos.

* **Anidamiento de condicionales**
  - Puedes tener condicionales dentro de condicionales.
  - Para situaciones más complejas.
  - Requiere más cuidado.

* **Próximos pasos**
  - Cómo crear condicionales en flujos de nube.
  - Cómo crear condicionales en flujos de escritorio.
  - Ejemplos y casos de uso.

## Ejemplo sencillo

Un flujo verifica: si monto del pedido > 100€, entonces aplica descuento 10%; si no, aplica descuento 0%. Usa una condición para "tomar el camino correcto" dependiendo del monto.

## Funciones, palabras clave o elementos importantes

* **Condicional (If)**
  - Estructura que toma decisiones.

* **Condición**
  - Criterio que se verifica (verdadero/falso).

* **Verdadero (True)**
  - Condición se cumple.

* **Falso (False)**
  - Condición no se cumple.

* **Bifurcación**
  - Separación en dos caminos.

* **Rama verdadera**
  - Código ejecutado si es verdadero.

* **Rama falsa**
  - Código ejecutado si es falso.

* **Comparador**
  - Operador que compara dos valores.

* **Operador relacional**
  - Mayor, menor, igual, etc.

* **Lógica booleana**
  - Sistema de verdadero/falso.

* **Decisión**
  - Elegir entre opciones.

* **Flujo de control**
  - Orden de ejecución del código.

* **Inteligencia**
  - Capacidad de adaptarse a situaciones.

* **Validación**
  - Verificar que datos cumplan criterios.

## Resumen final en pocas palabras

Un condicional es una decisión: si una condición es verdadera, haces una cosa; si es falsa, haces otra. Usa comparadores (>, <, =) para verificar condiciones. Permite que el flujo se adapte a diferentes situaciones. Esencial para automatismos inteligentes.
