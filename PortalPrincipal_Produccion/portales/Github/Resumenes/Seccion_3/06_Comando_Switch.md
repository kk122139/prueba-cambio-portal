# Leccion 06: Comando Switch

## Que se aprende en esta leccion?

En esta leccion se presenta el comando `git switch`, una alternativa mas especifica a `git checkout` para cambiar entre ramas. Se explican sus similitudes y diferencias, y como usarlo tanto para moverse a una rama existente como para crear una nueva.

---

## Puntos clave explicados

- **Que es git switch**
  Es un comando disenado especificamente para cambiar de una rama a otra. Hace lo mismo que `git checkout` en cuanto a cambio de ramas, pero su proposito es mas claro y enfocado. Fue introducido como una alternativa porque `git checkout` tiene muchas funciones distintas y puede resultar confuso.

- **Cambiar a una rama existente con git switch**
  Se usa igual que `git checkout`: `git switch nombre_rama`. Al ejecutarlo, Git cambia a la rama indicada y el HEAD se mueve a esa rama.

- **Crear una rama nueva con git switch -c**
  Para crear una rama nueva y posicionarse en ella de inmediato, se usa el parametro `-c` (de create): `git switch -c nombre_rama`. Esto equivale a `git checkout -b` visto en la leccion anterior.

- **No se puede cambiar a una rama que no existe (sin -c)**
  Si se escribe el nombre de una rama que no existe usando `git switch` sin el parametro `-c`, Git devolvera un error. A diferencia de `git checkout`, `git switch` no crea la rama automaticamente si no se indica explicitamente con `-c`.

- **La nueva rama se crea desde la rama activa**
  Al igual que con otros comandos, la rama nueva se crea a partir de la rama en la que se esta en ese momento. Por eso es importante estar en la rama correcta (generalmente la principal) antes de crear una nueva.

- **No se puede borrar una rama desde dentro de ella**
  Si se intenta borrar la rama activa con `git branch -d`, Git dara error. Hay que moverse primero a otra rama y desde ahi ejecutar el borrado.

---

## Ejemplo sencillo

Cambiar a una rama existente:
```
git switch pagina-blog
-> Git cambia a esa rama

git branch                  (para verificar)
* pagina-blog
  rama-principal
```

Intentar cambiar a una rama que no existe (sin -c):
```
git switch rama-test3
-> ERROR: invalid reference
```

Crear una rama nueva y seleccionarla de inmediato:
```
git switch -c rama-test3
-> Switch to a new branch 'rama-test3'

git branch
* rama-test3
  pagina-blog
  rama-principal
```

Borrar la rama (desde otra):
```
git switch rama-principal   (salir de la rama primero)
git branch -d rama-test3
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `git switch nombre_rama` | Cambia a la rama indicada (solo si ya existe) |
| `git switch -c nombre_rama` | Crea una nueva rama y cambia a ella de inmediato |
| `-c` | Parametro de `git switch` que indica que se debe crear la rama |
| `git checkout` | Alternativa a `git switch`, con mas funciones pero tambien mas opciones que pueden confundir |
| `invalid reference` | Error que aparece cuando se intenta usar `git switch` con un nombre de rama que no existe |

---

## Resumen final en pocas palabras

`git switch` es un comando mas claro y enfocado que `git checkout` para cambiar entre ramas. Para cambiar a una rama existente se usa `git switch nombre_rama`, y para crear una nueva rama y seleccionarla de inmediato se usa `git switch -c nombre_rama`. Ambos comandos (`checkout` y `switch`) son validos y se pueden usar indistintamente para gestionar ramas.
