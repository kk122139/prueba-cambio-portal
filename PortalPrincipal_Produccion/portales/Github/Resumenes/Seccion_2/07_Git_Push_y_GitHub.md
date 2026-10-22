# Leccion 07: Git Push y GitHub

## Que se aprende en esta leccion?

En esta leccion se aprende a conectar el repositorio local con un repositorio remoto en GitHub y a enviar todos los cambios locales usando el comando `git push`. Es el paso que cierra el ciclo completo de trabajo con Git: desde la carpeta local hasta GitHub.

---

## Puntos clave explicados

- **Crear el repositorio en GitHub**
  Antes de poder enviar cambios, se debe crear un repositorio en GitHub. Se le da un nombre, se elige si sera publico o privado, y se crea sin archivos iniciales para que tome los del repositorio local.

- **Repositorio publico vs privado**
  Un repositorio publico puede ser visto por cualquier persona, pero no cualquiera puede hacer commits (solo los autorizados). Un repositorio privado no puede verse ni accederse sin permiso explcito del dueno.

- **Conectar el repositorio local con el remoto: git remote add**
  Despues de crear el repositorio en GitHub, este entrega una URL. Con esa URL se conecta el repositorio local al remoto usando el comando `git remote add origin URL`. El nombre `origin` es la convencion que usa la comunidad para nombrar el repositorio remoto principal.

- **Enviar los cambios al remoto: git push**
  El comando `git push origin nombre_rama_local` envia todos los commits del repositorio local al repositorio remoto en GitHub. Si la rama local se llama `rama principal`, el comando seria: `git push origin rama principal`.

- **Autenticacion**
  La primera vez que se hace un `git push`, GitHub solicita autenticacion. Esto puede hacerse a traves del navegador (si ya se esta logueado) o mediante un token. Esto es necesario incluso en repositorios publicos para poder hacer commits.

- **El historial se sube completo**
  Al hacer `git push`, no solo se suben los archivos: tambien se transfiere el historial completo de commits, con sus mensajes, fechas y autores. Esto permite ver en GitHub exactamente que se hizo en cada commit.

- **Verificar en GitHub**
  Despues del push, se puede ir al repositorio en GitHub, refrescar la pagina y verificar que todos los archivos y commits aparecen correctamente sincronizados.

---

## Ejemplo sencillo

```
1. Crear repositorio en GitHub (publico, sin archivos iniciales)
2. Copiar la URL del repositorio
3. git remote add origin https://github.com/usuario/proyecto-uno.git
4. git push origin rama-principal
5. Ingresar credenciales si se solicitan
6. Refrescar GitHub para verificar que los archivos subieron
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `git remote add origin URL` | Conecta el repositorio local con el repositorio remoto usando la URL de GitHub |
| `origin` | Nombre convencional que se le da al repositorio remoto principal |
| `git push origin nombre_rama` | Envia los commits del repositorio local al repositorio remoto en GitHub |
| `Repositorio publico` | Visible para todos, pero solo los autorizados pueden hacer commits |
| `Repositorio privado` | Solo el dueno y colaboradores autorizados pueden verlo y hacer commits |
| `Autenticacion` | Proceso de verificar identidad antes de poder enviar cambios a GitHub |
| `Quick Setup` | Pantalla que muestra GitHub al crear un repositorio nuevo con las instrucciones para conectarlo |

---

## Resumen final en pocas palabras

`git push` es el comando que envia los cambios del repositorio local al repositorio remoto en GitHub. Para usarlo, primero se debe crear el repositorio en GitHub y conectarlo al local con `git remote add origin URL`. Al hacer el push, se transfiere no solo el codigo sino tambien el historial completo de commits.
