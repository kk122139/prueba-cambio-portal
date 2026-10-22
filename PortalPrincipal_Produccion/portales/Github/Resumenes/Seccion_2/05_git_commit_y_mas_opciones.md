# Leccion 05: Git Commit y Mas Opciones

## Que se aprende en esta leccion?

En esta leccion se practica el uso del comando `git commit` con distintas situaciones reales: archivos nuevos, archivos modificados, y el uso de dos formas de escribir el commit. Tambien se refuerza el flujo completo de staging y commit aplicado a multiples funcionalidades de forma organizada.

---

## Puntos clave explicados

- **Verificar el estado antes de todo con git status**
  Antes de hacer cualquier accion, es buena practica ejecutar `git status` para saber si hay archivos pendientes de agregar al staging o pendientes de commit. Si dice "nothing to commit, working tree clean", el repositorio esta al dia.

- **Cuando un archivo es untracked**
  Si se crea un archivo nuevo y se ejecuta `git status`, Git mostrara el mensaje "untracked files". Esto significa que el archivo existe en la carpeta de trabajo pero Git todavia no lo esta rastreando porque no ha sido agregado al staging.

- **Cuando un archivo es modified**
  Si se edita un archivo que ya habia sido commiteado, `git status` mostrara ese archivo como "modified". Significa que tiene cambios respecto a la ultima version guardada. Debe pasar por `git add` y luego `git commit` de nuevo.

- **Forma 1 de commit: con mensaje en linea**
  La forma mas comun y recomendada:
  ```
  git commit -m "descripcion del cambio"
  ```
  El mensaje va directamente en el mismo comando entre comillas.

- **Forma 2 de commit: sin mensaje (abre el editor)**
  Si se escribe solo `git commit` sin `-m`, Git abre un editor de texto en la terminal para que se escriba el mensaje. Hay que escribir el mensaje, luego presionar `Escape`, escribir `:wq` y presionar `Enter` para guardar y salir.

- **El commit informa cuantas lineas cambiaron**
  Al confirmar un commit, Git muestra un resumen: cuantos archivos cambiaron, cuantas lineas se insertaron y cuantas se borraron. Esto es informativo y ayuda a entender la magnitud del cambio.

- **Practica por funcionalidades**
  Se practica agregar archivos de la Funcionalidad 1 (index y main.js), hacer commit, luego agregar el archivo de la Funcionalidad 2 (cotizador.html) y hacer otro commit separado. Esto mantiene el historial organizado.

---

## Ejemplo sencillo

```
Escenario 1: archivo nuevo
git add empresa.html
git commit -m "Agregado archivo empresa.html"

Escenario 2: archivo modificado
(se edita empresa.html agregando mas contenido)
git add empresa.html
git commit -m "Archivo empresa modificado con parrafo, H4 y H5"

Escenario 3: commit sin -m (abre editor)
git add .
git commit
(se escribe el mensaje en el editor)
(se presiona Escape, luego se escribe :wq y Enter para guardar y salir)
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `git status` | Muestra si hay archivos sin rastrear, modificados o listos para commit |
| `untracked file` | Archivo nuevo que Git aun no esta rastreando porque no fue agregado al staging |
| `modified` | Estado de un archivo que ya existia y fue editado desde el ultimo commit |
| `git add nombre` | Agrega el archivo al staging para prepararlo para el commit |
| `git commit -m "mensaje"` | Forma rapida de hacer commit incluyendo el mensaje en la misma linea |
| `git commit` (sin -m) | Abre el editor de texto de la terminal para escribir el mensaje del commit |
| `:wq + Enter` | Comando para guardar y salir del editor de texto que abre `git commit` sin `-m` |
| `inserciones / borrados` | Informacion que Git muestra al hacer commit sobre cuantas lineas cambiaron |
| `ID del commit` | Codigo unico que Git asigna a cada commit para identificarlo |

---

## Resumen final en pocas palabras

El commit tiene dos formas de uso: con `-m` para escribir el mensaje directamente, y sin `-m` para escribirlo en un editor. Lo mas importante es hacer commits frecuentes, uno por funcionalidad, con mensajes claros. Esto genera un historial limpio que permite entender exactamente que cambio se hizo en cada momento.
