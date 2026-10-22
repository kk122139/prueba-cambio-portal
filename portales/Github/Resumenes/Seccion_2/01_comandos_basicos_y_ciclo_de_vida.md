# Leccion 01: Comandos Basicos de Git y Ciclo de Vida

## Que se aprende en esta leccion?

En esta leccion se explica de forma conceptual cual es el flujo de trabajo con Git, conocido como el ciclo de vida. Se presentan los comandos basicos que se usaran constantemente durante todo el curso, junto con una explicacion de que hace cada uno y cuando se usa.

---

## Puntos clave explicados

- **El ciclo de vida de Git**
  Es el flujo de trabajo que se sigue cada vez que se trabaja con Git. Comienza creando o clonando un repositorio, luego se hacen cambios en los archivos, se agregan al staging, se confirman con un commit y finalmente se envian al repositorio remoto si es necesario. Este ciclo se repite continuamente durante el desarrollo.

- **Local vs Remoto**
  Todo lo que se hace en la computadora propia es el trabajo "local". El trabajo "remoto" es cuando se sube el codigo a un servicio en linea como GitHub. Git permite trabajar en ambos entornos.

- **El repositorio local**
  Antes de usar Git, los archivos viven simplemente en una carpeta. Al crear un repositorio con `git init`, Git empieza a hacer seguimiento de todos los cambios en esa carpeta.

- **La rama principal (master)**
  Al crear un repositorio, Git crea automaticamente una rama llamada `master`. Esta es la rama principal del proyecto. Su nombre puede cambiarse.

- **El area de staging**
  Es una zona intermedia entre la carpeta de trabajo y el repositorio. Cuando un archivo se agrega al staging con `git add`, queda "listo" para ser confirmado con un commit.

- **El commit**
  Es la accion de guardar los cambios del staging en el repositorio local. Siempre debe ir acompanado de un mensaje descriptivo que explique que se hizo.

- **Conexion al repositorio remoto**
  Para conectar el repositorio local con uno remoto (por ejemplo en GitHub) se usa `git remote add`. Para enviar los cambios al repositorio remoto se usa `git push`.

---

## Ejemplo sencillo

El ciclo de trabajo basico con Git es:

```
1. Crear o modificar archivos en la carpeta del proyecto
2. git add nombre_archivo    (pasar al staging)
3. git commit -m "mensaje"   (guardar en el repositorio local)
4. git push                  (enviar al repositorio remoto, si aplica)
```

---

## Funciones, palabras clave o elementos importantes

| Comando | Que hace |
|---|---|
| `git init` | Inicializa un nuevo repositorio Git en la carpeta actual |
| `git add` | Agrega archivos al area de staging (zona de preparacion) |
| `git commit -m "mensaje"` | Guarda los cambios del staging en el repositorio con un mensaje |
| `git status` | Muestra el estado actual del repositorio: que archivos estan pendientes |
| `git log` | Muestra el historial completo de commits realizados |
| `git log --oneline` | Muestra el historial de commits en una sola linea por cada commit |
| `git branch -M nombre` | Renombra la rama actual (por ejemplo, cambiar `master` a `principal`) |
| `git remote add nombre URL` | Conecta el repositorio local con un repositorio remoto |
| `git push nombre_remoto rama` | Envia los cambios de la rama local al repositorio remoto |

---

## Resumen final en pocas palabras

El ciclo de vida de Git sigue siempre el mismo camino: se trabaja en los archivos, se agregan al staging con `git add`, se confirman con `git commit` y opcionalmente se envian al remoto con `git push`. Los comandos `git add`, `git commit` y `git status` son los que mas se usaran en el dia a dia.
