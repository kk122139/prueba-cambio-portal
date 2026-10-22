# Leccion 10: Git Stash

## Que se aprende en esta leccion?

En esta leccion se aprende el comando `git stash`, que permite guardar temporalmente cambios que estan en progreso sin necesidad de hacer un commit, para poder cambiar de rama o de tarea sin perder el trabajo acumulado. Tambien se aprenden los subcomandos para recuperar esos cambios guardados.

---

## Puntos clave explicados

- **El problema que resuelve git stash**
  A veces se esta trabajando en una funcionalidad a medias y llega una tarea urgente que obliga a cambiar de rama (por ejemplo, arreglar un bug en master). Como los cambios no estan listos para un commit, no se quieren perder pero tampoco incluir en la rama principal. `git stash` guarda esos cambios en un area temporal y deja el directorio de trabajo limpio.

- **Como guardar cambios con git stash**
  Si los cambios son archivos ya rastreados (modificados), simplemente se ejecuta `git stash`. Si hay archivos nuevos que todavia no han sido agregados al staging (untracked), se debe usar `git stash -u` para incluirlos tambien en el guardado temporal.

- **Ver lo guardado en el stash**
  El comando `git stash list` muestra todos los elementos guardados en el stash. Cada elemento tiene un identificador del tipo `stash@{0}`.

- **Recuperar los cambios: apply vs pop**
  Hay dos formas de recuperar los cambios del stash:
  - `git stash apply`: recupera los cambios y los vuelve al directorio de trabajo, pero los mantiene tambien en el stash. Se puede volver a aplicarlos si es necesario.
  - `git stash pop`: recupera los cambios Y los elimina del stash automaticamente. Es la opcion mas comun cuando ya no se necesita mantenerlos guardados.

- **El flujo de trabajo tipico con stash**
  1. Se esta trabajando en una rama y quedan cambios a medias
  2. Se ejecuta `git stash -u` para guardarlos temporalmente
  3. Se cambia a otra rama y se resuelve la tarea urgente
  4. Se vuelve a la rama original
  5. Se ejecuta `git stash pop` o `git stash apply` para recuperar el trabajo

---

## Ejemplo sencillo

```
Escenario: se esta trabajando en la rama "suscripcion" con un archivo
suscripcion.html a medio completar. Llega una tarea urgente en master.

Paso 1: guardar los cambios temporalmente
git stash -u
-> El archivo suscripcion.html queda guardado en el stash
-> El directorio queda limpio

Paso 2: cambiar de rama y resolver la urgencia
git switch master
(se hace el arreglo y el commit del bug)

Paso 3: volver a la rama original
git switch suscripcion

Paso 4: recuperar el trabajo guardado
git stash list
-> stash@{0}: ...guardado

git stash pop
-> El archivo suscripcion.html vuelve al directorio de trabajo
-> Se elimina del stash automaticamente

Continuar con el trabajo normalmente:
git add .
git commit -m "Funcionalidad suscripcion completada"
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `git stash` | Guarda temporalmente los cambios de archivos ya rastreados (tracked) |
| `git stash -u` | Guarda tambien los archivos nuevos no rastreados (untracked) |
| `git stash list` | Muestra todos los elementos guardados en el stash |
| `git stash apply` | Recupera los cambios del stash sin eliminarlos del stash |
| `git stash pop` | Recupera los cambios del stash y los elimina del stash |
| `stash@{0}` | Identificador del primer elemento guardado en el stash |

---

## Resumen final en pocas palabras

`git stash` es la herramienta ideal para "pausar" el trabajo en curso sin hacer un commit. Guarda los cambios en un area temporal, deja el directorio limpio y permite cambiar de contexto rapidamente. Cuando se quiere retomar el trabajo, `git stash pop` recupera los cambios y los elimina del stash en un solo paso.
