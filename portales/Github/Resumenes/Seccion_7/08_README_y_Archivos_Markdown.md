# Leccion 08: README y Archivos Markdown

## Que se aprende en esta leccion?

En esta leccion se aprende a crear y editar el archivo `README.md` desde VS Code, aprovechando el soporte nativo del editor para archivos Markdown. Se usa la vista previa en tiempo real para redactar documentacion con formato mientras se escribe.

---

## Puntos clave explicados

- **VS Code tiene soporte nativo para Markdown**
  Los archivos con extension `.md` tienen soporte completo en VS Code, incluyendo resaltado de sintaxis y una vista previa renderizada del resultado final. No se necesitan extensiones adicionales para esto.

- **Vista previa del README en tiempo real**
  Haciendo clic derecho sobre el archivo `.md` en el explorador y eligiendo "Abrir vista previa" (o con el atajo `Ctrl+Shift+V`), se abre una segunda columna que muestra el resultado renderizado del Markdown. A medida que se escribe en la columna del codigo, la vista previa se actualiza instantaneamente. Esto permite redactar la documentacion viendo como quedara en GitHub.

- **Estructura basica del README del proyecto**
  El README creado en la leccion incluye: un titulo principal con `#`, un subtitulo con `##`, una seccion de configuracion con descripcion del proyecto y una lista numerada de pasos con fragmentos de codigo en linea usando backticks.

- **Fragmentos de codigo en Markdown**
  Para mostrar comandos o codigo dentro del texto se usan los backticks `` ` ``. Para un bloque de codigo de multiples lineas se usan tres backticks ` ``` ` al inicio y al final.

- **Commit y sync del README**
  Una vez escrito el README, el flujo es el habitual: VS Code detecta el archivo nuevo, se agrega al staging con "+", se escribe el mensaje del commit y se sincroniza. Al refrescar GitHub, el README aparece automaticamente como la portada del repositorio.

---

## Ejemplo sencillo

Contenido del README.md creado:

```markdown
# Este es un proyecto de prueba

## Trabajo con Git, GitHub y Visual Studio Code

### Configuracion

Este es un excelente curso para aprender Git y GitHub desde cero.

### Pasos para instalar

1. Instalar node js: `npm` y `node`
2. Instalar: `npm px`
```

Vista previa en VS Code:
- Clic derecho en README.md -> "Abrir vista previa"
- Columna izquierda: codigo Markdown
- Columna derecha: resultado renderizado (se actualiza en tiempo real)

Flujo commit + sync:
```
Control de codigo fuente -> "+" junto a README.md
Mensaje: "Agregado README.md"
-> "Confirmar y sincronizar"
-> GitHub muestra el README renderizado como portada del repositorio
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Sintaxis | Descripcion |
|---|---|
| `README.md` | Nombre del archivo que GitHub muestra como portada del repositorio |
| `Abrir vista previa` | Opcion de clic derecho en VS Code para ver el Markdown renderizado |
| `# Titulo` | Titulo principal (H1) en Markdown |
| `## Subtitulo` | Titulo secundario (H2) en Markdown |
| `### Subtitulo 3` | Titulo terciario (H3) en Markdown |
| `` `codigo` `` | Fragmento de codigo en linea |
| ` ``` ` | Bloque de codigo multilinea |
| `1. Paso` | Lista numerada en Markdown |

---

## Resumen final en pocas palabras

VS Code permite crear y editar el `README.md` con una vista previa en tiempo real que muestra exactamente como quedara en GitHub. La sintaxis Markdown es sencilla: numerales para titulos, backticks para codigo y numeros para listas. Al hacer commit y sync, el README aparece automaticamente como la portada del repositorio en GitHub. La vista previa dividida (codigo + resultado) hace que redactar documentacion en Markdown sea muy comodo desde VS Code.
