# Leccion 02: Creacion de Proyecto y Git Init

## Que se aprende en esta leccion?

En esta leccion se aprende el flujo completo de trabajo con Git desde la interfaz de VS Code: agregar archivos al staging, ver las diferencias antes del commit, hacer commits, publicar el repositorio en GitHub y hacer push y pull, todo desde la pestaña "Control de codigo fuente".

---

## Puntos clave explicados

- **Etiquetas de estado de los archivos**
  VS Code muestra una letra junto a cada archivo para indicar su estado: `U` (Untracked: sin seguimiento, archivo nuevo no agregado), `A` (Added: agregado al staging pero sin commit), `M` (Modified: archivo ya rastreado que tiene cambios sin confirmar).

- **Ver el log de comandos Git en tiempo real**
  En la pestana "Salida" del terminal integrado, seleccionando el filtro "Git", se puede ver en tiempo real que comandos Git esta ejecutando VS Code por detras al usar la interfaz. Es una forma util de entender la correspondencia entre la interfaz y los comandos.

- **Agregar al staging de forma selectiva o masiva**
  Se puede agregar un archivo individual al staging haciendo clic en el "+" junto a su nombre. O se puede agregar todos los archivos con cambios a la vez haciendo clic en el "+" que aparece al lado del titulo "Cambios". La recomendacion es hacerlo por funcionalidad, no todo junto.

- **Ver diferencias antes del commit**
  Al hacer clic sobre el nombre de un archivo con cambios, VS Code abre una vista comparativa lado a lado: la version anterior a la izquierda y la version actual a la derecha. El codigo eliminado aparece en rojo y el nuevo en verde. Esto permite revisar antes de confirmar.

- **Descartar cambios**
  Con el icono de flecha curva (descartar) junto a un archivo se pueden revertir todos los cambios y volver al estado del ultimo commit. Equivale a `git restore nombre_archivo`. Hay que tener cuidado porque el cambio se pierde permanentemente.

- **Hacer commits desde VS Code**
  En la caja de texto de la pestaña de control de versiones se escribe el mensaje del commit. El boton desplegable junto a "Confirmacion" (Commit) ofrece varias opciones: solo commit local, commit + push, o commit + sincronizar (pull primero, luego push).

- **Publicar el repositorio en GitHub (primer push)**
  Cuando aun no hay repositorio remoto, despues del primer commit aparece el boton "Publicar rama". VS Code solicita autorizacion con GitHub, muestra las opciones de publico o privado y crea el repositorio automaticamente con el nombre de la carpeta local.

- **Push y pull desde la interfaz**
  Las opciones "Incorporar cambios" (pull) e "Insertar" (push) estan disponibles en el menu de tres puntos de la pestaña de control de versiones. Tambien aparece un indicador en la barra inferior con el numero de commits pendientes de subir o bajar.

---

## Ejemplo sencillo

```
Flujo completo commit + push desde VS Code:

Estado inicial: index.html (M), ejemplo.json (U)

Revisar cambios:
Clic en index.html -> vista comparativa (rojo = eliminado, verde = nuevo)

Agregar al staging:
Clic en "+" junto a cada archivo, o "+" junto a "Cambios" para todos

Hacer commit:
Escribir mensaje: "Creado index y ejemplo.json con modificaciones"
-> Clic en "Confirmacion"

Publicar en GitHub (primera vez):
-> Boton "Publicar rama"
-> Autorizar VS Code con cuenta GitHub
-> Elegir "Publicar a GitHub publico"
-> Repositorio creado automaticamente

Commits siguientes:
-> "Incorporar cambios" = pull
-> "Insertar" = push
-> "Confirmar todo y sincronizar" = commit + pull + push
```

---

## Funciones, palabras clave o elementos importantes

| Termino en VS Code | Equivalente Git | Explicacion |
|---|---|---|
| Etiqueta `U` | Untracked | Archivo nuevo, sin seguimiento |
| Etiqueta `A` | Staged (new) | Archivo nuevo ya agregado al staging |
| Etiqueta `M` | Modified | Archivo existente con cambios sin confirmar |
| `+` junto al archivo | `git add archivo` | Agrega ese archivo al staging |
| `+` junto a "Cambios" | `git add .` | Agrega todos los archivos modificados al staging |
| Vista comparativa | `git diff` | Muestra los cambios antes del commit |
| Descartar cambios | `git restore` | Revierte los cambios del archivo al ultimo commit |
| `Confirmacion` | `git commit` | Hace el commit al repositorio local |
| `Publicar rama` | `git push -u origin main` | Primer push que crea y conecta con el repositorio remoto |
| `Incorporar cambios` | `git pull` | Trae los cambios del remoto al local |
| `Insertar` | `git push` | Sube los commits locales al remoto |
| `Confirmar y sincronizar` | `git commit + pull + push` | Todo en un paso |

---

## Resumen final en pocas palabras

VS Code permite gestionar todo el ciclo Git desde la interfaz: revisar cambios con la vista comparativa, agregar al staging con el boton "+", hacer commit escribiendo el mensaje y publicar en GitHub con un clic. El menu de tres puntos contiene todas las operaciones avanzadas (push, pull, sync). La pestana "Salida > Git" muestra los comandos que VS Code ejecuta en segundo plano, lo que ayuda a entender la correspondencia con la terminal.
