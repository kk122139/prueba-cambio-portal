# Leccion 01: Configurar e Iniciar Nuevo Repositorio

## Que se aprende en esta leccion?

En esta leccion se repasa el flujo completo para configurar Git en un equipo nuevo, inicializar un repositorio desde cero y hacer varios commits paso a paso. Se practica el ciclo basico de trabajo: crear archivos, agregarlos al staging y confirmarlos con commits descriptivos, construyendo un historial organizado desde el principio.

---

## Puntos clave explicados

- **Configurar Git en un equipo nuevo**
  Antes de usar Git en un computador donde nunca se ha configurado, es necesario registrar el nombre de usuario y el correo electronico con `git config --global`. Esta configuracion es lo que aparecera asociado a cada commit que se haga desde ese equipo.

- **Verificar si existe un repositorio**
  Al abrir Git Bash en una carpeta vacia y ejecutar `git status`, Git avisara que no existe ningun repositorio en ese directorio. Esto confirma que hay que inicializarlo.

- **Inicializar el repositorio con git init**
  El comando `git init` crea el repositorio de Git dentro de la carpeta actual. Al ejecutarlo, aparece la carpeta oculta `.git` que Git usa internamente para rastrear todos los cambios.

- **Ver carpetas ocultas en Windows**
  La carpeta `.git` es oculta por defecto. Para verla en Windows 11, hay que ir a "Ver > Mostrar > Elementos ocultos" en el explorador de archivos.

- **Crear archivos y practicar el ciclo add-commit**
  Se crea un archivo `index.html`, se agrega al staging con `git add .` y se confirma con `git commit -m "mensaje"`. Luego se repite el ciclo varias veces agregando contenido al archivo (H1, H2, H3, H4), cada cambio con su propio commit descriptivo.

- **Revisar el historial con git log --oneline**
  Al final, se ejecuta `git log --oneline` para ver todos los commits realizados en una sola linea por cada uno. Esto permite verificar que el historial quedo bien documentado y organizado.

---

## Ejemplo sencillo

```
1. Configurar Git (equipo nuevo):
   git config --global user.name "Render Dos Web"
   git config --global user.email "admin@render2web.com"

2. Inicializar repositorio:
   git init

3. Crear archivo index.html y agregar contenido basico
4. git add .
5. git commit -m "Creado el HTML"

6. Agregar H1 al archivo, guardar
7. git add .
8. git commit -m "Agregado H1"

9. Repetir el proceso para H2, H3 y H4 con commits separados

10. Ver el historial:
    git log --oneline
    -> 5 commits en orden cronologico
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `git config --global user.name` | Configura el nombre del usuario que aparecera en los commits |
| `git config --global user.email` | Configura el correo del usuario que aparecera en los commits |
| `git status` | Muestra si existe un repositorio y que archivos tienen cambios pendientes |
| `git init` | Inicializa un repositorio Git en la carpeta actual |
| `carpeta .git` | Carpeta oculta que Git crea al inicializar el repositorio, no debe borrarse |
| `git add .` | Agrega todos los archivos modificados al area de staging |
| `git commit -m "mensaje"` | Guarda los cambios del staging en el repositorio local |
| `git log --oneline` | Muestra el historial de commits en formato compacto, una linea por commit |

---

## Resumen final en pocas palabras

Antes de usar Git en un equipo nuevo hay que configurar el usuario con `git config`. Luego se inicializa el repositorio con `git init` y se empieza a trabajar con el ciclo habitual: crear o editar archivos, agregar al staging con `git add` y confirmar con `git commit`. Hacer un commit separado por cada cambio significativo construye un historial limpio y facil de entender.
