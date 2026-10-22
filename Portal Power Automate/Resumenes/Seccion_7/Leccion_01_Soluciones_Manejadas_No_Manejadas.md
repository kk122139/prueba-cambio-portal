# 1. Soluciones manejadas y no manejadas

## ¿Qué se aprende en esta lección?

Aprenderás la diferencia fundamental entre soluciones manejadas y no manejadas en Power Platform, cuándo usar cada una y cómo afectan al ciclo de vida de desarrollo.

## Puntos clave explicados

* **Qué son las soluciones**
  - Contenedores de componentes en Power Platform.
  - Se usan para organizar y distribuir elementos.
  - Pueden ser manejadas o no manejadas.
  - Fundamentales para gestión de aplicaciones.

* **Soluciones no manejadas: propósito**
  - Diseñadas para entornos de desarrollo.
  - Ideales para fase de diseño y desarrollo.
  - Permiten cambios frecuentes y libres.
  - Control total sobre componentes.

* **Características de soluciones no manejadas**

  **Flexibilidad máxima:**
  - Edición directa de todos componentes.
  - Sin restricciones en modificaciones.
  - Los desarrolladores controlan todo.

  **Control total:**
  - Responsabilidad completa del desarrollador.
  - Libertad para hacer cambios.
  - Ideal para experimentación.

  **No recomendadas para producción:**
  - No se recomiendan desplegar directamente a prod.
  - Riesgos de cambios no controlados.
  - Pueden afectar estabilidad del sistema.

* **Soluciones manejadas: propósito**
  - Diseñadas para distribución y despliegue.
  - Se usan en entornos de prueba y producción.
  - Producto final del desarrollo.
  - Implementan funcionalidad sin cambios directos.

* **Características de soluciones manejadas**

  **Protección de componentes:**
  - Nivel de protección para componentes.
  - Impide cambios directos de usuarios.
  - Protege integridad de solución.

  **Gestión de versiones:**
  - Facilita actualización controlada.
  - Nueva versión reemplaza anterior.
  - Predictible y controlado.

  **Desinstalación limpia:**
  - Al desinstalar, se elimina completamente.
  - Incluye todos componentes.
  - Mantiene entorno limpio y ordenado.

* **Ciclo de vida típico**
  1. Desarrollo: solución no manejada.
  2. Cambios frecuentes: flexible.
  3. Completado: exportar como manejada.
  4. Despliegue: llevar manejada a prod.
  5. Producción: mantener integridad.

* **Comparación directa**

  **No manejadas:**
  - Desarrollo → máxima flexibilidad.
  - Cambios sin restricciones.
  - Control absoluto.
  - Riesgo en producción.

  **Manejadas:**
  - Producción → máxima seguridad.
  - Cambios controlados.
  - Protección de integridad.
  - Ideal para distribución.

* **¿Puedo usar no manejada en producción?**
  - Sí, técnicamente es posible.
  - NO es recomendación.
  - Buena práctica: siempre manejada.
  - Reduce riesgos significativamente.

* **Recomendación profesional**
  - Desarrollo: soluciones no manejadas.
  - Test: soluciones manejadas.
  - Producción: soluciones manejadas.
  - Siempre mejor: usar manejadas.

* **Impacto en ciclo de vida**
  - Flexibilidad en dev.
  - Seguridad en producción.
  - Ambas tienen su lugar.
  - Usar correctamente = éxito.

## Funciones, palabras clave o elementos importantes

* **Solución manejada (Managed)**
  - Para distribución y producción.

* **Solución no manejada (Unmanaged)**
  - Para desarrollo y cambios.

* **Componente**
  - Elemento dentro solución.

* **Protección**
  - Impedir cambios no autorizados.

* **Integridad**
  - Que funcione correctamente.

* **Versión**
  - Iteración de solución.

* **Despliegue**
  - Pasar a otro entorno.

* **Desarrollo**
  - Crear y diseñar.

* **Producción**
  - Ambiente de usuarios finales.

* **Ciclo de vida**
  - Fases desde desarrollo a prod.

## Resumen final en pocas palabras

Soluciones no manejadas: para desarrollo, máxima flexibilidad, cambios sin restricciones. Soluciones manejadas: para producción, máxima seguridad, protección de componentes. Buena práctica: siempre usar manejadas en test y producción.
