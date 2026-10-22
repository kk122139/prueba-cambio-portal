# Leccion 06: Git Ignore

## Que se aprende en esta leccion?

En esta leccion se aprende que es el archivo `.gitignore`, para que sirve y como configurarlo correctamente. Este archivo le indica a Git que archivos o carpetas debe ignorar completamente, de modo que nunca se incluyan en el control de versiones ni se suban al repositorio remoto.

---

## Puntos clave explicados

- **Que es el .gitignore**
  Es un archivo de configuracion especial que se crea en la raiz del proyecto. Su nombre debe escribirse exactamente como `.gitignore` (con punto al inicio, que indica que es un archivo oculto). Dentro de el se listan los archivos, carpetas o patrones que Git debe ignorar completamente.

- **Para que sirve**
  Hay muchos archivos que existen en el proyecto local pero que no deben subirse al repositorio: archivos temporales, de compilacion, de configuracion del editor, carpetas con dependencias, logs, etc. El `.gitignore` le dice a Git que los excluya de cualquier operacion (add, commit, push).

- **Sintaxis del .gitignore**
  - Un patron por linea
  - El caracter `#` es para comentarios
  - El asterisco `*` es un comodin que representa cualquier secuencia de caracteres
  - La barra `/` se usa para indicar carpetas

- **Ejemplos comunes de lo que se incluye en el .gitignore**
  - Archivos de compilacion: `*.r`, `*.class`
  - Archivos de configuracion del IDE: `.vscode/`, `*.iml`
  - Archivos temporales: `*.tmp`, `*.lock`, `*.log`
  - Carpeta de dependencias: `/node_modules/` (comun en proyectos con Angular o React)
  - Carpetas de build o distribucion: `/build/`, `/dist/`
  - Archivos del sistema operativo: `.DS_Store`, `Thumbs.db`

- **Agregar el .gitignore antes de empezar a trabajar**
  La recomendacion es crear y configurar el `.gitignore` al inicio del proyecto, antes de hacer el primer commit. Si un archivo ya fue rastreado por Git (ya se le hizo add y commit), simplemente agregarlo al .gitignore no es suficiente.

- **Dejar de rastrear un archivo ya commiteado**
  Si un archivo ya esta siendo rastreado por Git y se quiere ignorar despues, hay que ejecutar el comando `git rm -r --cached nombre_archivo`. Esto le dice a Git que deje de hacerle seguimiento sin borrar el archivo del disco. Luego hay que hacer add y commit del `.gitignore`.

- **El .gitignore si debe commitearse**
  Aunque el .gitignore dice que ignorar, el propio archivo `.gitignore` si debe agregarse al repositorio con `git add` y `git commit` para que todos los colaboradores del proyecto tengan la misma configuracion.

---

## Ejemplo sencillo

Crear el archivo `.gitignore` en la raiz del proyecto y agregar:

```
# Archivos de log
*.log

# Carpeta de dependencias
/node_modules/

# Archivos temporales
*.tmp
*.lock

# Archivo especifico
empresa.html
```

Agregar el .gitignore al repositorio:
```
git add .gitignore
git commit -m "Agregado .gitignore"
```

Si ya se hizo commit de un archivo que se quiere ignorar:
```
git rm -r --cached empresa.html
git add .
git commit -m "Dejar de rastrear empresa.html"
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `.gitignore` | Archivo de configuracion que lista los archivos y carpetas que Git debe ignorar |
| `*` | Comodin que representa cualquier secuencia de caracteres en el nombre del archivo |
| `#` | Caracter para escribir comentarios dentro del .gitignore |
| `*.log` | Patron que ignora todos los archivos con extension .log |
| `/node_modules/` | Forma de ignorar una carpeta completa y todo su contenido |
| `git rm -r --cached nombre` | Comando para dejar de rastrear un archivo que ya fue commiteado, sin borrarlo del disco |

---

## Resumen final en pocas palabras

El `.gitignore` es un archivo esencial en cualquier proyecto con Git. Permite excluir del control de versiones los archivos que no deben compartirse: temporales, de compilacion, carpetas de dependencias, etc. La recomendacion es crearlo y configurarlo antes de empezar a trabajar para evitar comprometer informacion innecesaria o sensible en el repositorio.
