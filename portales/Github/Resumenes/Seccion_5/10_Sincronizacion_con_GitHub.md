# Leccion 10: Sincronizacion con GitHub

## Que se aprende en esta leccion?

En esta leccion el colaborador (usuario dos) intenta hacer push de sus cambios a GitHub y descubre que la regla de proteccion de la rama master le impide hacerlo directamente. Como solucion, crea una rama intermedia llamada "colaboracion" y hace push desde esa rama, generando asi el pull request que el administrador debera revisar.

---

## Puntos clave explicados

- **El push directo a master falla**
  Cuando el usuario dos intenta hacer `git push origin master`, GitHub rechaza el push porque el administrador configuro una regla de proteccion que exige revision y aprobacion antes de cualquier cambio en master. Esto es esperado y es parte del flujo colaborativo.

- **Solucion: crear una rama de colaboracion**
  Para poder enviar los cambios a GitHub sin afectar master, el colaborador crea una nueva rama con `git checkout -b colaboracion`. Esta rama contiene todos los commits que ya se habian hecho en master local (incluyendo el merge del script JS).

- **Push desde la rama colaboracion**
  Desde esta rama de colaboracion se hace `git push origin colaboracion`. Este push si funciona porque no toca master directamente. GitHub recibe los cambios en esta nueva rama.

- **GitHub detecta el cambio y sugiere el pull request**
  Al refrescar el repositorio en GitHub, aparece automaticamente una notificacion que dice que la rama `colaboracion` tiene cambios recientes y ofrece la opcion de "Compare & pull request".

- **Crear el pull request**
  El colaborador hace clic en "Compare & pull request", agrega un titulo descriptivo (por ejemplo "Colaboracion del usuario dos") y una descripcion de los cambios realizados. Hace clic en "Create pull request".

- **El pull request queda bloqueado esperando aprobacion**
  Al crear el PR, GitHub muestra que el merge esta bloqueado porque se requiere al menos una revision aprobada. El colaborador ya hizo su parte: entrego el trabajo y creo el pull request. Ahora le toca al administrador revisar y aprobar.

---

## Ejemplo sencillo

```
Intento fallido de push directo a master:
git push origin master
-> RECHAZADO: la rama master esta protegida

Solucion: crear rama de colaboracion
git checkout -b colaboracion

Push desde la rama de colaboracion:
git push origin colaboracion
-> EXITOSO: los cambios llegan a GitHub en esa rama

En GitHub aparece automaticamente:
"colaboracion had recent pushes - Compare & pull request"

El colaborador crea el pull request:
-> Titulo: "Colaboracion del usuario dos"
-> Descripcion: "Agregados cambios JavaScript y funcionalidad"
-> Clic en "Create pull request"

Resultado:
-> PR creado, pero bloqueado hasta aprobacion del administrador
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `git checkout -b colaboracion` | Crea una nueva rama y cambia a ella en un solo comando |
| `git push origin colaboracion` | Envia los cambios de la rama de colaboracion al repositorio remoto |
| `Branch protection rule` | Regla que bloquea el push directo a master y exige pull request con aprobacion |
| `Compare & pull request` | Boton que aparece en GitHub cuando detecta una rama con cambios recientes |
| Pull request | Solicitud formal para fusionar los cambios de una rama hacia master |
| `Review required` | Estado del PR que indica que esta bloqueado hasta que un revisor lo apruebe |

---

## Resumen final en pocas palabras

Como la rama master esta protegida, el colaborador no puede hacer push directo. La solucion es crear una rama intermedia (`colaboracion`), hacer push desde ahi y crear un pull request en GitHub. El PR queda bloqueado esperando la aprobacion del administrador, lo cual se gestiona en la siguiente leccion.
