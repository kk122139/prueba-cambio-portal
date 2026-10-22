# Leccion 03: Git Clone

## Que se aprende en esta leccion?

En esta leccion se aprende el comando `git clone`, que permite descargar una copia completa de un repositorio remoto (por ejemplo desde GitHub) al computador local. Es el punto de partida cuando se quiere trabajar en un proyecto que ya existe.

---

## Puntos clave explicados

- **Que es git clone**
  Es un comando que copia un repositorio remoto completo al computador local, incluyendo todos los archivos, el historial de cambios y las ramas. Es como "descargar" el proyecto con todo su contenido.

- **Cuando se usa git clone**
  Se usa cuando se quiere trabajar en un proyecto que ya existe en GitHub u otro servicio remoto. Por ejemplo, cuando alguien ingresa a un equipo de trabajo y necesita obtener el codigo base para empezar a trabajar.

- **Como obtener la URL del repositorio**
  En GitHub, dentro de cualquier repositorio, existe un boton llamado "Code" que muestra la URL para clonar. Esa URL termina con la extension `.git`. Esa es la URL que se pasa al comando `git clone`.

- **Como se ejecuta el comando**
  Se abre Git Bash en la carpeta donde se quiere guardar el proyecto, y se escribe:
  ```
  git clone URL_del_repositorio
  ```
  Al presionar Enter, Git descarga toda la carpeta del proyecto con su contenido dentro de la ubicacion actual.

- **Donde queda el proyecto clonado**
  Si se ejecuta `git clone` desde una carpeta general, Git crea una subcarpeta con el nombre del repositorio y pone todo ahi dentro. Si se abre Git Bash directamente desde la carpeta del proyecto destino, los archivos quedaran dentro de esa carpeta.

- **git clone vs git init**
  `git init` se usa cuando se empieza un proyecto nuevo desde cero en local. `git clone` se usa cuando el proyecto ya existe en remoto y se quiere traer una copia al computador.

---

## Ejemplo sencillo

```
1. Ir a GitHub y copiar la URL del repositorio (boton "Code" -> copiar URL)
2. Crear una carpeta en el escritorio, por ejemplo "test-git-clone"
3. Hacer clic derecho dentro de la carpeta -> "Open Git Bash here"
4. Escribir: git clone https://github.com/usuario/nombre-proyecto.git
5. Presionar Enter
6. La carpeta del proyecto aparecera clonada con todos sus archivos adentro
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `git clone URL` | Descarga una copia completa de un repositorio remoto al computador local |
| `URL del repositorio` | Direccion web del repositorio que se quiere clonar, obtenida desde GitHub |
| `extension .git` | Parte final de la URL del repositorio que indica que es un repositorio Git |
| `repositorio remoto` | El repositorio que esta en linea, por ejemplo en GitHub |
| `repositorio local` | La copia del proyecto que queda en el computador despues de clonar |
| `git clone` vs `git init` | Clone es para traer un proyecto existente desde remoto; init es para crear uno nuevo desde cero en local |

---

## Resumen final en pocas palabras

`git clone` es el comando que permite traer un repositorio remoto al computador local con un solo paso. Es fundamental cuando se trabaja en equipo o se quiere colaborar en un proyecto ya existente. Solo se necesita la URL del repositorio y ejecutar el comando desde la carpeta donde se quiere guardar el proyecto.
