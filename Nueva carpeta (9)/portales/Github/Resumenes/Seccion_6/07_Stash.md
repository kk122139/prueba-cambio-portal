# Leccion 07: Stash

## Que se aprende en esta leccion?

En esta leccion se aprende a usar el stash desde la interfaz de Visual Studio para guardar temporalmente cambios en progreso, cambiar de tarea (por ejemplo arreglar un bug urgente) y luego recuperar el trabajo guardado. Tambien se explican las diferencias entre "apply" (aplicar) y "pop" (sacar), y se introduce el comando "Confirmar todo y sincronizar".

---

## Puntos clave explicados

- **El problema que resuelve el stash**
  Se esta trabajando en una mejora de la interfaz (cambios en index.cshtml y privacy.cshtml con listas, divs y estilos) y llega una solicitud urgente de arreglar un bug critico. No se puede hacer commit porque el trabajo esta a medias. Copiar el codigo a un bloc de notas seria tedioso si hay muchos archivos. El stash resuelve esto guardando todos los cambios en un area temporal.

- **Como hacer stash en Visual Studio**
  Desde la ventana "Cambios de Git", hay un menu de opciones (flecha desplegable) que muestra dos alternativas de stash: "Guardar provisionalmente todo" (guarda los cambios y limpia el directorio de trabajo) y "Guardar provisionalmente todo y mantener cambios en el stage" (keep index, guarda pero mantiene los archivos en staging). Para el escenario tipico se usa la primera opcion.

- **Efecto del stash**
  Despues de hacer stash: los archivos vuelven a su estado original (sin los cambios), el indicador de cambios pendientes vuelve a cero, y el codigo que se estaba escribiendo queda guardado en el stash esperando ser recuperado.

- **Ver el contenido del stash**
  Haciendo doble clic en el elemento del stash en la ventana "Cambios de Git" se puede ver el detalle: los archivos que contiene y comparar visualmente el estado guardado con el archivo original.

- **Arreglar el bug mientras el stash esta activo**
  Con el directorio limpio se puede editar cualquier otro archivo (en este ejemplo el _Layout.cshtml para cambiar la barra de navegacion), hacer commit de ese arreglo e incluso sincronizar con GitHub, sin que el trabajo guardado en el stash se vea afectado.

- **Recuperar los cambios: apply vs pop**
  Hay dos opciones para recuperar el stash: "Aplicar" (apply) devuelve los cambios al directorio de trabajo pero los mantiene tambien en el stash para poder volver a aplicarlos si es necesario. "Sacar" (pop) devuelve los cambios Y elimina el stash. Despues del pop ya no se puede volver a aplicar ese stash.

- **Confirmar todo y sincronizar**
  Al hacer commit desde Visual Studio aparecen varias opciones en el boton: "Confirmar todo" (solo commit local), "Confirmar todo e insertar" (commit + push), "Confirmar todo y sincronizar" (commit + pull + push). La ultima es la mas completa: primero trae los cambios de GitHub (pull), luego envia los propios (push). Es la opcion recomendada cuando se trabaja en equipo para evitar conflictos.

---

## Ejemplo sencillo

```
Escenario: trabajando en mejoras de UI, llega bug urgente

Paso 1 - Guardar el trabajo en stash:
Cambios de Git -> menu desplegable -> "Guardar provisionalmente todo"
-> archivos vuelven al estado original
-> cambios pendientes: 0

Paso 2 - Arreglar el bug:
Editar _Layout.cshtml -> cambio en barra de navegacion
Cambios de Git -> escribir mensaje "Arreglado bug en layout.cshtml"
-> "Confirmar todo y sincronizar"
   (commit + pull desde GitHub + push)

Paso 3 - Recuperar el trabajo guardado:
Cambios de Git -> doble clic en el stash
-> "Sacar" (pop): devuelve los cambios y elimina el stash
-> "Aplicar" (apply): devuelve los cambios pero los mantiene en stash

Paso 4 - Continuar con la mejora de UI:
Escribir mensaje -> "Confirmar todo y sincronizar"
-> repositorio local y GitHub sincronizados
```

---

## Funciones, palabras clave o elementos importantes

| Termino en VS | Equivalente Git | Explicacion |
|---|---|---|
| `Guardar provisionalmente todo` | `git stash` | Guarda los cambios en el stash y limpia el directorio de trabajo |
| `Guardar y mantener en stage` | `git stash --keep-index` | Guarda pero deja los archivos en el area de staging |
| `Aplicar` | `git stash apply` | Recupera los cambios del stash sin eliminarlo |
| `Sacar` | `git stash pop` | Recupera los cambios del stash y lo elimina |
| `Confirmar todo` | `git commit` | Solo hace commit al repo local |
| `Confirmar todo e insertar` | `git commit + git push` | Commit y push al remoto |
| `Confirmar todo y sincronizar` | `git commit + git pull + git push` | El mas completo: confirma, trae de GitHub y envia |

---

## Resumen final en pocas palabras

El stash en Visual Studio permite guardar trabajo en progreso en un area temporal para atender urgencias sin perder avances ni hacer commits a medias. Se usa "Guardar provisionalmente" para almacenar los cambios y "Aplicar" o "Sacar" para recuperarlos. La opcion "Confirmar todo y sincronizar" es la mas recomendada al trabajar en equipo porque hace commit, trae los ultimos cambios de GitHub y luego sube los propios, todo en un solo paso.
