## Leccion 6: Configuracion Inicial de Git

### Que se aprende en esta leccion?

En esta leccion se aprende a usar el comando `git config` para configurar el nombre de usuario y el correo electronico en Git. Esta configuracion es fundamental porque permite identificar quien realiza cada cambio en un proyecto.

---

### Puntos clave explicados

- **Para que sirve git config**
  Antes de empezar a trabajar con Git es necesario decirle quien eres. El comando `git config` permite asociar tu nombre y correo a todos los cambios que hagas. Asi, en el historial del proyecto queda registrado quien hizo cada modificacion y en que momento.

- **Por que es importante identificarse**
  En un equipo de trabajo es fundamental saber quien hizo cada cambio. Sin esta configuracion, no se puede rastrear la responsabilidad de cada modificacion en el codigo.

- **Configuracion global vs por proyecto**
  Se puede configurar Git de forma global (aplica a todos los proyectos del equipo) o de forma especifica para un solo proyecto. Para la mayoria de los casos, la configuracion global es suficiente.

- **Verificar la configuracion aplicada**
  Despues de configurar el nombre y el correo, se puede usar el comando `git config --list` para ver toda la informacion que quedo guardada, incluyendo el nombre de usuario, el correo y el nombre de la rama por defecto.

- **Rama por defecto: master**
  Cuando se inicia un repositorio con Git, la rama principal se llama "master" por defecto. Este nombre se puede cambiar si se desea.

---

### Ejemplo sencillo

Para configurar el nombre de usuario de forma global, se escribe en Git Bash:

```
git config --global user.name "Tu Nombre"
```

Para configurar el correo electronico:

```
git config --global user.email "tucorreo@email.com"
```

Para verificar que la configuracion quedo guardada:

```
git config --list
```

El resultado mostrara algo como:

```
user.name=Tu Nombre
user.email=tucorreo@email.com
init.defaultBranch=master
```

---

### Funciones, palabras clave o elementos importantes

| Termino | Explicacion |
|---|---|
| **git config** | Comando para configurar opciones de Git como el nombre y el correo |
| **--global** | Parametro que hace que la configuracion aplique a todos los proyectos del equipo |
| **user.name** | Campo donde se configura el nombre del desarrollador |
| **user.email** | Campo donde se configura el correo electronico del desarrollador |
| **git config --list** | Comando para ver toda la configuracion actual de Git |
| **clear** | Comando para limpiar la pantalla de la terminal |
| **master** | Nombre de la rama principal que Git asigna por defecto al crear un repositorio |
| **Trazabilidad** | Capacidad de saber quien hizo que cambio y en que momento dentro del historial |

---

### Resumen final en pocas palabras

El comando `git config` es uno de los primeros que se deben aprender. Permite registrar el nombre y el correo del desarrollador para que cada cambio quede correctamente identificado en el historial del proyecto. Esta configuracion se realiza una sola vez de forma global y aplica a todos los proyectos futuros.
