# Leccion 10: Eliminar Rama

## Que se aprende en esta leccion?

En esta leccion se aprende a eliminar ramas tanto del repositorio local como del repositorio remoto en GitHub, directamente desde la ventana "Repositorio de Git" en Visual Studio. Se elimina la rama `feature/suscripcion` una vez que su merge con master esta completado.

---

## Puntos clave explicados

- **Cuando eliminar una rama**
  Una rama se debe eliminar cuando ya se completo el merge de su trabajo a master y ya no se va a hacer mas trabajo en ella. Mantener ramas obsoletas ensucia el repositorio y dificulta la navegacion.

- **Eliminar la rama local**
  En la ventana "Repositorio de Git", en la seccion de ramas locales, se hace clic derecho sobre la rama a eliminar y se elige "Eliminar". Esto borra la rama del repositorio local solamente.

- **La rama remota sigue existiendo**
  Despues de eliminar la rama local, la rama en GitHub (repositorio remoto) sigue existiendo. Se puede verificar yendo al repositorio en GitHub y refrescando la pagina de ramas.

- **Eliminar la rama remota**
  En la ventana "Repositorio de Git", en la seccion de ramas remotas, se hace clic derecho sobre la rama y se elige "Eliminar". Visual Studio solicita confirmacion indicando el nombre de la rama y el remoto (origin) que se va a afectar. Al confirmar, la rama desaparece de GitHub.

- **Verificacion del resultado**
  Al refrescar el panel de ramas en Visual Studio, solo deben quedar las ramas que todavia estan en uso. En GitHub tambien desaparece la rama eliminada.

---

## Ejemplo sencillo

```
Escenario: feature/suscripcion ya fue mergeada a master, ya no se necesita

Paso 1 - Eliminar rama local:
Ver > Repositorio de Git
-> Ramas locales -> clic derecho sobre feature/suscripcion
-> "Eliminar" -> confirmado
-> Ya no aparece en ramas locales
-> Sigue apareciendo en remotas y en GitHub

Paso 2 - Eliminar rama remota:
-> Ramas remotas -> clic derecho sobre origin/feature-suscripcion
-> "Eliminar"
-> "¿Esta seguro de que desea eliminar feature/suscripcion del remoto origin?"
-> Confirmar Si
-> La rama desaparece de GitHub y del panel de remotas

Verificacion:
Refrescar GitHub -> solo quedan master y ramas activas
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Elemento | Explicacion |
|---|---|
| Ramas locales | Seccion en "Repositorio de Git" con las ramas del repositorio en el equipo |
| Ramas remotas | Seccion en "Repositorio de Git" con las ramas que existen en GitHub |
| `Eliminar` (rama local) | Clic derecho sobre la rama local -> Eliminar. Solo afecta al repositorio local |
| `Eliminar` (rama remota) | Clic derecho sobre la rama remota -> Eliminar. Borra la rama de GitHub |
| Confirmacion de eliminacion | Visual Studio pide confirmacion antes de eliminar la rama remota |

---

## Resumen final en pocas palabras

Eliminar una rama en Visual Studio requiere dos pasos separados: primero eliminarla del repositorio local (clic derecho en ramas locales > Eliminar) y luego del remoto (clic derecho en ramas remotas > Eliminar). Ambas acciones se hacen desde la ventana "Repositorio de Git". Es una buena practica eliminar las ramas una vez que su merge ha sido completado para mantener el repositorio limpio y organizado.
