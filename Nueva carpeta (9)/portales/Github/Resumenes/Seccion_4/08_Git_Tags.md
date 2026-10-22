# Leccion 08: Git Tags

## Que se aprende en esta leccion?

En esta leccion se aprende a usar `git tag` para marcar puntos importantes en el historial de commits de un repositorio. Los tags sirven para identificar rapidamente versiones de lanzamiento, arreglos criticos u otros hitos relevantes del proyecto, tanto en el repositorio local como en GitHub.

---

## Puntos clave explicados

- **Que es un tag**
  Es una etiqueta que se asocia a un commit especifico del historial. A diferencia de las ramas, los tags no avanzan: apuntan siempre al mismo commit. Se usan para marcar momentos importantes como la liberacion de una nueva version (v1.0, v2.0) o el arreglo de un bug critico.

- **Crear un tag en el ultimo commit**
  Si se ejecuta `git tag nombre_del_tag` sin indicar un commit, el tag se aplica automaticamente al ultimo commit realizado.

- **Crear un tag sobre un commit especifico**
  Se puede crear un tag sobre cualquier commit del historial usando el ID del commit:
  ```
  git tag -a nombre_del_tag -m "mensaje del tag" ID_commit
  ```
  El parametro `-a` indica que es un tag anotado (con informacion extra) y `-m` permite incluir un mensaje descriptivo directamente sin abrir el editor.

- **Ver los tags existentes**
  El comando `git tag` (sin argumentos) lista todos los tags creados en el repositorio local.

- **Los tags NO se envian con git push normal**
  Al hacer `git push origin master`, los tags no se incluyen automaticamente. Para enviarlos al repositorio remoto en GitHub se debe usar el comando especial:
  ```
  git push origin --tags
  ```

- **Acceder a un tag desde el repositorio**
  Los tags aparecen en GitHub en una seccion especial del repositorio. Al hacer clic en un tag se puede ver el codigo fuente exacto que existia en ese punto del historial.

- **Volver a un tag con git checkout**
  Se puede ir al estado del proyecto en el momento de un tag creando una nueva rama a partir de el con `git checkout -b nueva_rama nombre_del_tag`.

---

## Ejemplo sencillo

```
Crear un tag en el ultimo commit:
git tag release/v1.0

Crear un tag sobre un commit especifico con mensaje:
git tag -a release/agregado-blog -m "Tag agregado blog" ID_commit

Ver todos los tags:
git tag
-> release/v1.0
-> release/agregado-blog

Enviar los tags a GitHub:
git push origin --tags
-> Los tags aparecen en la seccion "Tags" del repositorio en GitHub
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `git tag nombre` | Crea un tag simple en el ultimo commit |
| `git tag -a nombre -m "msg" ID` | Crea un tag anotado con mensaje sobre un commit especifico |
| `git tag` | Lista todos los tags existentes en el repositorio local |
| `git push origin --tags` | Envia todos los tags locales al repositorio remoto en GitHub |
| `git checkout -b rama nombre_tag` | Crea una nueva rama a partir del commit marcado por el tag |
| `release` | Convencion de nomenclatura comun para tags de version (ej: release/v1.0) |

---

## Resumen final en pocas palabras

Los tags son etiquetas permanentes que marcan puntos importantes en el historial de un proyecto, como versiones oficiales o arreglos criticos. Se crean con `git tag` y deben enviarse a GitHub de forma separada con `git push origin --tags`. Son una herramienta muy recomendada para mantener un registro claro de los hitos del desarrollo.
