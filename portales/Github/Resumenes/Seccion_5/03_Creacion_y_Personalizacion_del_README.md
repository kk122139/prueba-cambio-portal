# Leccion 03: Creacion y Personalizacion del README.md

## Que se aprende en esta leccion?

En esta leccion se crea el archivo `README.md` del proyecto con un contenido mas elaborado que en ejemplos anteriores. Se practica la sintaxis Markdown con titulos, negrillas, hipervinculos con anclas internas y un indice de navegacion.

---

## Puntos clave explicados

- **El README como presentacion del proyecto**
  El `README.md` es la portada del proyecto en GitHub. Es lo primero que cualquier persona ve al ingresar al repositorio. Por eso es importante hacerlo bien y no dejarlo vacio.

- **Estructura del README de este proyecto**
  El README incluye varias secciones organizadas con Markdown:
  - Titulo principal con numeral (`# Formulario de Contacto`)
  - Descripcion del proyecto en prosa
  - Seccion de Caracteristicas con texto en negrilla (`**texto**`)
  - Seccion de Contenido con hipervinculos de ancla interna que apuntan a otras secciones del mismo README
  - Seccion de Instalacion
  - Estructura del proyecto
  - Ramas y colaboradores
  - Licencia y contribuciones
  - Creditos con hipervinculos externos (`[texto](URL)`)

- **Hipervinculos con anclas internas**
  En Markdown se puede crear un indice que lleva al lector directamente a una seccion del mismo documento. La sintaxis es `[Texto visible](#nombre-de-seccion)`. Esto es util en README largos para facilitar la navegacion.

- **Hipervinculos externos**
  Para enlaces a sitios web externos la sintaxis es `[texto visible](https://URL)`. Por ejemplo, para el correo de contacto o el sitio web del autor.

- **El README se completa antes de hacer push**
  La idea es tener el README listo junto con el `.gitignore` antes de conectarse a GitHub, para que cuando se haga el primer push el repositorio ya tenga toda la informacion basica visible.

---

## Ejemplo sencillo

Estructura basica del README.md del proyecto:

```markdown
# Formulario de Contacto

Proyecto de formulario de contacto desarrollado con HTML, CSS y JavaScript.

## Caracteristicas

**Validaciones en JavaScript**, layout moderno con CSS, estructura HTML semantica.

## Contenido

- [Instalacion](#instalacion)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Ramas y colaboradores](#ramas-y-colaboradores)

## Instalacion

Clonar el repositorio y abrir formulario.html en el navegador.

## Creditos

Para consultas: [Visitar render2web.com](https://render2web.com)
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Sintaxis | Explicacion |
|---|---|
| `# Titulo` | Encabezado principal (H1) en Markdown |
| `## Subtitulo` | Encabezado secundario (H2) en Markdown |
| `**texto**` | Texto en negrita |
| `[texto](#seccion)` | Hipervinculo de ancla interna que navega a otra seccion del mismo README |
| `[texto](URL)` | Hipervinculo externo a una pagina web |
| `README.md` | Nombre del archivo que GitHub muestra automaticamente en la portada del repo |

---

## Resumen final en pocas palabras

El README.md se construye con Markdown usando titulos, negrillas e hipervinculos. En este proyecto se crea un README mas completo que incluye un indice con anclas internas para navegar entre secciones, una descripcion clara del proyecto y datos de contacto del autor. Se prepara antes del primer push para que el repositorio en GitHub quede presentable desde el inicio.
