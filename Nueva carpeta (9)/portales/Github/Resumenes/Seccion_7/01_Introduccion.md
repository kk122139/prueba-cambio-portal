# Leccion 01: Introduccion

## Que se aprende en esta leccion?

En esta leccion se presenta la seccion dedicada a la integracion de Git y GitHub con Visual Studio Code. Se explica como VS Code tiene control de versiones integrado de forma nativa y se hace el primer contacto con la pestaña "Control de codigo fuente", inicializando el repositorio y creando el primer archivo del proyecto.

---

## Puntos clave explicados

- **Diferencia con lo visto antes**
  En secciones anteriores del curso se trabajo con Git desde la linea de comandos (Git Bash o terminal). En esta seccion el enfoque es usar la interfaz grafica de VS Code para las mismas operaciones, aprovechando su integracion nativa con Git.

- **VS Code tiene Git integrado**
  VS Code viene con soporte Git sin necesidad de instalar nada adicional. Se accede desde la pestaña "Control de codigo fuente" (icono de ramas en la barra lateral izquierda). Tambien se pueden ver todos los comandos disponibles con `Ctrl+Shift+P` y escribiendo "Git".

- **Terminal integrada en VS Code**
  VS Code incluye un terminal integrado que evita tener que abrir ventanas externas. Desde ese terminal se pueden ejecutar comandos Git normalmente. Esto no es excluyente: se puede usar la interfaz grafica y la terminal en paralelo segun convenga.

- **Inicializar el repositorio desde la interfaz**
  Desde la pestaña "Control de codigo fuente", si la carpeta no tiene repositorio, aparece el boton "Inicializar repositorio". Esto equivale exactamente a ejecutar `git init` en la terminal.

- **Deteccion automatica de cambios**
  En cuanto se crea o modifica un archivo, VS Code lo detecta automaticamente y muestra el cambio en la pestaña de control de versiones. Un archivo nuevo aparece con la etiqueta "U" (Untracked — sin seguimiento), indicando que existe en el directorio de trabajo pero aun no en el staging ni en el repositorio.

- **Icono "Almacenar cambios provisionalmente"**
  Al pasar el cursor sobre un archivo en el panel de cambios, aparece un icono "+" que equivale a `git add`. Esto agrega el archivo al area de staging.

---

## Ejemplo sencillo

```
Flujo inicial en VS Code:

1. Crear carpeta "practica-vscode-git"
2. Clic derecho -> Abrir con Code
3. Pestaña "Control de codigo fuente" -> "Inicializar repositorio"
   (equivale a: git init)

4. Crear archivo index.html
   -> VS Code detecta el archivo con etiqueta U (Untracked)

5. Escribir contenido HTML basico, guardar (Ctrl+S)
   -> El icono "+" aparece al pasar el cursor

6. Verificar en terminal integrada (Ver > Terminal):
   Ctrl+Shift+P -> "Git" -> lista de comandos disponibles
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Elemento | Equivalente Git | Explicacion |
|---|---|---|
| `Control de codigo fuente` | - | Pestaña de VS Code con la integracion nativa de Git |
| `Inicializar repositorio` | `git init` | Inicializa el repositorio en la carpeta actual |
| `Ctrl+Shift+P` + "Git" | - | Muestra todos los comandos Git disponibles en VS Code |
| Etiqueta `U` | Untracked | Archivo nuevo en el directorio de trabajo, sin seguimiento |
| Icono `+` | `git add` | Agrega el archivo al area de staging |
| Terminal integrada | Terminal / Git Bash | Terminal dentro del IDE para ejecutar comandos |

---

## Resumen final en pocas palabras

VS Code tiene integracion nativa con Git accesible desde la pestaña "Control de codigo fuente". Inicializar el repositorio, detectar cambios y agregar archivos al staging se pueden hacer con clics, sin necesidad de la terminal. Sin embargo, el terminal integrado esta disponible en todo momento para quien prefiera los comandos. Los conceptos de Git (staging, commit, push) son exactamente los mismos, solo cambia la forma de ejecutarlos.
