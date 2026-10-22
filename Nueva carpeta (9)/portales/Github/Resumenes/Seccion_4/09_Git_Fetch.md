# Leccion 09: Git Fetch

## Que se aprende en esta leccion?

En esta leccion se practica el uso real de `git fetch`, aplicandolo a un escenario donde se hicieron cambios directamente en GitHub (repositorio remoto) y no se tienen en el repositorio local. Se compara su comportamiento con `git pull` para entender la diferencia en la practica.

---

## Puntos clave explicados

- **Repaso: que hace git fetch**
  Descarga los cambios del repositorio remoto y actualiza las referencias remotas en el repositorio local (por ejemplo, actualiza `origin/master`), pero NO aplica esos cambios en la carpeta de trabajo local ni en la rama activa.

- **Diferencia practica con git pull**
  `git pull` descarga y aplica los cambios automaticamente en la rama local y el directorio de trabajo. `git fetch` solo trae los datos al repositorio local pero los deja "en espera" sin fusionarlos, permitiendo revisar antes de aplicar.

- **Escenario de la leccion**
  Se crea un archivo CSS directamente en GitHub (simulando que otro colaborador hizo un cambio en el remoto). En el repositorio local no existe ese archivo. Ejecutar `git fetch` trae los datos del remoto pero el archivo nuevo todavia no aparece en el directorio de trabajo local.

- **Como ver los cambios descargados por fetch**
  Despues del fetch se puede usar `git checkout origin/master` para ir al estado del remoto y verificar que los cambios estan ahi. Esto pone el HEAD en modo Detached, solo para revision.

- **git pull completa la sincronizacion**
  Para que el archivo nuevo aparezca finalmente en el directorio de trabajo local, hay que ejecutar `git pull origin master`. Este si trae todo y lo aplica directamente, quedando el repositorio local completamente sincronizado con el remoto.

- **Cuando conviene usar fetch en lugar de pull**
  Cuando se quiere revisar que cambios hay en el remoto antes de aplicarlos, para evitar fusiones automaticas que podrian generar conflictos inesperados.

---

## Ejemplo sencillo

```
Escenario: se creo un archivo "estilos-temporales.css" directamente en GitHub.
En local no existe ese archivo.

Paso 1: descargar los cambios sin aplicarlos
git fetch
-> Git actualiza origin/master pero el archivo NO aparece en local todavia

Paso 2: verificar (opcional, modo Detached HEAD)
git checkout origin/master
-> Se puede ver el archivo, pero en modo lectura

Paso 3: aplicar los cambios al directorio de trabajo
git pull origin master
-> Ahora si aparece "estilos-temporales.css" en la carpeta local
-> El repositorio local queda sincronizado con GitHub
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `git fetch` | Descarga los cambios del remoto al repositorio local sin aplicarlos en la rama activa |
| `git pull origin rama` | Descarga y aplica los cambios del remoto directamente en la rama local |
| `origin/master` | Referencia al estado de la rama master en el repositorio remoto despues del fetch |
| `git checkout origin/master` | Permite ver el estado del remoto tras el fetch (modo Detached HEAD) |
| `git log --oneline` | Util para comparar el historial local con el del remoto y ver que commits faltan |

---

## Resumen final en pocas palabras

`git fetch` trae los cambios del repositorio remoto pero no los aplica en la carpeta de trabajo. Para verlos en accion es necesario hacer `git pull` despues, que si completa la sincronizacion. Fetch es util cuando se quiere inspeccionar los cambios antes de fusionarlos, mientras que pull lo hace todo de una sola vez.
