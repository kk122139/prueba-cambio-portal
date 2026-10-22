# 4. Variables de entorno

## ¿Qué se aprende en esta lección?

Aprenderás cómo usar variables de entorno para permitir que soluciones manejadas tengan valores configurables sin editar la solución misma.

## Puntos clave explicados

* **El problema**
  - Soluciones manejadas no se pueden editar.
  - Pero a veces necesitas valores diferentes.
  - Desarrollo vs Producción tienen valores distintos.
  - ¿Cómo manejar esto?

* **Solución: Variables de entorno**
  - Valores almacenados a nivel entorno.
  - NO dentro de solución.
  - Se referencian desde solución.
  - Se pueden cambiar sin editar solución.

* **Ventaja: soluciones manejadas + flexibilidad**
  - Exportas como manejada.
  - Sin poder de edición.
  - Pero accedes a variables de entorno.
  - Obtienes lo mejor de ambos mundos.

* **Ejemplo práctico**
  - Variable: "URL_API".
  - Desarrollo: URL de testing.
  - Producción: URL real.
  - Misma solución, valores diferentes.

* **Cómo funcionan variables de entorno**

  **Creación:**
  - Crear en entorno.
  - Nombre y tipo.
  - Valor inicial (opcional).

  **Referencia:**
  - Los flujos las referencian.
  - No están dentro solución.
  - Viajan con solución como referencias.

  **Valores por entorno:**
  - Desarrollo: un valor.
  - Test: otro valor.
  - Producción: valor final.
  - Cada entorno su valor.

* **Tipos de variables de entorno**
  - Texto: URL, nombres, etc.
  - Número: límites, umbrales.
  - Boolean: activar/desactivar.
  - Secreto: contraseñas, tokens.

* **Configurar en cada entorno**
  - Desarrollo: crear variable con valor dev.
  - Importar solución en Test.
  - Test: cambiar valor a test.
  - Importar solución en Prod.
  - Prod: cambiar valor a prod.

* **Ventaja en despliegue**
  - Misma solución transportable.
  - No necesitas editar.
  - Solo cambiar variables.
  - Limpio y profesional.

* **Ejemplo: conexión a API**
  - Variable: "APIKey".
  - Desarrollo: clave testing.
  - Producción: clave real.
  - Sin editar flujo.

* **Caso real: empresa**
  1. Desarrollador crea flujo.
  2. Flujo usa variables de entorno.
  3. Exporta como manejada.
  4. Test admin: importa, configura variables.
  5. Prod admin: importa, configura variables.
  6. Sin tocar solución.

* **Buena práctica**
  - Siempre usar variables para configuración.
  - Nunca valores hardcoded.
  - Permite reutilización.
  - Facilita cambios futuros.

## Funciones, palabras clave o elementos importantes

* **Variable de entorno**
  - Valor configurable a nivel entorno.

* **Referencia**
  - Puntero a variable.

* **Hardcoded**
  - Valor fijo dentro código.

* **Configuración**
  - Valores que cambian entre entornos.

* **Flexibilidad**
  - Capacidad de adaptarse.

* **Manejada**
  - Solución sin edición.

* **Tipo de variable**
  - Categoría: texto, número, etc.

* **Secreto**
  - Variable para datos sensibles.

## Resumen final en pocas palabras

Variables de entorno: valores configurables a nivel entorno, no dentro solución. Permiten que soluciones manejadas sean flexibles sin ser editables. Desarrollo, Test y Prod pueden tener valores diferentes. Mejor práctica que valores hardcoded.
