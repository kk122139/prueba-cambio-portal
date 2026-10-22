# Leccion 12: Resolver Conflictos en GitHub

## Que se aprende en esta leccion?

En esta leccion se aprende a resolver conflictos de merge directamente desde la interfaz web de GitHub, sin necesidad de usar la terminal. Se practica el escenario tipico donde dos ramas modificaron las mismas lineas de un archivo, generando un conflicto que debe resolverse manualmente antes de poder completar el pull request.

---

## Puntos clave explicados

- **Como se genera el conflicto**
  Se crea una nueva rama desde master. Despues de crearla, se hace un cambio en el archivo `index.html` directamente en la rama master. Luego, en la nueva rama, se edita la misma linea del mismo archivo con un texto diferente. Al intentar hacer el pull request para fusionar la nueva rama con master, GitHub detecta el conflicto porque ambas ramas tocaron la misma linea.

- **Mensaje de conflicto en GitHub**
  Cuando existe un conflicto, el pull request muestra el mensaje "This branch has conflicts that must be resolved" con la opcion "Resolve conflicts". Esto indica que no se puede hacer el merge automaticamente hasta que el desarrollador decida que version del codigo queda.

- **Resolver conflictos desde GitHub**
  Al hacer clic en "Resolve conflicts", GitHub abre un editor web que muestra las dos versiones del codigo en conflicto marcadas con separadores especiales. El desarrollador debe editar el archivo para dejar solo la version que quiere conservar, eliminando los marcadores de conflicto. Puede quedarse con una de las dos versiones o combinar ambas segun lo que necesite.

- **Marcar como resuelto y completar el merge**
  Una vez editado el archivo para resolver el conflicto, se hace clic en "Mark as resolved" y luego en "Commit merge". Esto genera un nuevo commit que registra la resolucion. Despues, el pull request queda listo para hacer el merge sin errores.

- **Eliminar la rama despues del merge**
  Una vez completado el merge, GitHub ofrece la opcion de eliminar la rama secundaria que ya cumplio su proposito. Se puede hacer desde el propio pull request o desde la seccion de ramas del repositorio.

- **El mismo proceso que en la terminal, pero en la web**
  Este proceso es exactamente el mismo que se aprendio con los comandos de Git en lecciones anteriores, pero ahora se hace visualmente desde la interfaz de GitHub.

---

## Ejemplo sencillo

```
Escenario:
- Rama master: H4 tiene el texto "Subtitulo 44 edicion 1"
- Rama nueva:  H4 tiene el texto "Subtitulo 55 edicion 2"
(ambas editaron la misma linea del index.html)

Al crear el pull request:
-> GitHub muestra: "This branch has conflicts"
-> Clic en "Resolve conflicts"

En el editor web aparece algo como:
<<<<<<< trabajo-dos-arreglar-otro-bug
<h4>Subtitulo 55 edicion 2</h4>
=======
<h4>Subtitulo 44 edicion 1</h4>
>>>>>>> master

El desarrollador elige que version conservar,
elimina los marcadores y deja solo el codigo deseado:
<h4>Subtitulo 55 edicion 2</h4>

-> Clic en "Mark as resolved"
-> Clic en "Commit merge"
-> Clic en "Merge pull request" -> Confirm merge
-> Listo, el conflicto quedo resuelto y el merge completado
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Concepto | Explicacion |
|---|---|
| `Conflict markers` | Marcadores que Git inserta para mostrar las dos versiones en conflicto |
| `Resolve conflicts` | Boton en GitHub que abre el editor web para resolver el conflicto manualmente |
| `Mark as resolved` | Indica a GitHub que el conflicto ya fue editado y resuelto |
| `Commit merge` | Guarda la resolucion del conflicto como un nuevo commit |
| `Merge pull request` | Completa la fusion una vez resuelto el conflicto |
| `Delete branch` | Opcion para eliminar la rama secundaria despues del merge |

---

## Resumen final en pocas palabras

Resolver un conflicto de merge en GitHub se hace directamente desde el navegador: se hace clic en "Resolve conflicts", se edita el archivo para elegir que version del codigo queda, se marca como resuelto y se confirma el merge. El proceso es identico al que se hace con la terminal, pero con una interfaz visual que facilita la decision.
