# 18. Control - Scopes

## ¿Qué se aprende en esta lección?

Los Scopes son contenedores que agrupan múltiples acciones en el flujo. Sirven para organizar el trabajo, hacerlo más legible y para facilitar la gestión de errores más adelante.

## Puntos clave explicados

* **Qué es un Scope**
  - Un contenedor que agrupa múltiples acciones relacionadas.
  - Piensa en él como una carpeta o un bloque de código.
  - Visualmente colapsa/expande para mostrar u ocultar su contenido.
  - Ayuda a mantener el flujo organizado y legible.

* **Para qué sirve**
  - Organización: agrupar acciones del mismo tipo juntas.
  - Legibilidad: permite ver el flujo a alto nivel sin entrar en detalles.
  - Gestión de errores: manejo centralizado de errores en un bloque.
  - Mantenibilidad: flujos complejos se entienden mejor.

* **Analogía de organización**
  - Sin Scope: lista plana de 50 acciones, difícil seguir.
  - Con Scope: agrupa 5 Scopes de 10 acciones cada uno, fácil de entender.
  - Cada Scope representa un "paso" lógico del proceso.

* **Ejemplo: Scope para inicialización de variables**
  - Nombre del Scope: "Inicializar variables".
  - Dentro: todas las acciones "Initialize variable".
  - Al principio del flujo, el usuario ve un Scope cerrado con ese nombre.
  - Al abrirlo, ve todas las variables siendo inicializadas.

* **Colapsar y expandir**
  - Un Scope cerrado muestra solo su nombre.
  - Un Scope abierto muestra todas sus acciones internas.
  - Puedes colapsar para ver el flujo en forma resumida.
  - Ábres solo cuando necesitas editar esas acciones.

* **Ubicación en la estructura**
  - Los Scopes pueden estar a nivel raíz del flujo.
  - También pueden estar dentro de condicionales, bucles, etc.
  - Se anidan naturalmente en la estructura del flujo.

* **Ventajas para gestión de errores**
  - Se pueden aplicar manejadores de errores a un Scope completo.
  - Si algo dentro del Scope falla, el manejador captura el error.
  - Esto lo veremos en detalle en la lección de gestión de errores.

* **Ejemplo práctico: flujo con Scopes**
  1. Scope "Validaciones": verifica que datos sean válidos.
  2. Scope "Obtener información": consulta datos de sistemas externos.
  3. Scope "Procesar datos": realiza cálculos y transformaciones.
  4. Scope "Guardar resultados": almacena datos en destino.

* **Nomenclatura clara**
  - Nombres de Scope deben describir qué hacen.
  - Ejemplo bueno: "Procesar adjuntos del email".
  - Ejemplo malo: "Scope 1", "Scope 2".
  - Nombres claros hacen el flujo autodocumentado.

## Funciones, palabras clave o elementos importantes

* **Scope**
  - Contenedor que agrupa acciones relacionadas.

* **Agrupar**
  - Reunir acciones del mismo tipo o propósito.

* **Colapsar**
  - Cerrar un Scope para ocultar sus acciones internas.

* **Expandir**
  - Abrir un Scope para ver sus acciones internas.

* **Organización**
  - Estructura clara del flujo.

* **Legibilidad**
  - Capacidad de entender el flujo fácilmente.

* **Gestión de errores**
  - Manejo de problemas dentro de un bloque.

* **Contenedor**
  - Elemento que envuelve otras acciones.

* **Estructura anidada**
  - Scopes dentro de Scopes o dentro de otros controles.

* **Nomenclatura**
  - Nombre descriptivo que explica el propósito.

## Resumen final en pocas palabras

Los Scopes son contenedores que agrupan acciones para organizar el flujo. Permiten colapsar/expandir para ver el flujo a alto nivel o en detalle. Son especialmente útiles para la gestión de errores que se cubrirá más adelante. Nombres claros hacen que el flujo sea autodocumentado y fácil de mantener.
