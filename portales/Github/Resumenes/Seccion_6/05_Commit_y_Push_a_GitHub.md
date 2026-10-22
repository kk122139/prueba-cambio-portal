# Leccion 05: Commit y Push a GitHub

## Que se aprende en esta leccion?

En esta leccion se aprende a hacer commits y push desde la interfaz de Visual Studio, usando la ventana "Cambios de Git". Se ve como comparar cambios antes de confirmarlos, como usar el staging para separar commits por archivo y como enviar los cambios al repositorio remoto en GitHub.

---

## Puntos clave explicados

- **Deteccion automatica de cambios**
  Al editar cualquier archivo del proyecto, Visual Studio lo detecta automaticamente. El icono de candado en la barra inferior cambia a un lapiz con el numero de archivos modificados. Esto indica que hay cambios pendientes por confirmar.

- **Ver diferencias antes del commit**
  En la ventana "Cambios de Git" aparecen los archivos modificados. Al hacer clic en cualquiera de ellos se abre una vista comparativa que muestra el estado anterior (en rojo, con signo menos) y el estado actual (en verde, con signo mas). Esto permite revisar exactamente que cambio antes de hacer commit.

- **Deshacer cambios desde "Cambios de Git"**
  Si un cambio fue un error, se puede deshacer haciendo clic en el icono de revertir que aparece al lado del nombre del archivo. Esto equivale a `git restore nombre_archivo`.

- **Staging: separar commits por archivo**
  Si se modificaron varios archivos pero se quieren hacer commits separados, se puede usar el staging. Al pasar el cursor sobre un archivo aparece el boton "+". Haciendo clic en el se agrega ese archivo al staging (area de preparacion). Los archivos staged aparecen en una seccion separada llamada "Cambios staged". Luego se hace clic en "Confirmar cambios del stage" para hacer commit solo de ese archivo.

- **Commit directo sin staging**
  Si todos los archivos se van a incluir en el mismo commit, se puede escribir el mensaje y hacer clic en "Confirmar todo" sin pasar por el staging. Esto equivale a `git add .` seguido de `git commit`.

- **Indicador de commits salientes**
  Despues de confirmar (hacer commit), aparece en la barra inferior un indicador de "Salientes: N". Este numero indica cuantos commits estan en el repositorio local pero todavia no se han enviado a GitHub.

- **Push: enviar cambios a GitHub**
  Para hacer push hay dos formas: desde "Cambios de Git" hacer clic en "Enviar cambios" (flecha hacia arriba), o desde "Repositorio de Git" en la seccion "Salientes" hacer clic en "Enviar". Ambas equivalen a `git push origin master`.

---

## Ejemplo sencillo

```
Escenario: se modificaron index.cshtml y privacy.cshtml

Opcion A - Commits separados (con staging):
1. En "Cambios de Git" -> clic en "+" junto a index.cshtml
   -> el archivo pasa a "Cambios staged"
2. Escribir mensaje: "Actualizado archivo index"
3. Clic en "Confirmar cambios del stage"
   -> commit solo para index, privacy sigue pendiente
4. Repetir para privacy: escribir mensaje -> "Confirmar todo"

Opcion B - Un solo commit:
1. Escribir mensaje
2. Clic en "Confirmar todo"
   -> ambos archivos en el mismo commit

Enviar a GitHub:
- "Enviar cambios" o boton en Salientes
-> salientes vuelve a 0, cambios visibles en GitHub
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Elemento | Explicacion |
|---|---|
| Icono lapiz | Aparece en la barra inferior cuando hay cambios pendientes, muestra cuantos archivos |
| Vista comparativa | Muestra el antes (rojo/-) y el despues (verde/+) de cada cambio |
| Icono revertir | Deshace los cambios de un archivo y lo vuelve al ultimo commit |
| Staging en Visual Studio | Boton "+" junto al archivo para pasarlo al area de preparacion |
| `Confirmar todo` | Hace commit de todos los archivos modificados (equivale a git add . + git commit) |
| `Confirmar cambios del stage` | Hace commit solo de los archivos que estan en el staging |
| `Enviar cambios` | Push: envia los commits locales al repositorio remoto en GitHub |
| `Salientes: N` | Indica cuantos commits estan pendientes de push |

---

## Resumen final en pocas palabras

Visual Studio detecta automaticamente los cambios en los archivos y los muestra en "Cambios de Git". Antes de confirmar se puede ver exactamente que cambio en cada archivo con la vista comparativa. Para commits separados se usa el staging con el boton "+". Para un commit con todo se usa "Confirmar todo". Una vez confirmados, los commits aparecen como "Salientes" y se envian a GitHub con "Enviar cambios".
