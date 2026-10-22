# Leccion 02: Practica de Comandos Git

## Que se aprende en esta leccion?

En esta leccion se practica de forma real, paso a paso, el ciclo de trabajo local con Git. Se crea una carpeta de proyecto, se inicializa el repositorio, se agregan archivos al staging y se confirman con un commit. Tambien se muestra como verificar el estado del repositorio y renombrar la rama principal.

---

## Puntos clave explicados

- **Crear la carpeta del proyecto**
  El punto de partida es crear una carpeta vacia en el computador. Esta carpeta sera el directorio de trabajo donde se guardaran todos los archivos del proyecto.

- **Abrir Git Bash en la carpeta del proyecto**
  En lugar de navegar con comandos hacia la carpeta, se puede hacer clic derecho dentro de la carpeta y seleccionar "Open Git Bash here". Esto abre la terminal directamente en esa ubicacion.

- **Inicializar el repositorio con git init**
  Al ejecutar `git init`, Git crea una carpeta oculta llamada `.git` dentro del proyecto. Esta carpeta es la que guarda todo el historial y el seguimiento de cambios. No debe borrarse.

- **La carpeta oculta .git**
  Es invisible por defecto en Windows. Para verla hay que activar la opcion de "Elementos ocultos" en el explorador de archivos. Contiene todos los datos internos que Git usa para funcionar.

- **Agregar archivos al staging con git add**
  Una vez creado un archivo (por ejemplo `index.html`), se usa `git add nombre_archivo` para pasarlo al area de staging. Si se usa `git add .` se agregan todos los archivos pendientes a la vez.

- **Confirmar con git commit**
  Luego de agregar archivos al staging, se ejecuta `git commit -m "mensaje"` para guardar esos cambios en el repositorio local. El mensaje debe ser descriptivo.

- **Verificar el estado con git status**
  Se usa constantemente para saber si hay archivos pendientes por agregar al staging o por hacer commit. Si dice "nothing to commit, working tree clean", el repositorio esta al dia.

- **Ver el historial con git log**
  Despues de hacer commits, `git log` muestra quien hizo cada cambio, en que fecha y con que mensaje. El autor aparece porque previamente se configuro con `git config`.

- **Renombrar la rama con git branch -M**
  Por defecto la rama se llama `master`. Se puede cambiar su nombre ejecutando `git branch -M nuevo_nombre`. Despues, `git status` confirmara que ya se trabaja en la rama con el nuevo nombre.

---

## Ejemplo sencillo

Flujo completo practicado en la leccion:

```
1. Crear carpeta "Proyecto uno" en el escritorio
2. Clic derecho dentro de la carpeta -> "Open Git Bash here"
3. git init                              (inicializa el repositorio)
4. Crear archivo index.html con un H1 "Bienvenidos"
5. git add index.html                    (agrega al staging)
6. git commit -m "Agregado proyecto y pagina index"  (guarda en repositorio)
7. git status                            (verifica que no hay pendientes)
8. git log                               (ve el historial del commit)
9. git branch -M principal               (renombra la rama a "principal")
10. git status                           (confirma el nuevo nombre de la rama)
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `git init` | Crea el repositorio Git en la carpeta actual y genera la carpeta oculta `.git` |
| `carpeta .git` | Carpeta oculta que guarda todo el historial y configuracion de Git. No debe borrarse |
| `git add nombre` | Agrega un archivo especifico al staging |
| `git add .` | Agrega todos los archivos pendientes al staging de una sola vez |
| `git commit -m "mensaje"` | Guarda los cambios del staging en el repositorio con un mensaje descriptivo |
| `git status` | Muestra que archivos estan pendientes o si el repositorio esta limpio |
| `git log` | Muestra el historial de commits con autor, fecha y mensaje |
| `git branch -M nombre` | Renombra la rama principal actual |
| `HEAD` | Indica la rama en la que se esta trabajando actualmente |
| `Directorio de trabajo` | La carpeta del proyecto donde se crean y editan los archivos |

---

## Resumen final en pocas palabras

En esta leccion se ejecuto por primera vez el ciclo completo de Git en modo local: crear carpeta, inicializar repositorio, crear archivos, agregarlos al staging y confirmarlos con un commit. Todo se hizo desde Git Bash sin necesidad de GitHub. Este ciclo es la base de todo el trabajo con Git.
