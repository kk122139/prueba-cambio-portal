# 18. Administración de Entornos

## ¿Qué se aprende en esta lección?

Entenderás cómo administrar un entorno específico una vez creado, cómo configurar su URL, cómo acceder a opciones de configuración avanzadas, y qué son los usuarios de aplicación.

## Puntos clave explicados

* **Acceso a la administración de un entorno**
  - Desde la lista de entornos, haz clic en el nombre del entorno.
  - Se abre la página de administración de ese entorno específico.

* **Información general del entorno**
  - Se muestran detalles del entorno:
    - URL asignada
    - Organization ID (identificador único)
    - Tipo de cuenta
    - Región donde está alojado

* **URL del entorno**
  - El sistema asigna una URL con nombre aleatorio.
  - Formato típico: [nombre-random].crm4.dynamics.com
  - El número (4) indica la región (4 = Europa, otros números = otras regiones)
  - Puedes cambiar el nombre personalizado de la URL.

* **Cambiar el nombre de la URL**
  - Ve al campo de URL.
  - Puedes editar el nombre personalizado.
  - Ej: cambiar a "udemy-deb.crm4.dynamics.com"
  - El dominio siempre incluirá "crm" seguido de región y "dynamics.com"

* **Importancia de un buen nombre de URL**
  - Hace más fácil identificar el entorno.
  - Si todos los entornos se llaman "crm4.dynamics.com" + números, es confuso.
  - Un nombre descriptivo ayuda a saber si es Producción, Desarrollo, etc.

* **Validación del nombre de URL**
  - El sistema valida que el nombre sea único y válido.
  - Esto puede tardar unos momentos.
  - Si el nombre está disponible, se confirma.

* **Organization ID**
  - ID único del entorno.
  - Necesario para identificación técnica.
  - No se cambia normalmente.

* **Número de región en la URL**
  - Depende de dónde instanciaste el entorno.
  - Europa = normalmente "4"
  - Otras regiones = otros números (2, 6, 8, etc.)
  - No es configurable; es asignado al crear.

* **Acceso a Settings / Configuración**
  - Haz clic en "Settings" para acceder a opciones avanzadas.
  - Aquí hay muchísimas opciones de configuración.

* **Opciones en Settings**
  - Configuración de producto
  - Configuración de tema
  - Gestión de usuarios
  - Comportamiento ante actualizaciones y Waves
  - Opciones de email
  - Y muchas otras opciones administrativas

* **Actualización y Waves**
  - Power Platform es SaaS (Software as a Service).
  - Recibe actualizaciones constantes.
  - Los "Waves" son lanzamientos de actualizaciones.
  - Puedes configurar cuándo recibes estas actualizaciones.

* **Usuarios de aplicación**
  - Sección importante: "Application Users"
  - Identidades especiales para automatizaciones.
  - Se usan en contextos profesionales y DevOps.
  - Se verán más adelante en temas de DevOps.

* **Nota sobre administración**
  - Como creador de automatizaciones, raramente entrarás aquí.
  - Los administradores de Power Platform gestionan estos detalles.
  - Equipos dedicados manejan administración y arquitectura.

* **Gestión de usuarios estándar**
  - Sección "Users" para gestionar usuarios que acceden al entorno.
  - Controla quién puede ver Power Apps y Power Automate.
  - Permite compartir automatizaciones con otros usuarios.

## Ejemplo sencillo

Un administrador abre un entorno llamado "Udemy Desarrollo", ve que tiene URL "random.crm4.dynamics.com", la cambia a "udemy-deb.crm4.dynamics.com", accede a Settings para configurar opciones avanzadas, y gestiona usuarios si es necesario.

## Funciones, palabras clave o elementos importantes

* **Administración de entorno**
  - Gestión de opciones y configuraciones específicas de un entorno.

* **URL del entorno**
  - Dirección web única para acceder al entorno.

* **Dominio personalizado**
  - Nombre distintivo para la URL del entorno.

* **CRM**
  - Sistema de gestión de relaciones con clientes (en este contexto, es parte de la URL).

* **Dynamics.com**
  - Plataforma de Microsoft para soluciones empresariales.

* **Organization ID**
  - Identificador único del entorno.

* **Settings / Configuración**
  - Opciones avanzadas de administración.

* **Waves**
  - Lanzamientos de actualizaciones en SaaS.

* **SaaS (Software as a Service)**
  - Software en línea entregado como servicio.

* **Application Users / Usuarios de aplicación**
  - Identidades especiales para automatizaciones y procesos.

* **Permisos de usuario**
  - Derechos para acceder y modificar recursos.

* **Validación**
  - Comprobación de que un valor es válido.

* **Tema (Theme)**
  - Apariencia visual del entorno.

* **Actualización**
  - Mejoras y cambios de software.

## Resumen final en pocas palabras

Para administrar un entorno: entra haciendo clic en su nombre. Verás URL, Organization ID, y región. Puedes cambiar el nombre personalizado de la URL a algo descriptivo. Ve a Settings para opciones avanzadas (tema, actualizaciones, usuarios). La mayoría son tareas administrativas que normalmente hace el administrador, no el creador de flujos.
