# 14. Qué Son los Entornos en Power Automate

## ¿Qué se aprende en esta lección?

Entenderás qué son los entornos en Power Automate, por qué son importantes, cómo se estructura un ciclo de vida profesional con múltiples entornos, y los diferentes tipos de entornos disponibles.

## Puntos clave explicados

* **Importancia de los entornos**
  - La gestión de entornos es crucial en Power Automate.
  - Si eres Citizen Developer, puede interesarte menos, pero se recomienda aprender.
  - Si trabajas profesionalmente, es esencial comprenderlo.

* **¿Qué son los entornos?**
  - Contenedores que separan y almacenan recursos, datos y aplicaciones.
  - Cada entorno es independiente de los demás.
  - Cada entorno tiene su propio conjunto de flujos, conexiones y componentes.
  - Son espacios de trabajo aislados.

* **Característica principal: aislamiento**
  - Cada entorno es independiente.
  - Las aplicaciones, datos y otros recursos no se comparten entre entornos a menos que se configure explícitamente.
  - Lo que haces en un entorno no afecta otro.

* **Característica: seguridad**
  - Los administradores pueden definir permisos específicos.
  - Se controla quién puede ver, editar o administrar recursos.
  - Es útil para proteger datos sensibles.
  - Restringe acceso a aplicaciones en desarrollo.

* **Arquitectura de ciclo de vida típico en empresas**
  - Entorno de desarrollo: donde los desarrolladores crean flujos.
  - Entorno de pruebas: donde se valida que todo funciona.
  - Entorno de formación: para entrenar usuarios sin afectar producción.
  - Entorno de producción: donde están las automatizaciones activas.

* **Flujo de trabajo empresarial**
  - Desarrollo: Citizen Developers o Pro Developers crean flujos en desarrollo.
  - Pruebas: Los flujos se llevan a un entorno de pruebas mediante soluciones.
  - Validación: Usuarios seleccionados (key users) prueban y validan.
  - Producción: Los flujos validados se mueven a producción para usuarios finales.
  - Formación: Entorno separado para capacitar a usuarios.

* **Beneficio del aislamiento**
  - Mientras unos usuarios practican en formación, otros usan producción sin interrupciones.
  - Los desarrolladores pueden trabajar en desarrollo sin afectar producción.
  - Se pueden resolver bugs sin impactar usuarios finales.

* **Tipos de entornos: predeterminados**
  - Se crean automáticamente cuando configuras Power Platform.
  - Destinados para uso general y experimentación.
  - No es muy recomendable trabajar directamente en ellos.
  - A veces se hace por necesidad.

* **Tipos de entornos: producción**
  - Donde se ejecutan aplicaciones y flujos en escenarios del mundo real.
  - Contienen datos operativos cruciales para operaciones diarias.
  - Requieren políticas de respaldo estrictas.
  - Requieren gestión de cambios rigurosa.
  - Generalmente tienen mejor rendimiento que sandbox.

* **Tipos de entornos: pruebas (Trials)**
  - Se crean para pruebas temporales.
  - Duración limitada (aproximadamente 30 días).
  - Ideales para experimentar con nuevas características.
  - Después del período, se eliminan junto con todos sus recursos.

* **Tipos de entornos: sandbox**
  - Diseñados para desarrollo y pruebas.
  - Los más usados en organizaciones profesionales.
  - Permiten trabajar sin afectar producción.
  - Pueden ser restablecidos (reset) a estado limpio.
  - Eliminan todos los datos y personalizaciones cuando se reinician.

* **Tipos de entornos: desarrollo**
  - Específicos para desarrolladores individuales.
  - Los que usaremos durante este curso.
  - Se obtienen principalmente a través de cuentas de desarrollador.
  - Optimizados para desarrollo, no para producción a largo plazo.

* **Limitaciones según licenciamiento**
  - Según el tipo de cuenta y licenciamiento, hay limitaciones en entornos.
  - Cuentas trial y developer solo permiten crear entornos de desarrollo.
  - Las empresas con licencias completas pueden crear otros tipos.

* **Consejo para contextos profesionales**
  - Usarás principalmente entornos sandbox y producción.
  - Los entornos de producción tienen mejor rendimiento que sandbox.
  - Las cuentas de desarrollador solo permiten entornos de desarrollo.
  - Para aprender, los entornos de desarrollo son suficientes.

## Ejemplo sencillo

Una empresa crea flujos en entorno de desarrollo. Los prueba en sandbox. Después de validación, los mueve a producción. Simultáneamente, en entorno de formación, los usuarios nuevos aprenden a usarlos sin interferi producción.

## Funciones, palabras clave o elementos importantes

* **Entorno**
  - Espacio aislado para almacenar y ejecutar flujos y aplicaciones.

* **Contenedor**
  - Espacio que agrupa y separa recursos.

* **Aislamiento**
  - Separación que evita que lo de un entorno afecte otro.

* **Sandbox / Espacio aislado**
  - Entorno seguro para pruebas sin afectar producción.

* **Producción**
  - Entorno real donde operan aplicaciones críticas.

* **Desarrollo**
  - Entorno para crear y experimentar soluciones.

* **Trial / Pruebas**
  - Entorno temporal con duración limitada.

* **Key users**
  - Usuarios seleccionados que validan nuevas soluciones.

* **Reset / Reiniciar**
  - Volver un entorno a estado limpio.

* **Respaldo (Backup)**
  - Copia de seguridad de datos.

* **Ciclo de vida de desarrollo (ALM)**
  - Proceso de gestión desde desarrollo hasta producción.

* **Rendimiento**
  - Velocidad y eficiencia de ejecución.

## Resumen final en pocas palabras

Los entornos son espacios aislados para gestionar flujos y datos. En contexto empresarial, típicamente tienes desarrollo (crear), sandbox/pruebas (validar), formación (entrenar), y producción (usuarios finales). Cada entorno es independiente, permitiendo trabajo paralelo sin interrupciones.
