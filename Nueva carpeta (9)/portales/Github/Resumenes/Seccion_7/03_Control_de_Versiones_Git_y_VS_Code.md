# Leccion 03: Control de Versiones Git y VS Code

## Que se aprende en esta leccion?

En esta leccion se aprende a crear y cambiar entre ramas desde VS Code, a trabajar en una rama feature sin tocar la rama principal, a hacer commits en esa rama, a sincronizarla con GitHub y a ver el efecto visual de cambiar de rama en el explorador de archivos.

---

## Puntos clave explicados

- **Por que usar ramas**
  La rama principal (main/master) representa el codigo en produccion que esta funcionando. Cualquier nueva funcionalidad, arreglo de bug o experimento debe hacerse en una rama separada para no arriesgar la estabilidad del proyecto.

- **Crear una rama desde GitHub**
  Se puede crear una nueva rama directamente en GitHub desde el selector de ramas del repositorio. En el ejemplo se crea `feature/funcionalidad_suscripcion` basada en main. La rama existe en el remoto pero aun no en el repositorio local.

- **Traer la rama remota con pull**
  Para que la nueva rama creada en GitHub aparezca en VS Code hay que hacer un pull o sync. Despues del pull, la rama aparece en la lista de ramas remotas. Para empezar a trabajar en ella se hace clic sobre su nombre para hacer checkout.

- **Cambiar de rama desde VS Code**
  El nombre de la rama activa aparece en la barra inferior izquierda del IDE. Haciendo clic en ese nombre se abre un selector donde se puede elegir cualquier rama local o remota disponible. Esto equivale a `git checkout nombre_rama`.

- **Efecto visual al cambiar de rama**
  Cuando se cambia de rama, los archivos que solo existen en una rama determinada aparecen tachados o desaparecen del explorador. Por ejemplo, un archivo creado en la rama feature no existe en main, por lo que al cambiar a main ese archivo aparece tachado. Esto confirma visualmente que los cambios son independientes por rama.

- **Commit y sync en la rama feature**
  El flujo es identico al de la rama principal: agregar al staging, escribir mensaje, confirmar y sincronizar. La diferencia es que el commit y el push van a la rama feature, no a main.

- **Verificacion en GitHub**
  Al refrescar GitHub, la rama main no tiene los nuevos archivos. Hay que cambiar al selector de ramas en GitHub para ver la rama feature con sus archivos propios.

---

## Ejemplo sencillo

```
Crear rama en GitHub:
GitHub -> selector de ramas -> escribir "feature/funcionalidad_suscripcion"
-> Create new branch (basada en main)

Traer la rama al local:
VS Code -> menu tres puntos -> "Incorporar cambios" (pull)
O terminal: git pull

Ver la rama en VS Code:
Barra inferior -> clic en "main"
-> aparece lista de ramas, elegir feature/funcionalidad_suscripcion

Trabajar en la rama:
Crear estilos.css con body { background-color: blue; }
Crear suscripcion.html

Control de codigo fuente:
-> "+" junto a los archivos (staging)
-> Mensaje: "Agregado estilos CSS"
-> "Confirmacion" -> "Sincronizar"

Verificar:
GitHub -> rama main: no tiene estilos.css ni suscripcion.html
GitHub -> rama feature: si los tiene
VS Code -> cambiar a main: estilos.css aparece tachado
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Elemento | Equivalente Git | Explicacion |
|---|---|---|
| Nombre de rama en barra inferior | `git branch` | Muestra la rama activa; clic para cambiar |
| Selector de ramas | `git checkout nombre` | Cambia a la rama seleccionada |
| Archivo tachado al cambiar rama | - | Visual que indica que ese archivo no existe en la rama actual |
| `Incorporar cambios` (pull) | `git pull` | Descarga ramas y commits del remoto al local |
| `Sincronizar cambios` | `git pull + git push` | Pull primero, luego push |
| `feature/nombre` | Convencion | Prefijo estandar para ramas de nueva funcionalidad |

---

## Resumen final en pocas palabras

Crear y trabajar con ramas en VS Code es muy visual: el nombre de la rama activa siempre esta visible en la barra inferior y cambiar de rama con un clic muestra inmediatamente que archivos existen en cada una. Los archivos que solo existen en la rama feature aparecen tachados al cambiar a main. El flujo de staging, commit y sync es identico al de cualquier rama.
