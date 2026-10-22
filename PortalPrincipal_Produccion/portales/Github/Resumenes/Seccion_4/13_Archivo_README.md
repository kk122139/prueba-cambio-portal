# Leccion 13: Archivo README

## Que se aprende en esta leccion?

En esta leccion se aprende que es el archivo README.md, para que sirve, como se escribe usando el lenguaje Markdown y como se agrega al repositorio para que aparezca visible en GitHub con formato aplicado.

---

## Puntos clave explicados

- **Que es el archivo README.md**
  Es un archivo de texto escrito en lenguaje Markdown (extension `.md`) que se coloca en la raiz del repositorio. GitHub lo detecta automaticamente y lo muestra formateado en la pagina principal del repositorio. Es la "portada" del proyecto.

- **Para que sirve**
  El README proporciona informacion esencial sobre el proyecto a cualquier persona que lo visite en GitHub. Contiene tipicamente: descripcion del proyecto, instrucciones de instalacion, guia de uso, como contribuir, licencia e informacion del autor.

- **El lenguaje Markdown**
  Es un lenguaje de marcado sencillo que permite dar formato al texto con caracteres especiales. No requiere HTML ni conocimientos avanzados. Algunos elementos basicos:
  - Encabezados: `# Titulo H1`, `## Titulo H2`, `### Titulo H3` (con espacio despues del numeral)
  - Negrita: `**texto en negrita**`
  - Cursiva: `_texto en cursiva_`
  - Tachado: `~~texto tachado~~`
  - Hipervinculos: `[texto visible](URL)`
  - Codigo en linea: `` `codigo` ``
  - Bloques de codigo: envuelto entre tres contrabarras ` ``` `

- **Como se crea el README**
  Se crea un archivo llamado exactamente `README.md` en la raiz del proyecto desde Visual Studio Code. Se escribe el contenido usando la sintaxis Markdown y se guarda.

- **Agregarlo al repositorio**
  Una vez creado, se sigue el proceso habitual: `git add .`, `git commit -m "Agregado README"`, `git push origin master`. Al refrescar el repositorio en GitHub, el README aparece renderizado con el formato aplicado.

- **Importante: espacio despues del numeral**
  Para que los encabezados funcionen en Markdown, es obligatorio dejar un espacio entre el numeral y el texto: `# Titulo` (correcto) vs `#Titulo` (no funciona).

---

## Ejemplo sencillo

Contenido basico de un README.md:

```markdown
# Practica Repositorio 2

## Descripcion
Este proyecto es una practica de Git y GitHub.

## Instalacion
1. Clonar el repositorio: `git clone URL`
2. Abrir en Visual Studio Code

## Uso
Abrir index.html en el navegador.

## Autor
[Render Dos Web](https://render2web.com)
```

Agregar al repositorio:
```
git add README.md
git commit -m "Agregado README"
git push origin master
```

Al refrescar GitHub, el README aparece renderizado con titulos, listas y enlace clickeable.

---

## Funciones, palabras clave o elementos importantes

| Termino / Sintaxis | Explicacion |
|---|---|
| `README.md` | Nombre del archivo que GitHub detecta y muestra en la portada del repositorio |
| `Markdown` | Lenguaje de marcado sencillo para dar formato al texto |
| `# Titulo` | Encabezado H1 en Markdown (requiere espacio despues del numeral) |
| `## Titulo` | Encabezado H2 en Markdown |
| `**texto**` | Texto en negrita |
| `_texto_` | Texto en cursiva |
| `[texto](URL)` | Hipervinculo en Markdown |
| `` `codigo` `` | Fragmento de codigo en linea |

---

## Resumen final en pocas palabras

El README.md es el archivo de presentacion de cualquier proyecto en GitHub. Se escribe en Markdown, un lenguaje sencillo que permite dar formato con caracteres especiales. Una vez creado y subido al repositorio con push, GitHub lo muestra automaticamente en la pagina principal del proyecto con todos los estilos aplicados.
