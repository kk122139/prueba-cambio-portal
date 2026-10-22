# Leccion 07: Creacion de Rama Feature Estilos CSS y Fusionar Rama

## Que se aprende en esta leccion?

En esta leccion se aplica el flujo de trabajo con ramas para agregar una nueva funcionalidad al proyecto: los estilos CSS. Se crea una rama dedicada para los estilos, se desarrolla el CSS, se hace commit en esa rama, se fusiona con master mediante merge y finalmente se elimina la rama de trabajo.

---

## Puntos clave explicados

- **Por que crear una rama para los estilos**
  Aunque sea el mismo desarrollador, la buena practica es crear una rama separada para cada nueva funcionalidad. Asi se evita afectar la rama `master` mientras se trabaja. Si algo sale mal, la master sigue limpia.

- **Crear y cambiar a la rama de estilos**
  Se crea la rama con `git branch feature/estilos-css` y luego se cambia a ella con `git switch feature/estilos-css`. Se verifica con `git branch` que el asterisco y el color verde confirman que ya se esta en la rama correcta.

- **Crear el archivo estilos.css**
  Se crea el archivo `estilos.css` dentro de la rama. Ademas, se modifica `formulario.html` para incluir la llamada a la hoja de estilos con la etiqueta `<link>`.

- **Desarrollo del CSS**
  Se escribe el CSS con un reset basico (box-sizing, margin y padding cero), estilos para el body con Flexbox para centrar el formulario, colores, fuentes y estilos para cada elemento del formulario (inputs, labels, botones, etc.).

- **Commit en la rama feature**
  Al terminar el CSS se hace `git add .` y `git commit -m "Agregados estilos CSS al proyecto"` estando en la rama `feature/estilos-css`.

- **Merge a master desde master**
  Para fusionar los cambios se cambia a master con `git switch master`. Desde master se ejecuta `git merge feature/estilos-css`. El resultado es un Fast Forward porque no habia conflictos.

- **Eliminar la rama de trabajo**
  Una vez hecho el merge y verificado que todo esta bien, se elimina la rama con `git branch -d feature/estilos-css`. Ejecutar `git branch` confirma que solo queda la master.

- **Push final a GitHub**
  Con todo fusionado en master, se hace `git push origin master` para subir los cambios (el nuevo archivo CSS y la modificacion del HTML) al repositorio remoto.

---

## Ejemplo sencillo

```
Crear rama de estilos:
git branch feature/estilos-css
git switch feature/estilos-css
git branch  -> * feature/estilos-css

Crear estilos.css y modificar formulario.html para llamarlo

Hacer commit en la rama:
git add .
git commit -m "Agregados estilos CSS al proyecto"

Fusionar a master:
git switch master
git merge feature/estilos-css
-> Fast forward: 2 files changed

Eliminar la rama:
git branch -d feature/estilos-css
git branch  -> solo master

Subir a GitHub:
git push origin master
-> Aparece estilos.css en GitHub
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `feature/estilos-css` | Convencion de nomenclatura para ramas de nueva funcionalidad |
| `git branch nombre` | Crea la rama sin cambiar a ella |
| `git switch nombre` | Cambia a la rama indicada |
| `git merge nombre_rama` | Fusiona la rama indicada en la rama actual (debe ejecutarse desde master) |
| Fast Forward | Tipo de merge sin conflictos donde los commits se aplican directamente |
| `git branch -d nombre` | Elimina la rama local ya fusionada |
| `git push origin master` | Sube los cambios fusionados al repositorio remoto |

---

## Resumen final en pocas palabras

El flujo correcto para agregar una funcionalidad es: crear una rama, desarrollar en esa rama, hacer commit, cambiar a master, hacer merge, eliminar la rama y hacer push. En esta leccion se aplica ese flujo completo para los estilos CSS. El resultado es un formulario con diseno visual, y todos los cambios quedan sincronizados en GitHub.
