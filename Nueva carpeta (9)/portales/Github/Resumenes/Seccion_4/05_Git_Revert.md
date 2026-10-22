# Leccion 05: Git Revert

## Que se aprende en esta leccion?

En esta leccion se aprende el comando `git revert`, que es la forma mas segura y recomendada de deshacer un commit especifico sin eliminar el historial del proyecto. A diferencia de `git reset`, `git revert` no borra commits sino que crea uno nuevo que deshace los cambios del commit indicado.

---

## Puntos clave explicados

- **Que es git revert**
  Es un comando que deshace los cambios de un commit especifico creando un nuevo commit que hace lo contrario de lo que ese commit hizo. Por ejemplo, si en un commit se creo un archivo, el revert lo eliminara en un nuevo commit. El historial previo se mantiene intacto.

- **La diferencia clave con git reset**
  Con `git reset`, los commits que estan por encima del punto seleccionado se eliminan del historial. Con `git revert`, el historial no se toca: los commits anteriores siguen existiendo y solo se agrega un nuevo commit que revierte los cambios de uno en particular.

- **Para que sirve**
  Es ideal cuando se detecta que en un commit especifico se introdujo un error, un bug o un cambio no deseado. En lugar de borrar todo lo que vino despues de ese commit, simplemente se deshace solo ese cambio puntual.

- **Como se ejecuta**
  Se usa el ID del commit que se quiere revertir:
  ```
  git revert ID_commit
  ```
  Git abre el editor para confirmar el mensaje del nuevo commit de reversion. Se puede dejar el mensaje por defecto o personalizarlo. Luego hay que guardar y salir (con `:wq` en vim).

- **El nuevo commit de reversion**
  Al completar el revert, Git agrega automaticamente un nuevo commit al historial con el mensaje "Revert [nombre del commit original]". Este commit es el que deshace el cambio.

- **Los commits posteriores al revertido no se pierden**
  Esta es la gran ventaja: si se revierte el commit B que estaba entre A y C, el commit C sigue existiendo. Solo se deshace lo que hizo B, no lo que vino despues.

- **Es el comando mas recomendado para deshacer cambios**
  Por ser seguro, conservar el historial y no destruir informacion, `git revert` es la opcion preferida sobre `git reset` en la mayoria de los casos.

---

## Ejemplo sencillo

```
Historial actual:
  contacto  <- ultimo commit
  blog      <- este tiene un bug, quiero deshacerlo
  empresa
  H4

Ejecutar revert sobre el commit del blog:
git log --oneline
-> copiar el ID del commit "Agregado blog"

git revert ID_del_commit_blog
-> Git abre el editor con el mensaje "Revert 'Agregado blog'"
-> Presionar Escape, escribir :wq y Enter para confirmar

Historial resultante:
  Revert "Agregado blog"  <- nuevo commit que deshace el blog
  contacto                <- sigue existiendo
  blog                    <- sigue en el historial
  empresa
  H4
```

El archivo `blog.html` desaparece del directorio de trabajo porque fue revertido, pero el commit de contacto y los demas siguen intactos.

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `git revert ID_commit` | Deshace los cambios de ese commit creando un nuevo commit de reversion |
| `git log --oneline` | Muestra el historial con los ID para identificar el commit a revertir |
| `Revert` | Tipo de commit que deshace los cambios de otro commit anterior |
| `:wq + Enter` | Comando para guardar y salir del editor que abre git revert |
| `Historial intacto` | La principal ventaja de revert: no borra commits anteriores, solo agrega uno nuevo |
| `git reset` | Alternativa menos recomendada porque si elimina commits del historial |

---

## Resumen final en pocas palabras

`git revert` es la manera segura de deshacer un commit especifico sin afectar el resto del historial. Crea un nuevo commit que hace lo contrario del commit indicado, conservando todos los demas commits intactos. Es la opcion recomendada por encima de `git reset` para la mayoria de los casos donde se necesite deshacer un cambio en el repositorio.
