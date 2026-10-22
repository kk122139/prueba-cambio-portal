# Leccion 05: Creacion de Rama y Archivo Formulario HTML

## Que se aprende en esta leccion?

En esta leccion se crea el archivo `formulario.html` con la estructura completa del formulario de contacto. Se trabaja directamente en la rama `master` ya que el usuario uno es el unico desarrollador en este momento. Al terminar se hace commit y push a GitHub.

---

## Puntos clave explicados

- **Por que trabajar en master en este punto**
  Como solo hay un desarrollador activo (usuario uno), es valido trabajar directamente en master para este archivo. Mas adelante se crearan ramas separadas para nuevas funcionalidades.

- **El .gitignore en accion**
  Al abrir el proyecto en VS Code se puede ver como los archivos excluidos (`info.txt`, carpeta `pruebas/`, archivos `.lock`) aparecen en gris y no aparecen en la lista de archivos rastreados por Git. Esto demuestra visualmente que el `.gitignore` esta funcionando.

- **Estructura del formulario HTML**
  Se crea `formulario.html` (no `index.html`) con la estructura basica de un documento HTML usando la abreviatura de Emmet. El formulario incluye los siguientes campos:
  - Nombre (input type text, id="name")
  - Email (input type email, id="email")
  - Telefono (input type tel, id="phone")
  - Asunto (input type text, id="subject")
  - Empresa / Compania (input type text)
  - Sitio web (input type url)
  - Presupuesto (input type number)
  - Mensaje (textarea)
  - Boton de envio (type="submit")
  - Div de notificacion oculto que dira "Mensaje enviado con exito"

- **Uso de Live Server para previsualizar**
  Se usa la extension Live Server de VS Code para abrir el formulario en el navegador y ver los cambios en tiempo real mientras se escribe el codigo HTML.

- **Etiquetas label con atributo for**
  Cada campo tiene su etiqueta `label` con el atributo `for` apuntando al `id` del input correspondiente. Esto es importante para accesibilidad y tambien para que JavaScript pueda referenciar los campos.

- **Flujo add-commit-push al terminar**
  Al finalizar el formulario se hace `git add formulario.html`, `git commit -m "Agregado archivo formulario.html"` y `git push origin master` para subir los cambios a GitHub.

---

## Ejemplo sencillo

```
Verificar rama activa:
git branch
-> * master

Crear formulario.html y construir la estructura HTML

Agregar al staging:
git add formulario.html

Confirmar:
git commit -m "Agregado archivo formulario.html"

Verificar historial:
git log --oneline
-> 3 commits: inicializacion, readme, formulario

Subir a GitHub:
git push origin master
-> Aparece formulario.html en el repositorio remoto
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Elemento | Explicacion |
|---|---|
| `formulario.html` | Archivo principal del proyecto con la estructura del formulario de contacto |
| Emmet | Extension que genera codigo HTML con abreviaturas (ej: `!` + Tab = esqueleto HTML) |
| `label for="id"` | Vincula la etiqueta con su campo de formulario correspondiente |
| `input type="email"` | Campo de formulario que valida formato de correo electronico |
| Live Server | Extension de VS Code para previsualizar HTML en el navegador en tiempo real |
| `git add formulario.html` | Agrega solo ese archivo especifico al staging (tambien funciona `git add .`) |

---

## Resumen final en pocas palabras

Se crea el archivo `formulario.html` con todos los campos del formulario de contacto usando Emmet y Live Server para previsualizar. Al terminar se hace el ciclo completo: `git add`, `git commit` y `git push`. El historial ya muestra tres commits y el archivo aparece sincronizado en GitHub. El siguiente paso sera crear una rama separada para agregar los estilos CSS.
