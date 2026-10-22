# Leccion 03: Git Restore

## Que se aprende en esta leccion?

En esta leccion se aprende el comando `git restore`, que permite deshacer cambios no deseados en archivos del directorio de trabajo y volver al estado del ultimo commit. Es la forma recomendada de revertir modificaciones que todavia no se han confirmado con un commit.

---

## Puntos clave explicados

- **El problema que resuelve git restore**
  Cuando se edita un archivo y se arrepienten de los cambios antes de hacer commit, se necesita una forma de volver al estado del ultimo commit guardado. `git restore` hace exactamente eso: deshace los cambios del archivo y lo devuelve a como estaba en el ultimo commit.

- **Alternativa antigua: git checkout con nombre de archivo**
  Antes existia la opcion de usar `git checkout nombre_archivo` para deshacer cambios en ese archivo especifico. Aunque funciona, el problema es que `git checkout` tiene muchos otros usos (cambiar ramas, ir a commits) y puede resultar confuso usarlo tambien para restaurar archivos.

- **Por que se recomienda git restore**
  `git restore` es un comando mas especifico y descriptivo. Su nombre indica claramente lo que hace: restaurar. Fue creado para separar esta funcionalidad del `git checkout`, haciendo el codigo mas legible y menos propenso a confusiones.

- **Restaurar un archivo especifico**
  El comando `git restore nombre_archivo` deshace todos los cambios de ese archivo y lo vuelve al estado del ultimo commit. Los cambios no guardados se pierden.

- **Restaurar todos los archivos modificados**
  El comando `git restore .` (con punto) deshace los cambios en todos los archivos del directorio de trabajo de una sola vez, devolviendo todo al estado del ultimo commit.

- **Importante: solo afecta cambios no commiteados**
  `git restore` solo deshace cambios que estan en el directorio de trabajo y que no han sido confirmados con un commit. No modifica el historial de commits.

---

## Ejemplo sencillo

```
Estado inicial: index.html tiene solo H1, H2, H3, H4 (ultimo commit)

Se agrega un parrafo y una lista al archivo (cambios no guardados en Git):
git status
-> modificado: index.html

Opcion 1 (no recomendada): git checkout index.html
-> Deshace los cambios y vuelve al H4

Opcion 2 (recomendada): git restore index.html
-> Mismo resultado, pero el comando es mas claro y especifico

Para restaurar todos los archivos a la vez:
git restore .
-> Todos los archivos vuelven al estado del ultimo commit
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `git restore nombre_archivo` | Deshace los cambios de ese archivo y lo devuelve al estado del ultimo commit |
| `git restore .` | Deshace los cambios en todos los archivos modificados del directorio de trabajo |
| `git checkout nombre_archivo` | Alternativa antigua para deshacer cambios (no recomendada, puede confundirse con otros usos) |
| `git status` | Muestra que archivos tienen cambios pendientes antes de restaurar |
| `Directorio de trabajo` | La carpeta del proyecto donde se editan los archivos localmente |
| `Ultimo commit` | El estado al que se vuelve al usar restore, es decir, la ultima version guardada |

---

## Resumen final en pocas palabras

`git restore` es el comando recomendado para deshacer cambios en archivos que todavia no se han confirmado con un commit. Se puede usar con el nombre de un archivo especifico o con punto para restaurar todos los archivos a la vez. Es mas claro y preciso que la alternativa antigua de `git checkout nombre_archivo`.
