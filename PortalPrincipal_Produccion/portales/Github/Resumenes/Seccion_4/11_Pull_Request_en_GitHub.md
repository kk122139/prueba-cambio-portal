# Leccion 11: Pull Request en GitHub

## Que se aprende en esta leccion?

En esta leccion se aprende a usar las herramientas de colaboracion que ofrece GitHub directamente en su interfaz web: crear incidencias (issues), crear ramas desde GitHub, hacer pull requests y explorar las opciones de configuracion del repositorio como colaboradores y settings.

---

## Puntos clave explicados

- **Que es un Pull Request (PR)**
  Es una solicitud formal para fusionar los cambios de una rama hacia otra, generalmente hacia la rama principal. En GitHub se puede revisar el codigo, agregar comentarios y discutir los cambios antes de aprobar el merge. Es el flujo de trabajo colaborativo estandar en proyectos con equipos.

- **Issues (Incidencias)**
  GitHub permite crear issues para documentar tareas, bugs o mejoras pendientes. Cada issue recibe un numero identificador (ej: #1). Se pueden asignar a colaboradores, etiquetar (bug, documentacion, mejora) y cerrar una vez resueltos.

- **Crear una rama desde GitHub**
  Desde la seccion de ramas en el repositorio se puede crear una nueva rama directamente en GitHub, sin necesidad de hacerlo desde la terminal local. Se puede nombrar la rama usando el numero del issue correspondiente para vincularlos.

- **Hacer cambios y commits desde GitHub**
  Es posible editar archivos, crear nuevos y hacer commits directamente en la interfaz web de GitHub. Esto es util para cambios rapidos o cuando no se tiene acceso al computador local.

- **Vincular un PR con un issue**
  Al hacer el commit con un mensaje que incluye el numero del issue (ej: `#1 bug arreglado en index`), GitHub vincula automaticamente ese commit con la incidencia correspondiente.

- **Proceso del Pull Request**
  1. Se trabaja en una rama secundaria y se hace commit
  2. GitHub detecta que hay cambios nuevos y ofrece comparar y crear un pull request
  3. Se puede agregar un titulo, descripcion y etiquetas al PR
  4. Se revisa el codigo en la pestana "Files Changed"
  5. Se aprueba con "Merge Pull Request" y se confirma el merge
  6. Se puede eliminar la rama secundaria al finalizar

- **Configuracion del repositorio (Settings)**
  En la pestana Settings del repositorio se pueden agregar colaboradores, definir reglas para las ramas, cambiar el nombre de la rama principal, cambiar la visibilidad (publico/privado), archivar o eliminar el repositorio.

---

## Ejemplo sencillo

```
Flujo completo de Pull Request en GitHub:

1. En Issues -> New Issue: "Trabajo/Arreglar bug en index" (issue #1)
2. En Code -> Branches -> New Branch: "trabajo/1-arreglo-index" (desde master)
3. Ir a la nueva rama, editar index.html, hacer commit con mensaje "#1 bug arreglado"
4. GitHub muestra: "Compare & pull request" -> clic
5. Agregar titulo y descripcion del PR, crear pull request
6. Revisar cambios en "Files Changed"
7. Clic en "Merge Pull Request" -> Confirm Merge
8. Ir a Issues y cerrar el issue con un comentario
9. Optionalmente borrar la rama ya fusionada
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Concepto | Explicacion |
|---|---|
| `Pull Request (PR)` | Solicitud para fusionar los cambios de una rama hacia otra, con revision previa |
| `Issue` | Incidencia o tarea registrada en GitHub, con numero identificador (#1, #2...) |
| `Labels` | Etiquetas para clasificar issues y PR (bug, documentation, enhancement, etc.) |
| `Files Changed` | Pestana del PR que muestra exactamente que lineas cambiaron |
| `Merge Pull Request` | Boton para confirmar la fusion del PR en la rama destino |
| `Collaborators` | Personas que tienen acceso para hacer commits en el repositorio |
| `Settings` | Seccion del repositorio para configurar nombre, visibilidad, colaboradores y ramas |
| `Delete Branch` | Opcion disponible al cerrar un PR para eliminar la rama ya fusionada |

---

## Resumen final en pocas palabras

GitHub ofrece herramientas completas para trabajo colaborativo sin necesidad de usar la terminal: se pueden crear issues, ramas, hacer commits y gestionar pull requests directamente desde la web. El flujo recomendado es crear un issue para documentar la tarea, trabajar en una rama dedicada, hacer el PR para revision y finalmente hacer el merge hacia la rama principal.
