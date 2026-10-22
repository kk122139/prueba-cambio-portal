# 22. Gestión de Conexiones

## ¿Qué se aprende en esta lección?

Las conexiones son las credenciales que permiten a Power Automate acceder a aplicaciones externas como Excel, Outlook, OneDrive, SharePoint, etc. Son críticas para trabajar con sistemas externos.

## Puntos clave explicados

* **Qué es una conexión**
  - Un mecanismo de autenticación hacia un servicio externo.
  - Permite que Power Automate acceda a una aplicación con permisos específicos.
  - Almacena las credenciales de forma segura.
  - No necesitas ingresar credenciales en cada acción.

* **Para qué sirven**
  - Acceder a Excel Online: necesitas conexión a Excel.
  - Enviar emails: necesitas conexión a Outlook.
  - Acceder a archivos: necesitas conexión a OneDrive.
  - Trabajar con SharePoint: necesitas conexión a SharePoint.
  - Cualquier acción con servicio externo requiere conexión.

* **Dónde ver conexiones**
  - En el portal de Power Automate, hay una sección de Conexiones.
  - Puedes ver todas las conexiones que has creado.
  - Ver qué servicio es cada una (Excel, Outlook, OneDrive, etc.).
  - Gestionar permisos y propiedades.

* **Creación de conexiones**
  - Automática: cuando creas una acción que necesita conexión (ej: enviar email), si no existe, Power Automate la crea automáticamente.
  - Manual: puedes crearlas desde la sección de Conexiones antes.
  - Recomendado: crear algunas manualmente para tener control.

* **Problema con creación automática**
  - Si cada flujo crea su propia conexión automáticamente, se vuelve caótico.
  - Muchas conexiones duplicadas sin saber cuál es cuál.
  - Difícil mantener el control cuando crece el número de flujos.

* **Importancia de la gestión**
  - Consolidar: usar las mismas conexiones en múltiples flujos.
  - Nombrar: dar nombres descriptivos a las conexiones.
  - Documentar: saber qué servicio conecta cada una.
  - Evitar: duplicidades y confusión.

* **Conexiones y entornos**
  - Las conexiones NO viajan entre entornos (desarrollo, test, producción).
  - Cuando despliegas una solución a otro entorno, las conexiones quedan atrás.
  - La solución contiene referencias a conexiones, no las conexiones mismas.
  - En el nuevo entorno debes crear conexiones equivalentes.

* **Mapeo de referencias**
  - Cuando despliegas una solución, Power Automate pregunta: "Esta referencia a conexión 'Email', ¿a qué conexión del nuevo entorno la mapeo?".
  - Puedes decir: "mapéala a la conexión 'Correo Empresarial' del nuevo entorno".
  - Esto permite que el flujo funcione con diferentes credenciales en diferentes entornos.

* **Ejemplo práctico**
  - Desarrollo: creas una conexión "mi_email@company.com" a Outlook.
  - Flujo hace referencia a esa conexión.
  - Despliegas a Producción.
  - En Producción existe una conexión "noreply@company.com" a Outlook.
  - Al desplegar, mapeas la referencia a la nueva conexión.
  - El flujo en Producción usa "noreply@company.com".

* **Seguridad de conexiones**
  - Las credenciales se almacenan de forma segura en Microsoft.
  - Power Automate no ve tus contraseñas, solo tokens.
  - Cuando compartes un flujo, no compartes credenciales.
  - La otra persona usa sus propias conexiones.

## Funciones, palabras clave o elementos importantes

* **Conexión**
  - Credencial de autenticación hacia un servicio externo.

* **Autenticación**
  - Proceso de verificar identidad y permisos.

* **Conector**
  - Componente que usa una conexión para comunicarse con un servicio.

* **Token**
  - Credencial segura que autoriza acceso sin exponer contraseña.

* **Credencial**
  - Usuario y contraseña (o token) para autenticación.

* **Servicio externo**
  - Aplicación fuera de Power Automate (Excel, Outlook, etc.).

* **Referencia de conexión**
  - Puntero a una conexión (no la conexión misma) en una solución.

* **Mapeo**
  - Asignación de una referencia a una conexión real en otro entorno.

* **Entorno**
  - Espacio de trabajo aislado (desarrollo, test, producción).

* **Gestión centralizada**
  - Mantener conexiones organizadas y documentadas.

* **Duplicidad**
  - Múltiples conexiones idénticas innecesarias.

## Resumen final en pocas palabras

Las conexiones autentican acceso a servicios externos (Excel, Outlook, OneDrive, etc.). Se crean automáticamente o manualmente. No viajan entre entornos, se mapean mediante referencias. Gestión clara (nombrar, consolidar) evita confusión. Importante: no compartes credenciales al compartir flujos, cada usuario usa sus propias conexiones.
