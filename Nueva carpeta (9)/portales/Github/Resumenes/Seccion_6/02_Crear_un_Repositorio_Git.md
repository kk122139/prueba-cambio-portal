# Leccion 02: Crear un Repositorio Git

## Que se aprende en esta leccion?

En esta leccion se aprende a crear un proyecto .NET en Visual Studio 2022, inicializar un repositorio Git local y publicarlo directamente en GitHub, todo desde la interfaz grafica del IDE sin usar la terminal. Tambien se explora el .gitignore generado automaticamente y como verificar la configuracion global de Git desde Visual Studio.

---

## Puntos clave explicados

- **Crear un proyecto .NET MVC**
  Desde Visual Studio se crea un nuevo proyecto seleccionando la plantilla "Aplicacion ASP.NET Core MVC" con .NET 8. Se asigna nombre, ubicacion y se deja la solucion en el mismo directorio del proyecto.

- **Agregar al control de codigo fuente**
  Una vez creado el proyecto, se puede inicializar el repositorio Git desde el menu "Git" en la barra superior, o desde el boton que dice "Agregar al control de codigo fuente" en la barra inferior. Ambas opciones llevan al mismo panel.

- **Configuracion del repositorio local**
  Visual Studio muestra un panel para configurar el repositorio. Permite elegir la plantilla del `.gitignore` (se recomienda dejar que Visual Studio lo genere automaticamente para .NET), y tambien muestra las opciones para crear directamente en GitHub.

- **Conectar con GitHub desde Visual Studio**
  Al hacer clic en "Crear un nuevo repositorio de GitHub", Visual Studio solicita autorizacion con la cuenta de GitHub. Una vez autorizado, se puede seleccionar el propietario (cuenta u organizacion), el nombre del repositorio, hacerlo publico o privado y publicar con un solo clic.

- **El .gitignore para proyectos .NET**
  Visual Studio genera automaticamente un `.gitignore` adaptado al ecosistema .NET. Excluye carpetas tipicas como `bin/`, `obj/`, `debug/`, `release/`, `x64/`, `x86/`, etc. Esto evita subir archivos de compilacion al repositorio.

- **Icono de candado en la barra inferior**
  Despues de crear el repositorio, aparece un icono de candado en la parte inferior del IDE. Ese candado indica que no hay cambios pendientes y todo esta sincronizado con el repositorio local. No significa que este sincronizado con GitHub.

- **Configuracion global de Git desde Visual Studio**
  En "Herramientas > Opciones > Control de Codigo Fuente > Configuracion global de Git" se puede ver y editar el nombre de usuario y el email que equivalen a `git config --global user.name` y `git config --global user.email`.

---

## Ejemplo sencillo

```
Flujo completo desde Visual Studio:

1. Crear nuevo proyecto -> ASP.NET Core MVC -> .NET 8
2. Barra inferior o menu Git -> "Agregar al control de codigo fuente" -> Git
3. Panel Git -> "Crear nuevo repositorio de GitHub"
4. Autorizar Visual Studio con cuenta GitHub
5. Elegir nombre, visibilidad (publico) y clic en "Crear y enviar"
6. Verificar en GitHub -> aparece el repositorio con 2 commits iniciales:
   - "Agregar .gitattributes y .gitignore"
   - "Agregar archivos del proyecto"
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Elemento | Explicacion |
|---|---|
| `ASP.NET Core MVC` | Plantilla de proyecto .NET para aplicaciones web con patron Modelo-Vista-Controlador |
| `Agregar al control de codigo fuente` | Opcion del IDE para inicializar Git en el proyecto actual |
| `.gitignore automatico` | Visual Studio genera uno preconfigurado para .NET excluyendo bin/, obj/, debug/, etc. |
| `Candado en barra inferior` | Indica que no hay cambios pendientes en el repositorio local |
| `Crear y enviar` | Boton que crea el repositorio en GitHub y hace el primer push |
| `Herramientas > Opciones > Git` | Ruta para ver y editar la configuracion global de Git en Visual Studio |

---

## Resumen final en pocas palabras

Desde Visual Studio se puede crear un proyecto .NET, inicializar Git y publicarlo en GitHub sin usar la terminal. El IDE genera automaticamente el `.gitignore` para .NET, solicita autorizacion con GitHub y sube el proyecto con un solo clic. El candado en la barra inferior indica que el repositorio local esta al dia. La configuracion de usuario de Git se gestiona desde Herramientas > Opciones.
