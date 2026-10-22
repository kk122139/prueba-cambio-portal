# Leccion 10: Git Fetch

## Que se aprende en esta leccion?

En esta leccion se presenta de forma introductoria el comando `git fetch`, explicando en que se diferencia de `git pull`. Ambos comandos traen cambios desde el repositorio remoto, pero con un comportamiento distinto respecto a la rama local del desarrollador.

---

## Puntos clave explicados

- **Que es git fetch**
  Es un comando que descarga los cambios desde el repositorio remoto al repositorio local, pero no los aplica automaticamente en la rama local de trabajo. Los cambios quedan disponibles para revisarlos antes de fusionarlos.

- **La diferencia clave con git pull**
  `git pull` descarga los cambios y los fusiona directamente en la rama local en un solo paso. `git fetch` solo descarga y detiene el proceso ahi, dejando al desarrollador decidir cuando y si fusionar esos cambios.

- **Para que sirve git fetch**
  Es util cuando se quiere ver que cambios llegaron desde el remoto sin modificar inmediatamente el codigo que se esta trabajando. Permite revisar las diferencias antes de integrarlas y asi prevenir conflictos inesperados.

- **El proceso con git fetch requiere un paso adicional**
  Despues de ejecutar `git fetch`, si se quiere aplicar los cambios a la rama local, se debe ejecutar `git merge` manualmente. Con `git pull` esto ocurre automaticamente.

- **Resumen de diferencias**
  - `git pull`: descarga + fusiona en la rama local automaticamente (un solo paso)
  - `git fetch`: descarga los cambios pero no los fusiona en la rama local (queda a mitad del camino)

- **Esta leccion es introductoria**
  El instructor aclara que el uso practico de `git fetch` se vera mas adelante en el curso. Por ahora, el objetivo es entender conceptualmente como funciona y en que se diferencia de `git pull`.

---

## Ejemplo sencillo

```
Con git pull (todo automatico):
git pull origin rama-principal
-> Descarga los cambios del remoto Y los fusiona en la rama local. Listo.

Con git fetch (mas control):
git fetch origin
-> Descarga los cambios del remoto, pero NO los aplica en la rama local todavia.
-> El desarrollador puede revisar los cambios.
-> Si esta de acuerdo, ejecuta git merge para aplicarlos.
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `git fetch` | Descarga los cambios del repositorio remoto sin fusionarlos en la rama local |
| `git pull` | Descarga los cambios del remoto Y los fusiona automaticamente en la rama local |
| `git merge` | Comando que fusiona manualmente los cambios descargados con `git fetch` en la rama local |
| `Rama local` | La copia de la rama en el computador del desarrollador |
| `Fusion automatica` | Lo que hace `git pull`: aplica los cambios sin intervenir manualmente |
| `Referencias remotas` | Informacion sobre el estado del repositorio remoto que Git guarda localmente (como `origin/main`) |
| `Control sobre la fusion` | Ventaja de `git fetch`: permite revisar los cambios antes de aplicarlos |

---

## Resumen final en pocas palabras

`git fetch` trae los cambios del repositorio remoto al repositorio local, pero no los aplica directamente en la rama de trabajo. Es como un paso intermedio que da mas control: el desarrollador puede revisar los cambios antes de decidir fusionarlos con `git merge`. La diferencia principal con `git pull` es que pull hace todo automaticamente en un solo paso.
