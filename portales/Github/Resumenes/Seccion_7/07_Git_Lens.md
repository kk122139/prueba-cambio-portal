# Leccion 07: Git Lens

## Que se aprende en esta leccion?

En esta leccion se aprende a instalar y usar GitLens, una extension de VS Code que potencia significativamente las capacidades de Git integradas en el editor. Ofrece visualizacion grafica de ramas y commits, anotaciones de autor por linea y un panel completo de informacion del repositorio.

---

## Puntos clave explicados

- **Que es GitLens**
  GitLens (Git Supercharged) es una extension gratuita para VS Code que amplifica la integracion nativa de Git. Se instala desde el panel de extensiones buscando "GitLens" y eligiendo el resultado con el subtitulo "Git Supercharged".

- **Panel GitLens en Control de codigo fuente**
  Una vez instalado, GitLens agrega nuevas secciones al panel de "Control de codigo fuente": historial de commits, ramas, remotos, stashes guardados temporalmente, tags y mas. Toda la informacion del repositorio queda centralizada en un solo lugar.

- **Historial de commits visual**
  Desde el panel de GitLens se puede explorar el historial de commits con sus mensajes, quien los hizo y cuando. Haciendo clic sobre un commit se pueden ver exactamente los archivos que cambio y el contenido de esos cambios.

- **Commit Graph (grafico de commits)**
  GitLens incluye una vista de grafico llamada "Commit Graph" que muestra de manera visual todas las ramas y sus commits en una linea de tiempo. Permite ver donde se bifurcaron las ramas, donde se hicieron los merges, quien hizo cada cambio y en que momento. Parte de esta funcionalidad esta disponible en la version gratuita y otra en la Pro.

- **Anotaciones por linea de codigo (Git Blame)**
  Con GitLens activo, al abrir cualquier archivo y posicionar el cursor en una linea, aparece un texto discreto al final de esa linea con informacion del ultimo commit que la modifico: el mensaje del commit, el autor y el tiempo transcurrido. Esto es equivalente al comando `git blame` pero integrado directamente en el editor, linea por linea.

- **Uso practico de las anotaciones**
  Las anotaciones de linea son muy utiles para rastrear cuando se introdujo un cambio especifico o un error en el codigo. Al hacer clic en la anotacion se puede ver mas detalle del commit correspondiente.

---

## Ejemplo sencillo

```
Instalar GitLens:
Extensiones (Ctrl+Shift+X) -> buscar "GitLens" -> instalar "Git Supercharged"

Explorar el historial:
Panel "Control de codigo fuente" -> seccion "Commits"
-> Ver todos los commits con mensaje, autor y fecha
-> Clic en un commit -> ver archivos cambiados y diferencias

Commit Graph:
GitLens -> "Commit Graph"
-> Vista visual de ramas y commits en linea de tiempo
-> Ramas fusionadas, bifurcaciones, autores

Anotaciones por linea:
Abrir index.html
Posicionar cursor en cualquier linea
-> Al final de la linea aparece: "hace 2h - creado index y ejemplo.json"
-> Clic en la anotacion -> detalle del commit
```

---

## Funciones, palabras clave o elementos importantes

| Funcion / Elemento | Descripcion |
|---|---|
| GitLens (Git Supercharged) | Extension de VS Code que amplifica la integracion Git del editor |
| Panel de Commits | Historial visual de commits con detalles de cambios |
| Panel de Branches | Lista de ramas locales y remotas con su estado |
| Panel de Remotes | Informacion de la conexion con el repositorio remoto |
| Panel de Stashes | Lista de cambios guardados temporalmente con stash |
| Panel de Tags | Lista de tags creados en el repositorio |
| Commit Graph | Vista grafica de ramas y commits en linea de tiempo |
| Anotaciones por linea | Muestra el ultimo commit que modifico cada linea del archivo |

---

## Resumen final en pocas palabras

GitLens transforma VS Code en una herramienta profesional de gestion de versiones. Su funcion mas inmediata y util para el trabajo diario son las anotaciones por linea: al posicionar el cursor en cualquier linea del codigo, aparece automaticamente quien la modifico y en que commit. El Commit Graph ofrece una vision grafica del historial de ramas que facilita entender la evolucion del proyecto. Es una extension altamente recomendada para cualquier desarrollador que use VS Code con Git.
