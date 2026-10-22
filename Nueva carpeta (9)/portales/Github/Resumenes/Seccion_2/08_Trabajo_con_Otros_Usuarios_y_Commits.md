# Leccion 08: Trabajo con Otros Usuarios y Commits

## Que se aprende en esta leccion?

En esta leccion se muestra, de forma simulada, como se ve el historial de commits en GitHub cuando varios usuarios trabajan sobre el mismo repositorio. Se usa `git config` para cambiar temporalmente el usuario y emular el comportamiento de un colaborador externo que hace cambios y los envia al repositorio remoto.

---

## Puntos clave explicados

- **Esta leccion es demostrativa**
  El instructor aclara al inicio que este video es informativo y no es necesario replicarlo. Su objetivo es mostrar como lucen los commits de distintos usuarios en GitHub.

- **Cada commit queda asociado a un usuario**
  GitHub asocia cada commit al usuario cuyo correo electronico esta configurado en `git config`. Esto permite ver en el historial quien hizo que cambio y en que momento.

- **Cambiar temporalmente el usuario con git config**
  Para emular otro usuario, se cambia el nombre y correo con:
  ```
  git config --global user.name "NombreUsuario"
  git config --global user.email "correo@ejemplo.com"
  ```
  Esto aplica globalmente en el equipo hasta que se vuelva a cambiar.

- **El correo debe estar asociado a una cuenta de GitHub**
  GitHub identifica al autor de un commit por el correo electronico, no solo por el nombre. Si el correo no corresponde a ninguna cuenta de GitHub, el commit puede aparecer sin avatar o usuario vinculado.

- **El flujo de trabajo es siempre el mismo**
  Sin importar quien haga los cambios, el flujo es identico: crear o editar archivos, `git add`, `git commit -m "mensaje"`, `git push origin rama`. Esto aplica para cualquier colaborador del equipo.

- **El historial en GitHub muestra todos los autores**
  En la seccion de commits del repositorio en GitHub se puede ver el listado de todos los commits con su mensaje, fecha y el usuario que los realizo. Es posible hacer clic en cada commit para ver exactamente que lineas de codigo se agregaron, modificaron o eliminaron.

- **Restaurar el usuario original**
  Al finalizar la demostracion, el instructor vuelve a configurar su nombre y correo originales con `git config --global user.name` y `git config --global user.email`, dejando el equipo como estaba.

---

## Ejemplo sencillo

Flujo demostrado en la leccion (con usuario simulado):

```
1. git config --global user.name "UsuarioJohn"
2. git config --global user.email "john@ejemplo.com"
3. Crear archivo estilos.css con body { background-color: blueviolet; }
4. git add .
5. git commit -m "Creado estilos.css e index modificado"
6. git push origin rama-principal
7. En GitHub aparecera el commit con el nombre del nuevo usuario
8. Restaurar usuario original:
   git config --global user.name "NombreOriginal"
   git config --global user.email "correooriginal@gmail.com"
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `git config --global user.name` | Cambia el nombre del usuario que aparecera asociado a los commits |
| `git config --global user.email` | Cambia el correo del usuario que aparecera asociado a los commits |
| `git config --list` | Muestra la configuracion actual de Git, incluyendo nombre y correo |
| `Historial de commits` | Vista en GitHub que muestra todos los commits con autor, fecha y mensaje |
| `Colaborador` | Persona que tiene acceso para hacer commits en un repositorio |
| `Correo asociado a GitHub` | El correo del `git config` debe coincidir con el de la cuenta de GitHub para que el commit quede vinculado al usuario correcto |

---

## Resumen final en pocas palabras

Cuando varios usuarios trabajan en el mismo repositorio, cada commit queda registrado con el nombre y correo de quien lo realizo. GitHub usa el correo configurado en `git config` para identificar al autor. El historial del repositorio refleja todos los cambios de todos los colaboradores, con fecha, mensaje y usuario.
