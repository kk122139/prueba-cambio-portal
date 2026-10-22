# Leccion 03: Interfaz Git en Visual Studio

## Que se aprende en esta leccion?

En esta leccion se presentan las dos herramientas principales de la interfaz Git en Visual Studio 2022: "Cambios de Git" y "Repositorio de Git". Estas dos ventanas son el centro de operaciones para trabajar con control de versiones desde el IDE.

---

## Puntos clave explicados

- **Como acceder a las herramientas Git**
  Ambas ventanas se abren desde el menu "Ver" en la barra superior: "Ver > Cambios de Git" y "Ver > Repositorio de Git". Tambien aparecen como pestanas en el panel inferior del IDE.

- **Ventana "Cambios de Git"**
  Es la ventana principal para el flujo de trabajo diario. Desde aqui se puede: ver que archivos han sido modificados, agregar archivos al staging (area de preparacion), hacer commits, hacer push a GitHub y hacer stash (guardar cambios temporalmente). Es el equivalente visual de `git add`, `git commit` y `git push`.

- **Ventana "Repositorio de Git"**
  Es la ventana de vision general del repositorio. Muestra: el historial completo de commits (local y remoto), las ramas locales y remotas, los commits "salientes" (pendientes de push) y los commits "entrantes" (disponibles en GitHub para hacer pull). Desde aqui tambien se pueden crear nuevas ramas.

- **Commits salientes y entrantes**
  En la ventana "Repositorio de Git" hay dos indicadores clave: "Salientes" son los commits que estan en el repositorio local pero todavia no se han enviado a GitHub (pendientes de push). "Entrantes" son los commits que existen en GitHub pero que todavia no estan en el repositorio local (disponibles para pull).

- **Rama actual en la barra inferior**
  En la parte inferior del IDE siempre aparece el nombre de la rama en la que se esta trabajando actualmente. Haciendo clic en ese nombre se puede cambiar de rama o crear una nueva.

- **Ramas locales vs remotas**
  En la ventana "Repositorio de Git" se pueden ver por separado las ramas del repositorio local y las ramas del repositorio remoto (GitHub). Desde ahi se pueden crear nuevas ramas y hacer merge.

---

## Ejemplo sencillo

```
Acceder a las herramientas:
Ver -> Cambios de Git    (para commits, staging, push)
Ver -> Repositorio de Git  (para historial, ramas, entrantes/salientes)

En "Repositorio de Git":
- Historial local: agregar .gitignore, agregar archivos del proyecto
- Salientes: 0 (nada pendiente de push)
- Entrantes: 0 (nada por bajar desde GitHub)
- Ramas locales: master
- Ramas remotas: origin/master
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Elemento | Explicacion |
|---|---|
| `Cambios de Git` | Ventana para staging, commits y push (equivale a git add + git commit + git push) |
| `Repositorio de Git` | Ventana con historial completo, ramas y estado sincronizacion local/remoto |
| `Salientes` | Commits en el repo local que aun no se han enviado a GitHub (pendiente de push) |
| `Entrantes` | Commits en GitHub que aun no estan en el repo local (disponibles para pull) |
| `Rama activa` | Nombre de la rama mostrado en la barra inferior del IDE |
| `Ramas locales / remotas` | Separacion visual en "Repositorio de Git" entre ramas del equipo y de GitHub |

---

## Resumen final en pocas palabras

Las dos ventanas esenciales para trabajar con Git en Visual Studio son "Cambios de Git" (para el flujo diario: staging, commits, push) y "Repositorio de Git" (para vision global: historial, ramas, estado de sincronizacion). Los indicadores de commits "salientes" y "entrantes" permiten saber en todo momento que esta pendiente de enviar o de bajar entre el repositorio local y GitHub.
