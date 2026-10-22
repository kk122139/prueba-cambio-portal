# Leccion 07: Conflictos al Fusionar Ramas

## Que se aprende en esta leccion?

En esta leccion se explica de forma conceptual que son los conflictos de fusion (merge conflicts), por que ocurren y como se deben manejar. Se describe el flujo correcto de trabajo con ramas para minimizar conflictos y las buenas practicas que todo desarrollador debe seguir antes de hacer un merge.

---

## Puntos clave explicados

- **Que es un conflicto de fusion (merge conflict)**
  Ocurre cuando dos ramas diferentes han modificado las mismas lineas de codigo en un mismo archivo, y Git no puede decidir automaticamente cual cambio debe quedar. Git detiene el proceso de fusion y le pide al desarrollador que resuelva el conflicto manualmente.

- **Cuando ocurre un conflicto**
  Por ejemplo: el usuario A saca una rama y edita la linea 6 del archivo `index.html`. Al mismo tiempo, el usuario B saca otra rama y tambien edita la linea 6 del mismo archivo. Cuando cualquiera de los dos intenta fusionar sus cambios con la rama principal, Git detecta que la misma linea fue modificada en ambas ramas y no puede elegir automaticamente cual es la correcta.

- **Por que siempre hay que sacar ramas desde la rama principal**
  Toda nueva rama para una funcionalidad o arreglo debe crearse desde la rama principal (master). Esto garantiza que la nueva rama parte con todos los cambios que ya han hecho los demas colaboradores. Si se saca desde otra rama secundaria, no tendra los cambios actualizados y sera mas probable que haya conflictos.

- **El merge tiene dos fases: bajada y subida**
  Antes de enviar los cambios propios a la rama principal, primero hay que bajar los posibles cambios que otros hayan subido al repositorio remoto o a la rama principal. Esto se llama "merge de bajada". Solo despues de resolver posibles conflictos y tener la rama actualizada se hace el "merge de subida" para enviar los propios cambios.

- **Como se resuelve un conflicto**
  Git marca en el archivo las dos versiones del codigo en conflicto: la que viene "de arriba" (del repositorio o rama principal) y la que viene "de mi rama". El desarrollador debe revisar ambas versiones, decidir cual queda, editar el archivo manualmente para dejarlo como debe quedar, y luego hacer el commit.

- **Buenas practicas para evitar conflictos**
  - Mantener la rama actualizada con los ultimos cambios de la rama principal antes de hacer merge
  - Fusionar primero los cambios de la rama principal en la rama de trabajo (merge de bajada)
  - Resolver los conflictos con cuidado y tomar el tiempo necesario
  - Hacer pruebas despues de resolver los conflictos
  - Mantener un historial de commits limpio con mensajes descriptivos

---

## Ejemplo sencillo

```
Situacion:
- Rama principal tiene index.html con linea 6: "<h1>Bienvenidos</h1>"
- Usuario A (rama contacto): cambia linea 6 a "<h1>Bienvenidos al sitio</h1>"
- Usuario B (rama arreglar-bug): cambia linea 6 a "<h1>Hola Mundo</h1>"

Cuando cualquiera intenta hacer merge a la rama principal:
-> CONFLICTO: Git no sabe cual de las dos versiones de la linea 6 debe quedar

Solucion:
1. Abrir el archivo con conflicto
2. Git muestra las dos versiones marcadas
3. El desarrollador elige cual linea conservar (o combina ambas)
4. Guarda el archivo
5. git add .
6. git commit -m "Resuelto conflicto en index.html"
7. Ahora si puede completarse el merge
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `merge conflict` | Conflicto que ocurre cuando dos ramas modificaron las mismas lineas de codigo |
| `merge de bajada` | Traer los cambios de la rama principal hacia la rama de trabajo antes de subir los propios |
| `merge de subida` | Enviar los cambios de la rama de trabajo hacia la rama principal |
| `resolucion manual` | Proceso en el que el desarrollador decide que codigo queda cuando hay un conflicto |
| `rama principal` | La rama que concentra todo el trabajo de los colaboradores, debe siempre estar estable |
| `buenas practicas` | Mantener ramas actualizadas, hacer pruebas, commits con mensajes descriptivos |

---

## Resumen final en pocas palabras

Un conflicto de fusion ocurre cuando dos ramas modificaron las mismas lineas de un archivo y Git no puede decidir automaticamente cual debe quedarse. Para resolverlo, el desarrollador debe editar el archivo manualmente, elegir que codigo queda, y hacer un nuevo commit. La clave para evitar conflictos es mantener las ramas actualizadas y siempre crearlas desde la rama principal.
