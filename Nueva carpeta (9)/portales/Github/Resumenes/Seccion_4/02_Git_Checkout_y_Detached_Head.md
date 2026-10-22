# Leccion 02: Git Checkout y Detached Head

## Que se aprende en esta leccion?

En esta leccion se aprende a usar `git checkout` con el ID de un commit especifico para "volver en el tiempo" y ver el estado del proyecto en un punto anterior del historial. Se explica el estado especial llamado "Detached HEAD", sus implicaciones y como manejarlo correctamente.

---

## Puntos clave explicados

- **Volver a un commit anterior con git checkout**
  Es posible usar `git checkout` seguido del ID de un commit (obtenido con `git log --oneline`) para mover el proyecto a ese punto en el historial. Los archivos que se crearon despues de ese commit desaparecen temporalmente del editor porque en ese momento no existian.

- **Que es Detached HEAD**
  Normalmente HEAD apunta a una rama (como `master`). Cuando se hace checkout a un commit especifico por su ID, el HEAD deja de apuntar a una rama y pasa a apuntar directamente a ese commit. A esto se le llama "Detached HEAD" (HEAD desconectado). En este estado es posible ver el codigo y hacer pruebas, pero con limitaciones.

- **Por que no se recomienda modificar codigo en Detached HEAD**
  Si se hacen commits estando en Detached HEAD y luego se vuelve a la rama principal (`git checkout master`), esos commits quedan "huerfanos" y se pierden. Git los elimina al mover el HEAD de regreso a una rama, ya que no pertenecen a ninguna rama.

- **Como recuperar el historial completo**
  Si se hizo checkout a un commit anterior y se quiere volver a la version actual del proyecto, simplemente se ejecuta `git checkout master` (o el nombre de la rama principal). El proyecto vuelve al estado mas reciente y todos los commits originales se recuperan.

- **Uso util de Detached HEAD: analisis y pruebas**
  Volver a un commit anterior es util para analizar como estaba el codigo en ese momento, reproducir un error o hacer pruebas experimentales. Pero esas pruebas no deben conservarse en la rama principal.

- **Como conservar los cambios hechos en Detached HEAD**
  Si se hacen commits en Detached HEAD y se quiere conservarlos, la unica forma es crear una nueva rama desde ese punto con `git branch nombre_rama`. Los cambios quedan en esa rama y se puede hacer merge luego si es necesario.

---

## Ejemplo sencillo

```
Ver historial:
git log --oneline
  abc1234 Agregado H4
  def5678 Agregado H3
  ghi9012 Agregado H2    <- quiero ir aqui
  jkl3456 Agregado H1

Ir al commit del H2:
git checkout ghi9012
-> Desaparece H3 y H4 del editor
-> HEAD esta en modo Detached

Volver a la version actual:
git checkout master
-> Vuelven a aparecer H3 y H4
-> HEAD vuelve a la rama master

Conservar cambios experimentales:
(estando en Detached HEAD, despues de hacer commits de prueba)
git branch rama-cambios-experimentales
-> Los commits quedan guardados en esa nueva rama
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `git checkout ID_commit` | Mueve el proyecto al estado del commit indicado por su ID |
| `git log --oneline` | Muestra el historial de commits con su ID abreviado |
| `Detached HEAD` | Estado en que el HEAD apunta a un commit especifico y no a una rama |
| `HEAD` | Apuntador que indica el commit y la rama en los que se esta trabajando |
| `git checkout master` | Regresa al estado actual de la rama principal y sale del modo Detached HEAD |
| `git branch nombre_rama` | Crea una nueva rama desde el punto actual, util para conservar cambios hechos en Detached HEAD |

---

## Resumen final en pocas palabras

`git checkout ID_commit` permite viajar a un punto anterior del historial, pero deja el HEAD en un estado especial llamado "Detached HEAD". En ese estado se pueden hacer pruebas y analizar el codigo, pero si se quieren conservar los cambios hay que crear una rama nueva con `git branch`. Para volver al estado actual simplemente se hace `git checkout master`.
