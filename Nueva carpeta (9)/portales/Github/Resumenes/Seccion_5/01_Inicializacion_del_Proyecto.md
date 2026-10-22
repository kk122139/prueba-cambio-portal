# Leccion 01: Inicializacion del Proyecto

## Que se aprende en esta leccion?

En esta leccion se inicia el proyecto practico del curso: un formulario de contacto construido con HTML, CSS y JavaScript. Se explica el flujo general del proyecto colaborativo y se ejecutan los primeros pasos: crear la carpeta local, configurar Git e inicializar el repositorio.

---

## Puntos clave explicados

- **Contexto del proyecto**
  El proyecto simulara un entorno de trabajo real con dos usuarios. El usuario uno (el instructor) sera el encargado de crear el repositorio, configurar todo y desarrollar la estructura HTML y los estilos CSS. El usuario dos (un colaborador) se encargara de la parte de JavaScript, trabajando desde otro computador.

- **Por que ir subiendo a GitHub continuamente**
  Una buena practica es hacer push a GitHub frecuentemente, no solo al final. Si un colaborador necesita bajar el proyecto para empezar a trabajar y los archivos no estan subidos, no podra hacerlo. Subir seguido mantiene el repositorio remoto actualizado para todo el equipo.

- **Crear la carpeta local del proyecto**
  Se crea una carpeta llamada `formulario-contacto` en el disco local. Esta sera el directorio de trabajo del proyecto.

- **Abrir la terminal desde VS Code**
  En Windows 11 se puede abrir el terminal directamente desde VS Code sin necesidad de Git Bash, usando la opcion "Abrir en terminal". Los comandos de Git son los mismos independientemente del terminal que se use.

- **Verificar la configuracion de Git**
  Si Git ya fue configurado globalmente en una instalacion anterior, no es necesario volver a configurarlo. Se puede verificar con `git config --list` para confirmar que el usuario y el email ya estan registrados.

- **Inicializar el repositorio**
  Con `git init` se inicializa el repositorio local en la carpeta del proyecto. Se crea la carpeta oculta `.git` que Git usa internamente.

- **Primer git add y git commit**
  Aunque todavia no hay archivos de codigo, se puede hacer un `git add .` y `git commit -m "Inicializacion del proyecto Formulario de contacto"` para registrar el punto de partida del proyecto.

---

## Ejemplo sencillo

```
1. Crear carpeta: formulario-contacto
2. Abrir con VS Code
3. Abrir terminal integrado
4. Verificar Git: git --version
5. Verificar configuracion: git config --list
6. Inicializar repositorio: git init
7. git add .
8. git commit -m "Inicializacion del proyecto Formulario de contacto"
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `git --version` | Verifica que Git esta instalado y muestra la version |
| `git config --list` | Muestra la configuracion actual de Git (usuario, email, etc.) |
| `git config --global user.name` | Configura el nombre del usuario (solo necesario la primera vez) |
| `git init` | Inicializa el repositorio local en la carpeta actual |
| `git add .` | Agrega todos los archivos al area de staging |
| `git commit -m "msg"` | Confirma los cambios en el repositorio local |

---

## Resumen final en pocas palabras

Se inicia el proyecto practico creando la carpeta local, verificando la configuracion de Git e inicializando el repositorio con `git init`. Se hace el primer commit aunque todavia no haya archivos de codigo, marcando el punto de partida. La clave es entender que en un proyecto colaborativo se debe hacer push a GitHub frecuentemente para que todos los integrantes del equipo puedan acceder al trabajo actualizado.
