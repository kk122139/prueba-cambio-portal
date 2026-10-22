# Leccion 05: Crear Rama y Git Checkout

## Que se aprende en esta leccion?

En esta leccion se aprende una forma mas eficiente de crear una rama y posicionarse en ella en un solo paso, usando `git checkout -b`. Se compara con el metodo anterior de dos pasos (crear con `git branch` y luego moverse con `git checkout`) para entender la diferencia y ventaja de este nuevo enfoque.

---

## Puntos clave explicados

- **Metodo anterior: dos pasos**
  Primero se crea la rama con `git branch nombre_rama` y luego se cambia a ella con `git checkout nombre_rama`. Aunque funciona, requiere dos comandos separados y la rama recien creada no queda seleccionada automaticamente.

- **Metodo nuevo: un solo paso con git checkout -b**
  El parametro `-b` (de branch) en el comando `git checkout` permite crear una rama nueva y de una vez seleccionarla para empezar a trabajar en ella inmediatamente. Todo en un solo comando.

- **La nueva rama se crea desde la rama activa**
  Esto es muy importante: la nueva rama se crea a partir de la rama en la que se esta en ese momento. Si se esta en `pagina-blog` y no en la rama principal, la nueva rama se basara en `pagina-blog` con todos sus cambios, y no en la principal. Por eso siempre hay que asegurarse de estar en la rama correcta antes de crear una rama nueva.

- **Buena practica: siempre partir desde la rama principal**
  Para cualquier nueva funcionalidad, la nueva rama debe crearse desde la rama principal (master o como se llame). Asi la nueva rama parte con todo el codigo actualizado del proyecto.

- **No se puede borrar una rama desde dentro de ella misma**
  Si se intenta borrar una rama estando posicionado en esa misma rama, Git dara un error. Hay que moverse a otra rama primero (por ejemplo a la principal) y desde ahi ejecutar el borrado.

---

## Ejemplo sencillo

Metodo anterior (dos pasos):
```
git branch rama-test1           (crea la rama pero NO la selecciona)
git checkout rama-test1         (ahora si cambia a ella)
```

Metodo nuevo (un solo paso):
```
git checkout -b rama-test2
-> Crea la rama Y la selecciona de inmediato
-> Switch to a new branch 'rama-test2'
```

Verificar:
```
git branch
  pagina-blog
  rama-principal
* rama-test2        (el asterisco confirma que esta seleccionada)
```

Borrar desde la rama principal:
```
git checkout rama-principal     (salir de la rama antes de borrar)
git branch -d rama-test1
git branch -d rama-test2
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `git checkout -b nombre_rama` | Crea una nueva rama y de inmediato cambia a ella en un solo comando |
| `git branch nombre_rama` | Crea la rama pero NO cambia a ella automaticamente |
| `git checkout nombre_rama` | Cambia a la rama indicada sin crear ninguna nueva |
| `-b` | Parametro de `git checkout` que indica que se debe crear la rama ademas de cambiar a ella |
| `Switch to a new branch` | Mensaje que Git muestra al usar `checkout -b` para confirmar que la rama fue creada y seleccionada |

---

## Resumen final en pocas palabras

`git checkout -b nombre_rama` es la forma mas rapida de crear una rama y posicionarse en ella al mismo tiempo, ahorrando un comando. Es importante siempre crear las ramas nuevas desde la rama principal para asegurarse de partir con el codigo mas actualizado. Tampoco se puede borrar una rama estando dentro de ella, hay que moverse primero a otra.
