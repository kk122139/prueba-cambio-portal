# Leccion 06: Fetch y Pull

## Que se aprende en esta leccion?

En esta leccion se aprende a usar fetch y pull desde la interfaz de Visual Studio para traer cambios que existen en GitHub pero que no estan en el repositorio local. Se practica un escenario real donde un cambio se hace directamente en GitHub y luego se sincroniza al proyecto local.

---

## Puntos clave explicados

- **El escenario: cambio hecho directamente en GitHub**
  Se edita un archivo directamente en la interfaz web de GitHub (simulando que otro colaborador hizo un cambio en el remoto). Se agrega un elemento H4 al archivo index.cshtml y se hace commit desde GitHub. Este cambio existe en GitHub pero el repositorio local todavia no lo tiene.

- **Fetch: traer sin aplicar**
  En Visual Studio, la operacion equivalente a `git fetch` se llama "Recuperar cambios". Se accede desde la ventana "Repositorio de Git" o desde el menu Git. Al ejecutarlo, Visual Studio descarga la informacion de los cambios desde GitHub y los muestra en la seccion "Entrantes", pero NO actualiza los archivos del proyecto en el disco.

- **Ver los cambios entrantes antes de aplicar**
  Con el fetch completado y el cambio visible en "Entrantes", se puede hacer doble clic sobre el commit para ver exactamente que lineas se van a agregar o modificar. Aparece la vista comparativa mostrando el archivo actual (izquierda) y como quedaria con el cambio (derecha). Es una forma segura de revisar antes de aceptar.

- **Pull: traer y aplicar**
  Para aplicar el cambio al proyecto local, se usa "Extraer" o "Recuperar" (segun el punto de acceso), que equivale a `git pull`. Hay varias formas de ejecutarlo desde Visual Studio: desde la ventana "Cambios de Git" con la flecha hacia abajo, desde la ventana "Repositorio de Git" en la seccion "Entrantes", o desde el menu Git. Al ejecutarlo, el archivo se actualiza fisicamente en el disco.

- **Verificacion del resultado**
  Despues del pull, la seccion "Entrantes" vuelve a cero, el commit aparece en el historial local y el archivo index.cshtml ya contiene el H4 que se habia agregado en GitHub.

---

## Ejemplo sencillo

```
Escenario: se agrego un H4 directamente en GitHub

Paso 1 - Fetch (traer sin aplicar):
"Recuperar cambios" -> Entrantes: 1
Doble clic en el commit -> ver diferencias (H4 aparece en verde a la derecha)
El archivo en el disco todavia NO tiene el H4

Paso 2 - Pull (aplicar):
"Extraer" o flecha abajo en "Cambios de Git"
-> Entrantes vuelve a 0
-> El historial local muestra el nuevo commit
-> Abrir index.cshtml: ahora si aparece el H4
```

---

## Funciones, palabras clave o elementos importantes

| Termino en VS | Equivalente Git | Explicacion |
|---|---|---|
| `Recuperar cambios` | `git fetch` | Descarga info del remoto pero no aplica cambios al directorio de trabajo |
| `Extraer` / flecha abajo | `git pull` | Descarga y aplica los cambios al repositorio local y al directorio de trabajo |
| `Entrantes: N` | - | Numero de commits disponibles en GitHub que aun no estan en el repo local |
| Vista comparativa | `git diff` | Muestra lado a lado el archivo actual y como quedaria con los cambios |
| "Repositorio de Git" | - | Ventana donde se ven los commits entrantes y se puede hacer fetch/pull |

---

## Resumen final en pocas palabras

Cuando hay cambios en GitHub que no estan en el repositorio local, se usa "Recuperar cambios" (fetch) para verlos sin aplicarlos y poder revisarlos en la vista comparativa. Una vez confirmado que los cambios estan bien, se usa "Extraer" (pull) para aplicarlos al proyecto local. Este flujo — fetch primero para revisar, pull despues para aplicar — es una practica segura especialmente en entornos de trabajo colaborativo.
