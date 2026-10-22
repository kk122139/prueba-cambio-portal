# Leccion 11: Pull Request

## Que se aprende en esta leccion?

En esta leccion se aprende a crear un pull request directamente desde Visual Studio, asignar un revisor colaborador, revisar y aprobar el PR desde la cuenta del revisor en GitHub y finalmente hacer el merge. Es el flujo colaborativo completo gestionado desde el IDE.

---

## Puntos clave explicados

- **Crear la rama y hacer el commit**
  Se crea una rama nueva `feature/productos`, se hacen cambios (agregar un enlace al layout), se confirma con commit y se hace push para que la rama exista en el repositorio remoto. El PR no se puede crear si la rama no esta en el remoto.

- **Crear el pull request desde "Repositorio de Git"**
  Con la rama ya en el remoto, se hace clic derecho sobre ella en el panel de ramas y se elige "Crear solicitud de incorporacion de cambios" (equivalente a "Create pull request"). Si la opcion aparece desactivada, significa que la rama todavia no se ha enviado a GitHub.

- **Vista previa del pull request**
  Al crear el PR desde Visual Studio se abre una ventana que muestra los cambios que se van a enviar (vista comparativa con las lineas modificadas), el titulo del PR, la descripcion y el campo para agregar revisores.

- **Agregar un colaborador como revisor**
  Se escribe el nombre del colaborador en el campo de revisores. Para que aparezca, el colaborador debe haber aceptado previamente la invitacion al repositorio desde Settings > Collaborators en GitHub. Una vez seleccionado, el revisor quedara notificado.

- **El PR queda bloqueado hasta la revision**
  Si el repositorio tiene reglas de proteccion de rama, el merge del PR queda bloqueado hasta que el revisor apruebe. En GitHub aparece el mensaje "Review required".

- **Revision desde la cuenta del revisor**
  El revisor recibe notificacion en GitHub. Va al PR, hace clic en "New Review", revisa los cambios en la pestana "Files Changed", puede dejar comentarios en lineas especificas del codigo y finalmente selecciona "Approve" y hace clic en "Submit Review".

- **Hacer el merge despues de la aprobacion**
  Una vez aprobado, el administrador del repositorio puede hacer clic en "Merge Pull Request" en GitHub y confirmar el merge. El PR queda cerrado y los cambios se integran en master.

- **Limpiar despues del merge**
  Al cerrar el PR en GitHub aparece la opcion de eliminar la rama. Es recomendable hacerlo para mantener el repositorio limpio.

---

## Ejemplo sencillo

```
Flujo completo del pull request desde Visual Studio:

1. Crear rama feature/productos en "Repositorio de Git"
2. Hacer cambios en el codigo
3. Commit -> "Confirmar todo"
4. Push -> "Enviar cambios"

5. Clic derecho sobre feature/productos -> "Crear solicitud de incorporacion de cambios"
6. En la ventana del PR:
   - Revisar cambios (vista comparativa)
   - Agregar revisor: render-dos-web
   - Escribir titulo y descripcion
   - Clic en "Crear"
7. PR creado -> aparece notificacion en GitHub

8. El revisor (otra cuenta) va a GitHub -> Pull Requests
9. "New Review" -> revisa Files Changed
10. Deja comentario -> selecciona "Approve" -> "Submit Review"

11. El administrador hace "Merge Pull Request" -> Confirmar merge
12. PR cerrado -> eliminar rama feature/productos
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Elemento | Explicacion |
|---|---|
| `Crear solicitud de incorporacion de cambios` | Opcion de clic derecho en VS para crear un pull request |
| Revisor | Persona asignada para revisar y aprobar el PR antes del merge |
| `New Review` | Boton en GitHub para iniciar la revision formal de un PR |
| `Approve` | Opcion de revision que aprueba el PR y desbloquea el merge |
| `Submit Review` | Envia la decision de revision (aprobar, comentar o solicitar cambios) |
| `Merge Pull Request` | Boton en GitHub para fusionar el PR aprobado en la rama destino |

---

## Resumen final en pocas palabras

Desde Visual Studio se puede crear un pull request con clic derecho sobre la rama en "Repositorio de Git". El PR permite asignar revisores, quienes desde GitHub revisan los cambios y deben aprobarlos antes de que el merge sea posible. Una vez aprobado, el administrador hace el merge desde GitHub y el ciclo se completa. Es el flujo colaborativo profesional estandar para integrar cambios de manera controlada.
