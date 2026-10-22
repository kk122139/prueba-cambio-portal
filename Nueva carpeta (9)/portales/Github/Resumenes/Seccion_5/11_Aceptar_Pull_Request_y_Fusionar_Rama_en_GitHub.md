# Leccion 11: Aceptar Pull Request y Fusionar Rama en GitHub

## Que se aprende en esta leccion?

En esta leccion el administrador (usuario uno) regresa a su computador, revisa el pull request pendiente del colaborador, lo aprueba formalmente como revisor, hace el merge a master en GitHub y finalmente sincroniza su repositorio local con un git pull.

---

## Puntos clave explicados

- **El administrador ve el pull request pendiente**
  Al refrescar el repositorio en GitHub desde el computador del usuario uno, aparece un pull request pendiente enviado por el usuario dos. El PR aparece en la pestana "Pull requests" del repositorio.

- **Revision del codigo antes de aprobar**
  El administrador revisa la pestana "Files Changed" del PR para ver exactamente que cambios introdujo el colaborador. En este caso: una linea nueva en `formulario.html` (la llamada al script) y el archivo `script.js` con las validaciones. Todo parece correcto.

- **Asignarse como revisor**
  En el PR, el administrador se asigna a si mismo como revisor en el panel lateral. Esto activa el proceso de revision formal que GitHub requiere para poder hacer el merge.

- **Aprobar el pull request**
  El administrador va a "Files Changed" > "Review changes", escribe un comentario de aprobacion ("Revisado y veo que esta bien el codigo y la implementacion de la funcionalidad JavaScript") y selecciona la opcion "Approve" en lugar de solo "Comment". Luego hace clic en "Submit review".

- **El bloqueo del merge desaparece**
  En cuanto se aprueba el PR, GitHub elimina automaticamente el bloqueo del merge. Ahora si aparece activo el boton "Merge pull request".

- **Hacer el merge del pull request**
  El administrador hace clic en "Merge pull request", agrega el mensaje del merge y confirma con "Confirm merge". El PR cambia a estado "Merged and closed" y el codigo del colaborador queda integrado en la rama master de GitHub.

- **Limpiar la rama de colaboracion**
  Una vez fusionado el PR, se puede eliminar la rama `colaboracion` desde GitHub con el boton "Delete branch". Tambien se puede eliminar desde la seccion "View all branches".

- **Sincronizar el repositorio local del usuario uno**
  El usuario uno todavia no tiene el archivo `script.js` en su computador local porque el merge se hizo en GitHub. Para actualizar el local, ejecuta `git pull origin master`. Esto trae el nuevo archivo y queda sincronizado completamente.

- **Verificacion final**
  Al probar el formulario en el navegador: si se envian los campos vacios aparece el alert de validacion. Si todos los campos estan llenos, aparece el mensaje "Mensaje enviado con exito". El proyecto funciona de extremo a extremo.

---

## Ejemplo sencillo

```
El administrador (usuario uno):

1. Ir a GitHub -> Pull requests -> Pull request del colaborador
2. Revisar "Files Changed" -> todo correcto
3. Asignarse como revisor
4. Files Changed -> Review changes -> Approve -> Submit review
5. Merge pull request -> Confirm merge
6. Delete branch (eliminar rama colaboracion)

Sincronizar el repositorio local:
git pull origin master
-> Aparece script.js en el directorio local

Probar el formulario en el navegador:
-> Campos vacios: alert "Por favor completa todos los campos"
-> Campos llenos: "Mensaje enviado con exito"
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Concepto | Explicacion |
|---|---|
| `Files Changed` | Pestana del PR que muestra exactamente que lineas se modificaron |
| `Review changes` | Opcion para dejar comentario, aprobar o solicitar cambios en un PR |
| `Approve` | Accion que aprueba formalmente el PR y desbloquea el merge |
| `Merge pull request` | Boton para fusionar el PR aprobado en la rama destino |
| `git pull origin master` | Trae al repositorio local los cambios que se hicieron en GitHub |
| `Contributors` | Seccion en GitHub que lista todos los usuarios que han contribuido al repositorio |

---

## Resumen final en pocas palabras

El flujo colaborativo completo culmina aqui. El administrador revisa el PR del colaborador, lo aprueba formalmente y hace el merge a master en GitHub. Luego hace `git pull origin master` en su computador local para sincronizar los cambios. El proyecto queda completo, con el formulario funcionando con validaciones JavaScript, desarrollado de forma colaborativa entre dos usuarios con control de versiones correcto.
