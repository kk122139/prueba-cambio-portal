# Leccion 09: Trabajo del Colaborador Script JS y Fusionar Rama

## Que se aprende en esta leccion?

En esta leccion se simula el trabajo del colaborador (usuario dos) desde otro computador. Se clona el repositorio, se crea una rama de trabajo, se desarrolla la funcionalidad de JavaScript con validaciones del formulario, se hace commit y merge local, siguiendo el flujo colaborativo completo.

---

## Puntos clave explicados

- **El colaborador clona el repositorio**
  El usuario dos abre Git Bash en su computador, navega a su carpeta de trabajo y ejecuta `git clone URL_del_repositorio`. Esto descarga una copia completa del repositorio con todos los archivos y el historial de commits.

- **Atencion al directorio al clonar**
  Al hacer `git clone`, Git crea una subcarpeta con el nombre del repositorio dentro del directorio actual. Es importante abrir la terminal dentro de esa subcarpeta para ejecutar los comandos de Git correctamente.

- **Verificar el estado inicial**
  Despues de clonar, el colaborador ejecuta `git status`, `git log --oneline` y `git branch` para confirmar que todo esta correcto y que esta en la rama master con el historial completo.

- **Crear una rama para el trabajo de JavaScript**
  Se crea la rama con `git branch feature/script-js` y se cambia a ella con `git checkout feature/script-js` (o `git switch`). Verificar con `git branch` que ya se esta en la rama correcta.

- **Crear el archivo script.js**
  Se crea el archivo `script.js` en VS Code. Ademas, se edita `formulario.html` para agregar la llamada al script con la etiqueta `<script src="script.js">`.

- **Funcionalidad JavaScript implementada**
  El script contiene la logica de validacion del formulario:
  - Selecciona todos los campos obligatorios (nombre, email, mensaje, etc.)
  - Al hacer clic en el boton de envio, verifica si los campos estan vacios
  - Si todo esta lleno, muestra el div de notificacion "Mensaje enviado con exito"
  - Si falta algun campo, lanza un `alert` con "Por favor completa todos los campos obligatorios"

- **Commit en la rama feature**
  Se hace `git add .`, `git commit -m "Agregado codigo funcionalidad JavaScript"` estando en la rama `feature/script-js`.

- **Merge a master y eliminar la rama**
  Se cambia a master con `git checkout master`, se hace `git merge feature/script-js` (Fast Forward), se verifica que el archivo `script.js` aparece en master, y se elimina la rama con `git branch -d feature/script-js`.

---

## Ejemplo sencillo

```
Clonar el repositorio (usuario dos, otro PC):
git clone https://github.com/usuario/formulario-contacto.git

Navegar a la subcarpeta creada por git clone y abrir terminal ahi

Crear rama de trabajo:
git branch feature/script-js
git checkout feature/script-js

Crear script.js con las validaciones del formulario
Editar formulario.html para cargar el script

Hacer commit:
git add .
git commit -m "Agregado codigo funcionalidad JavaScript"

Merge a master:
git checkout master
git merge feature/script-js
-> Fast forward

Eliminar la rama:
git branch -d feature/script-js
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `git clone URL` | Descarga el repositorio remoto y crea una copia local completa |
| `feature/script-js` | Nombre de la rama de trabajo del colaborador para la funcionalidad JS |
| `git checkout nombre` | Cambia a la rama indicada (equivalente a git switch) |
| `script.js` | Archivo JavaScript con las validaciones del formulario de contacto |
| `<script src="script.js">` | Llamada al archivo JS desde el HTML |
| `git merge feature/script-js` | Fusiona los cambios de la rama JS en master (desde master) |
| `git branch -d nombre` | Elimina la rama local ya fusionada |

---

## Resumen final en pocas palabras

El colaborador clona el repositorio, crea una rama para su tarea (JavaScript), desarrolla el script de validaciones, hace commit y luego fusiona su rama a master con merge. Al finalizar elimina la rama. El flujo es identico al del usuario uno con los estilos CSS. Lo que falta es subir estos cambios a GitHub, lo cual se desarrolla en la siguiente leccion.
