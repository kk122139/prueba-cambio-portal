# Leccion 12: Ver Historico de Commits

## Que se aprende en esta leccion?

En esta leccion se exploran las herramientas avanzadas del panel "Repositorio de Git" en Visual Studio para trabajar con el historial de commits: comparar commits entre si, crear ramas a partir de commits especificos, hacer checkout a un commit anterior para experimentar y mantener el repositorio sincronizado con pull.

---

## Puntos clave explicados

- **Comparar dos commits entre si**
  En el historial de commits de "Repositorio de Git" se puede seleccionar dos commits con clic (aparecen resaltados en blanco) y luego hacer clic derecho > "Comparar confirmaciones". Se abre una vista que muestra exactamente que cambio entre esos dos puntos del historial. Es muy util para revisar la evolucion del codigo entre versiones.

- **Crear una rama a partir de un commit especifico**
  Desde el historial de commits se puede hacer clic derecho sobre cualquier commit y seleccionar "Nueva rama". La nueva rama se creara basada en ese commit especifico, no en el ultimo estado de ninguna rama. Visual Studio toma automaticamente el ID del commit como punto de partida.

- **Checkout a un commit: volver en el tiempo**
  Haciendo clic derecho sobre un commit en el historial y eligiendo "Extraccion del repositorio" (equivalente a `git checkout ID_commit`) se puede ir al estado de la aplicacion en ese punto exacto. Esto deja el HEAD en modo Detached (desconectado). La opcion "Extraccion del repositorio desasociadas" lleva al estado de ese commit para hacer experimentos sin afectar ninguna rama.

- **Uso practico: experimentar sin perder el trabajo**
  Hacer checkout a un commit anterior permite ver como estaba la aplicacion en ese momento, reproducir bugs o probar funcionalidades. Al volver a master con "Extraccion del repositorio" o cambiando de rama, la aplicacion regresa al estado actual y todos los commits siguen intactos.

- **Mantener el repositorio local actualizado con pull**
  Si se hicieron cambios en GitHub (por ejemplo, un merge de pull request que el local todavia no tiene), el historial local mostrara menos commits que el remoto. La solucion es ejecutar un pull desde "Cambios de Git" o "Repositorio de Git" para sincronizar. Siempre es recomendable hacer pull antes de empezar a trabajar.

---

## Ejemplo sencillo

```
Comparar dos commits:
Historial en "Repositorio de Git"
-> Clic en commit A, luego clic en commit B (aparecen resaltados)
-> Clic derecho -> "Comparar confirmaciones"
-> Se muestra vista con los cambios entre ambos commits

Checkout a un commit anterior (experimental):
Historial -> clic derecho sobre commit antiguo
-> "Extraccion del repositorio desasociadas"
-> Confirmar
-> La aplicacion muestra el estado de ese momento
-> Para volver: clic en master en el panel de ramas
-> Todo vuelve al estado actual

Crear rama desde un commit:
Historial -> clic derecho sobre el commit
-> "Nueva rama"
-> Escribir nombre de la nueva rama
-> La rama se crea basada en ese commit especifico (toma su ID)

Sincronizar con pull:
Si GitHub tiene mas commits que el local:
-> "Cambios de Git" -> flecha hacia abajo (pull)
-> El historial local se actualiza
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Elemento | Equivalente Git | Explicacion |
|---|---|---|
| `Comparar confirmaciones` | `git diff ID1 ID2` | Muestra los cambios entre dos commits seleccionados |
| `Nueva rama` (desde historial) | `git checkout -b nombre ID` | Crea una rama a partir de un commit especifico |
| `Extraccion del repositorio` | `git checkout ID` | Mueve al estado del commit indicado (puede activar Detached HEAD) |
| `Extraccion desasociadas` | `git checkout --detach ID` | Checkout a un commit para experimentos en modo Detached HEAD |
| Pull desde historial | `git pull` | Sincroniza el repositorio local con los cambios del remoto |

---

## Resumen final en pocas palabras

El historial de commits en "Repositorio de Git" no es solo informativo: permite comparar cualquier par de commits para ver que cambio, crear nuevas ramas desde puntos especificos del historial y hacer checkout a estados anteriores de la aplicacion para experimentar sin riesgo. Volver a master restaura el estado actual. Siempre es buena practica hacer pull regularmente para que el historial local refleje todo lo que esta en GitHub.
