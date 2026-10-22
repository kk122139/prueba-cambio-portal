# 21. Creación de Publicadores y Soluciones

## ¿Qué se aprende en esta lección?

Entenderás cómo crear publicadores personalizados y soluciones en Power Automate, comprendiendo la importancia de la organización y cómo estructurar tu trabajo de manera profesional.

## Puntos clave explicados

* **Importancia del contexto de entorno**
  - Siempre debes asegurarte de estar en el entorno correcto.
  - Se verifica en la parte superior del portal.
  - Es criticalmente importante no crear cosas en el entorno equivocado.

* **Acceso a secciones de soluciones**
  - En el portal de Power Automate: Make.powerautomate.com.
  - Selecciona tu entorno (ej: "Mi Desarrollo").
  - Ve a la sección "Solutions" (Soluciones).

* **Soluciones predefinidas**
  - Cada entorno tiene soluciones predefinidas creadas automáticamente.
  - Todas son de Microsoft.
  - Tienen prefijo "MSDN" identificado al publicador Microsoft.
  - No debes trabajar directamente sobre estas.

* **Crear un nuevo publicador**
  - Ve a la sección "Publishers" (Publicadores).
  - Busca el botón "New Publisher".
  - Rellena los datos del publicador.

* **Campos del publicador**
  - Display Name: nombre que se muestra en todas las pantallas.
  - Name: identificador interno (usualmente igual a Display Name).
  - Prefix: código corto que se añade a todos los objetos creados.
  - Ejemplo: prefix "DSC" genera objetos como "DSC_objeto".

* **Ejemplo de prefijo**
  - El instructor usó "DSC" como prefijo.
  - Muestra cómo se verá: "DSC_Objeto".
  - En empresas, el prefijo es parte del nombre de la empresa.

* **Recomendación profesional**
  - En contexto empresarial, el publicador es el nombre de la empresa.
  - El prefijo se basa en el nombre de la empresa.
  - Ejemplo: empresa "ACME" → publicador "ACME" con prefijo "acme".
  - Permite diferenciar soluciones de múltiples proveedores.

* **Beneficio de la identificación**
  - Cuando un cliente usa múltiples proveedores de soluciones.
  - Se puede ver fácilmente qué proveedor hizo qué.
  - Facilita la auditoría y el seguimiento.

* **Crear una nueva solución**
  - Ve a la sección "Solutions".
  - Haz clic en "New Solution" (Nueva solución).
  - Asigna un nombre descriptivo.
  - Ejemplo: "Primeros Ejemplos".

* **Campos de la solución**
  - Display Name: nombre legible de la solución.
  - Name: identificador interno (usualmente junta el display name).
  - Publisher: selecciona el publicador creado.
  - Version: comienza típicamente en 1.0.

* **Propósito de la solución**
  - Contenedor para todos tus automatismos.
  - Agrupa objetos relacionados con un proyecto específico.
  - Facilita movimiento entre entornos (desarrollo → pruebas → producción).

* **Objetos dentro de la solución**
  - Flujos de trabajo.
  - Tablas de Dataverse.
  - Conectores.
  - Otros componentes necesarios para funcionar.

* **Advertencia importante: orden de trabajo**
  - POSIBLE pero NO RECOMENDADO: crear flujos sin solución, luego añadirlos.
  - RECOMENDADO: crear la solución primero, luego trabajar dentro de ella.
  - Razón: asigna automáticamente el prefijo correcto y nombre profesional.

* **Riesgo de desorden**
  - Si creas flujos fuera de solución y luego los añades.
  - Pueden no tener el prefijo correcto.
  - Afecta movimiento entre entornos (despliegues).
  - Causa problemas en el ciclo de vida del automatismo.

* **Mejor práctica**
  - Crear solución con nombre del proyecto.
  - Ejemplo: "Integraciones", "Reportes", "Automatización RH".
  - Trabajar DENTRO de esa solución.
  - Mantiene todo organizado y profesional desde el inicio.

* **Estructura recomendada**
  - Publicador: nombre de tu empresa/equipo.
  - Solución: nombre del proyecto específico.
  - Dentro de solución: crear todos los automatismos.

## Ejemplo sencillo

Un desarrollador crea un publicador llamado "MiEmpresa" con prefijo "memp". Luego crea una solución "Integraciones_CRM" versión 1.0. Dentro de ella, crea un flujo que automáticamente se llamará "memp_FlujoCRM" con el prefijo correcto y asociado al publicador.

## Funciones, palabras clave o elementos importantes

* **Publicador (Publisher)**
  - Entidad que define características de una solución.

* **Prefijo**
  - Código corto añadido a todos los componentes del publicador.

* **Solución (Solution)**
  - Contenedor para agrupar y transportar automatismos.

* **Display Name**
  - Nombre visible en la interfaz.

* **Name**
  - Identificador único interno.

* **Componentes**
  - Flujos, tablas, conectores dentro de una solución.

* **Contexto de entorno**
  - Asegurar estar en el entorno correcto antes de crear.

* **Ciclo de vida**
  - Proceso de desarrollo → pruebas → producción.

* **Despliegue**
  - Movimiento de soluciones entre entornos.

* **Prefijo correcto**
  - Asignado automáticamente al crear dentro de la solución.

* **Estructura profesional**
  - Organización ordenada desde el inicio.

## Resumen final en pocas palabras

Crea un publicador (con nombre y prefijo) y luego una solución dentro de ese publicador. Siempre trabaja dentro de soluciones, no fuera, para mantener prefijos correctos y estructura profesional. Esto es esencial para despliegues ordenados entre entornos.
