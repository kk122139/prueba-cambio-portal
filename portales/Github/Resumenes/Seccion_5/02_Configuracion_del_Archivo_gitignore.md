# Leccion 02: Configuracion del Archivo gitignore

## Que se aprende en esta leccion?

En esta leccion se configura el archivo `.gitignore` como uno de los primeros pasos del proyecto, antes de empezar a escribir codigo. Se crean archivos y carpetas de ejemplo para demostrar como funciona la exclusion y se hace el primer commit real del proyecto.

---

## Puntos clave explicados

- **El .gitignore se configura al inicio**
  La recomendacion es crear y configurar el `.gitignore` antes de empezar a trabajar en el codigo. Hacerlo desde el principio evita problemas de tener que desrastrear archivos que ya fueron commiteados.

- **Archivos de ejemplo que se ignoran**
  En la leccion se crean tres elementos para demostrar el funcionamiento del .gitignore:
  - Un archivo `info.txt` con la descripcion del proyecto (datos internos del equipo, no deben subirse)
  - Una carpeta `pruebas/` con un archivo `test.log`
  - Cualquier archivo con extension `.lock`

- **Contenido del .gitignore en este proyecto**
  Se configuran tres reglas de exclusion:
  - `pruebas/` — ignora toda la carpeta de pruebas
  - `*.lock` — ignora todos los archivos con extension lock
  - `info.txt` — ignora este archivo especifico

- **Efecto visual en VS Code**
  Una vez configurado el .gitignore, los archivos y carpetas excluidos aparecen en gris en el explorador de VS Code. Esta es la confirmacion visual de que Git los esta ignorando correctamente.

- **El .gitignore si debe commitearse**
  Aunque define que ignorar, el propio archivo `.gitignore` debe ser agregado al repositorio con `git add` y `git commit`, para que todos los colaboradores tengan las mismas reglas de exclusion.

- **Commit del .gitignore**
  Se hace `git add .` y luego `git commit -m "Inicializacion de proyecto y archivo .gitignore"`. Al ejecutar `git log --oneline` se puede ver este primer commit registrado correctamente.

---

## Ejemplo sencillo

Contenido del `.gitignore` para este proyecto:

```
# Carpeta de pruebas internas
pruebas/

# Archivos con extension lock
*.lock

# Archivo de informacion interna del proyecto
info.txt
```

Agregar al repositorio:
```
git add .
git commit -m "Inicializacion de proyecto y archivo .gitignore"
git log --oneline
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Regla | Explicacion |
|---|---|
| `pruebas/` | Ignora toda la carpeta llamada pruebas y su contenido |
| `*.lock` | Ignora todos los archivos cuyo nombre termine en .lock |
| `info.txt` | Ignora este archivo especifico por su nombre exacto |
| Color gris en VS Code | Indicador visual de que un archivo o carpeta esta siendo ignorado por Git |
| `git add .` | Agrega el .gitignore y cualquier otro archivo pendiente |
| `git log --oneline` | Confirma que el commit quedo registrado correctamente |

---

## Resumen final en pocas palabras

El `.gitignore` es uno de los primeros archivos que se crean en cualquier proyecto. En esta leccion se configura para excluir una carpeta de pruebas, archivos `.lock` y un archivo `info.txt`. Una vez creado, se hace commit del `.gitignore` junto con los demas archivos. Los archivos excluidos aparecen en gris en VS Code como confirmacion visual de que estan siendo ignorados.
