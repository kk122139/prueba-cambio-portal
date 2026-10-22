# Leccion 04: Fusionar Ramas (Merge)

## Que se aprende en esta leccion?

En esta leccion se aprende a fusionar (hacer merge) los cambios de una rama secundaria hacia la rama principal. Se practica el flujo completo: trabajar en una rama, hacer commits, y luego integrar esos cambios a la rama principal. Tambien se muestra que despues de un merge exitoso, es recomendable eliminar la rama secundaria.

---

## Puntos clave explicados

- **Que es el merge**
  Es el proceso de fusionar los cambios realizados en una rama con otra. Por ejemplo, cuando se termina de implementar una funcionalidad en una rama secundaria, se fusionan esos cambios con la rama principal para que queden disponibles en el proyecto completo.

- **Desde donde se hace el merge**
  El merge se ejecuta desde la rama que va a recibir los cambios. Si se quiere pasar los cambios de la rama `servicios-contacto` hacia la rama principal, primero hay que estar en la rama principal y luego ejecutar el merge indicando el nombre de la rama de origen.

- **Comando git merge**
  El formato es: `git merge nombre_rama_origen`. Esto trae los cambios de la rama indicada hacia la rama en la que se esta trabajando actualmente.

- **Verificar el merge con git log**
  Despues del merge, se puede usar `git log --oneline` para confirmar que el historial de commits refleja correctamente la fusion.

- **Eliminar la rama despues del merge**
  Una vez que los cambios se fusionaron correctamente con la rama principal, la rama secundaria ya no es necesaria. Se recomienda borrarla con `git branch -d nombre_rama`. Ahora si es posible borrarla porque ya se hizo el merge.

- **Buena practica: nunca trabajar directo en la rama principal**
  La recomendacion es siempre crear una rama secundaria para hacer cualquier cambio o nueva funcionalidad, validar que todo funcione bien, y solo entonces fusionar con la rama principal. Esto protege al proyecto de errores.

---

## Ejemplo sencillo

```
Escenario: se termino de trabajar en la rama "servicios-contacto"
y se quiere pasar esos cambios a la rama principal.

1. Ir a la rama principal (la que va a recibir los cambios):
   git checkout rama-principal

2. Verificar que estamos en la rama correcta:
   git branch

3. Hacer el merge trayendo los cambios de servicios-contacto:
   git merge servicios-contacto

4. Verificar el resultado:
   git log --oneline

5. Borrar la rama ya que el merge se completo:
   git branch -d servicios-contacto

6. Confirmar que la rama fue eliminada:
   git branch
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `git merge nombre_rama` | Fusiona los cambios de la rama indicada en la rama actualmente activa |
| `merge` | Proceso de integrar los cambios de una rama con otra |
| `git branch -d nombre` | Elimina la rama indicada una vez que ya se hizo el merge |
| `git log --oneline` | Muestra el historial de commits en una linea para verificar la fusion |
| `git checkout nombre_rama` | Cambia a la rama indicada para posicionarse antes del merge |
| `Rama de origen` | La rama que tiene los cambios que se quieren fusionar |
| `Rama de destino` | La rama que va a recibir los cambios (generalmente la principal) |

---

## Resumen final en pocas palabras

El merge se hace desde la rama que va a recibir los cambios, ejecutando `git merge nombre_rama_origen`. Al fusionar, todos los commits de la rama secundaria pasan a la rama principal. Despues del merge, se recomienda borrar la rama secundaria para mantener el repositorio limpio. Nunca se deben hacer cambios directamente en la rama principal, siempre en ramas separadas.
