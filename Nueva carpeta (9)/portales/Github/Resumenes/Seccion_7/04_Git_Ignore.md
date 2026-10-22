# Leccion 04: Git Ignore

## Que se aprende en esta leccion?

En esta leccion se aprende a crear y configurar el archivo `.gitignore` en un proyecto de VS Code para excluir archivos sensibles y carpetas de dependencias del control de versiones. Tambien se presenta la extension "vscode-icons" para mejorar la navegacion visual de archivos.

---

## Puntos clave explicados

- **Para que sirve el .gitignore**
  El `.gitignore` le indica a Git que archivos y carpetas debe ignorar completamente: no rastrearlos, no incluirlos en commits y no subirlos al repositorio remoto. Es especialmente util para: archivos con credenciales o tokens de acceso, archivos de log, carpetas de dependencias como `node_modules/` y archivos de compilacion.

- **Casos de uso tipicos en proyectos web**
  Cuando se trabaja con frameworks como React o Angular, la carpeta `node_modules/` puede contener miles de archivos. No tiene sentido subirla al repositorio porque cualquier colaborador puede regenerarla con `npm install`. Lo mismo aplica para archivos temporales, de log o de entorno (`.env`).

- **Extension vscode-icons**
  La extension "vscode-icons" (VS Code Icons) agrega iconos representativos a cada tipo de archivo en el explorador. Los archivos HTML, CSS, JSON, JavaScript, etc. muestran su propio icono distintivo, facilitando la navegacion. Se instala desde el panel de extensiones buscando "vscode-icons".

- **Crear el .gitignore**
  Se crea un archivo llamado exactamente `.gitignore` en la raiz del proyecto. Dentro se listan los archivos, carpetas o patrones a excluir, uno por linea.

- **Sintaxis del .gitignore**
  Cada linea define un patron: el nombre exacto del archivo, el nombre de la carpeta seguido de `/`, o un patron con comodin como `*.log` para todos los archivos con extension `.log`.

- **Verificacion en GitHub**
  Despues de hacer commit y sync del `.gitignore`, al refrescar el repositorio en GitHub los archivos y carpetas excluidos no aparecen. Solo se ven los archivos que si deben estar en el repositorio.

- **Commit y sync del .gitignore**
  El propio archivo `.gitignore` debe ser commiteado y subido al repositorio para que todos los colaboradores tengan las mismas reglas de exclusion.

---

## Ejemplo sencillo

Archivos en el proyecto local que NO deben subirse a GitHub:
- `tokens.js` (credenciales de acceso)
- `node_modules/` (dependencias de Node.js)
- `pruebas.log` (archivo de log)

Contenido del `.gitignore`:
```
tokens.js
node_modules/
*.log
```

Flujo en VS Code:
```
1. Crear archivo .gitignore en la raiz del proyecto
2. Escribir los patrones de exclusion
3. Control de codigo fuente -> "+" junto al .gitignore
4. Mensaje: "Agregado .gitignore"
5. "Confirmar y sincronizar"

Verificar en GitHub:
-> tokens.js NO aparece
-> node_modules/ NO aparece
-> pruebas.log NO aparece
-> .gitignore SI aparece (el archivo en si si se sube)
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Patron | Explicacion |
|---|---|
| `.gitignore` | Archivo de configuracion que lista lo que Git debe ignorar |
| `tokens.js` | Ignora ese archivo especifico por nombre exacto |
| `node_modules/` | Ignora toda la carpeta y su contenido |
| `*.log` | Ignora todos los archivos cuyo nombre termina en `.log` |
| Extension vscode-icons | Agrega iconos por tipo de archivo en el explorador de VS Code |
| `Confirmar y sincronizar` | Commit + pull + push en un solo paso |

---

## Resumen final en pocas palabras

El `.gitignore` es esencial para mantener el repositorio limpio y seguro. Debe crearse al inicio del proyecto y listar los archivos sensibles (tokens, credenciales), carpetas de dependencias (`node_modules/`) y archivos temporales o de log. El propio `.gitignore` si se sube al repositorio. La extension vscode-icons mejora la experiencia visual al agregar iconos por tipo de archivo en el explorador de VS Code.
