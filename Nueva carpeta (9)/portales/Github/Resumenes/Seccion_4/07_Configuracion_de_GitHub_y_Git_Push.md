# Leccion 07: Configuracion de GitHub y Git Push

## Que se aprende en esta leccion?

En esta leccion se repasa el proceso completo para conectar el repositorio local con un nuevo repositorio remoto en GitHub y enviar todos los commits con `git push`. Es un repaso practico de lo aprendido en secciones anteriores, aplicado al proyecto que se ha venido trabajando en esta seccion.

---

## Puntos clave explicados

- **Crear el repositorio en GitHub**
  Desde la cuenta de GitHub se crea un nuevo repositorio publico con el mismo nombre del proyecto local (en este caso "practica-repositorio-2"). No se inicializa con archivos porque el contenido ya existe en el repositorio local.

- **Opciones al crear el repositorio en GitHub**
  GitHub ofrece crear el repositorio con o sin archivos iniciales. Como ya se tiene todo el trabajo en local, se elige la opcion de no inicializar el repositorio para que tome directamente los archivos que vienen del push.

- **Conectar el repositorio local con el remoto**
  GitHub muestra la URL del nuevo repositorio. Con esa URL se ejecuta:
  ```
  git remote add origin URL_del_repositorio
  ```
  Esto vincula el repositorio local con el remoto. `origin` es el nombre convencional del repositorio remoto.

- **Enviar los commits al repositorio remoto con git push**
  Una vez conectado, se ejecuta `git push origin master` (o el nombre de la rama principal en local). Esto sube todos los commits del repositorio local al repositorio remoto en GitHub.

- **Autenticacion**
  La primera vez que se hace push desde un equipo, GitHub solicita autenticacion. Se puede hacer a traves del navegador si ya se esta logueado, o mediante un token de acceso personal.

- **Verificar en GitHub**
  Despues del push, al refrescar la pagina del repositorio en GitHub aparecen todos los archivos y el historial completo de commits que se hicieron localmente.

- **Es un repaso, no contenido nuevo**
  El instructor aclara que este proceso ya fue visto en secciones anteriores. Se repite aqui para reforzarlo y practicarlo rapidamente, ya que es una operacion que se usa constantemente.

---

## Ejemplo sencillo

```
1. Crear repositorio en GitHub (sin archivos iniciales)
2. Copiar la URL del repositorio

3. Conectar el repositorio local con el remoto:
   git remote add origin https://github.com/usuario/practica-repositorio-2.git

4. Enviar los commits al repositorio remoto:
   git push origin master

5. Autenticarse si se solicita (via navegador o token)

6. Ir a GitHub y refrescar la pagina
   -> Aparecen todos los archivos y el historial de commits
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `git remote add origin URL` | Vincula el repositorio local con el repositorio remoto en GitHub |
| `origin` | Nombre convencional que se le da al repositorio remoto principal |
| `git push origin master` | Envia todos los commits de la rama local al repositorio remoto |
| `git log --oneline` | Util para verificar que commits se enviaran antes del push |
| `Autenticacion` | Proceso de verificar la identidad del usuario antes de permitir el push |
| `Repositorio publico` | Visible para todos, pero solo los autorizados pueden hacer commits |

---

## Resumen final en pocas palabras

Para enviar un repositorio local a GitHub se siguen tres pasos: crear el repositorio en GitHub, conectarlo al local con `git remote add origin URL` y ejecutar `git push origin master`. Al refrescar GitHub, el repositorio muestra todos los archivos y el historial completo de commits. Este proceso es el mismo que se aprendio anteriormente y se repasa aqui para consolidarlo.
