# Leccion 04: Git Stage (Area de Staging)

## Que se aprende en esta leccion?

En esta leccion se explica en detalle como funciona el area de staging, que es la zona intermedia entre el directorio de trabajo y el repositorio. Se aprende por que es importante agregar los cambios al staging de forma organizada, por funcionalidad, y no todos juntos de golpe.

---

## Puntos clave explicados

- **Que es el area de staging**
  Es una zona de paso o de preparacion. Cuando se usa `git add`, los archivos no van directamente al repositorio, sino que pasan primero al staging. Desde ahi, con `git commit`, se confirman y se guardan definitivamente en el repositorio.

- **Git no solo detecta archivos nuevos**
  Git tambien detecta cuando un archivo que ya existia fue editado: si se le agregaron lineas, si se borraron lineas, o si se modifico su contenido. Todos esos cambios tambien pasan por el staging.

- **git add . agrega todo**
  El punto en `git add .` indica que se deben agregar al staging todos los archivos que tienen cambios pendientes, sin importar cuantos sean. Esto es practico pero puede juntar cambios de distintas funcionalidades en un mismo commit.

- **git add por archivo es mas preciso**
  Se puede especificar el nombre del archivo: `git add index.html`. Tambien se pueden agregar varios archivos en una misma linea separados por espacios: `git add index.html main.js`.

- **Por que es mejor hacer commits por funcionalidad**
  Si se acumulan muchos archivos en el staging y se hace un solo commit, todo queda bajo un mismo mensaje. Esto dificulta saber que cambio fue parte de que tarea. Lo recomendado es: terminar una funcionalidad, agregar solo esos archivos al staging con `git add`, y luego hacer el commit de inmediato con un mensaje especifico.

- **Todo lo que esta en el staging se va con el commit**
  Cuando se ejecuta `git commit`, Git toma todo lo que esta en el area de staging y lo guarda en el repositorio. Si habia archivos acumulados de distintas sesiones de trabajo, todos se incluiran en ese commit.

- **El staging aplica tanto para trabajo local como remoto**
  Ya sea que se trabaje solo en local o que luego se envie al repositorio remoto con `git push`, el area de staging funciona exactamente igual.

---

## Ejemplo sencillo

Escenario: se tienen dos funcionalidades nuevas que implementar.

```
Funcionalidad 1: modificar index.html y crear main.js

git add index.html main.js
git commit -m "Funcionalidad 1: editado index y creado main.js"

Funcionalidad 2: crear cotizador.html

git add cotizador.html
git commit -m "Funcionalidad 2: creado cotizador.html"
```

De esta forma, el historial queda organizado y cada commit describe exactamente lo que se hizo.

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `Staging area` | Zona de preparacion intermedia entre el directorio de trabajo y el repositorio |
| `git add .` | Agrega todos los archivos con cambios al staging de una sola vez |
| `git add nombre_archivo` | Agrega un archivo especifico al staging |
| `git add arch1 arch2` | Agrega varios archivos al staging en una misma linea |
| `git commit -m "mensaje"` | Envia todo lo que esta en el staging al repositorio con un mensaje |
| `untracked file` | Mensaje que aparece en `git status` cuando un archivo ni siquiera esta en el staging |
| `feature / funcionalidad` | Una nueva capacidad o mejora que se agrega al proyecto |
| `tracking` | Seguimiento que Git hace de los cambios en los archivos |

---

## Resumen final en pocas palabras

El staging es la zona de preparacion antes del commit. Lo mas importante es entender que todo lo que este acumulado en el staging se enviara junto al hacer un commit. Por eso, la buena practica es hacer commits frecuentes y por funcionalidad, con mensajes claros y descriptivos, para mantener un historial limpio y organizado.
