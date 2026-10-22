# Leccion 04: Creacion del Repositorio y Sincronizacion en GitHub

## Que se aprende en esta leccion?

En esta leccion se crea el repositorio remoto en GitHub y se conecta con el repositorio local para hacer el primer push. A partir de aqui el proyecto queda sincronizado y disponible para que los colaboradores puedan acceder a el.

---

## Puntos clave explicados

- **Commit previo del README**
  Antes de conectarse a GitHub, se hace `git add .` y `git commit -m "Agregado README.md"` para confirmar el README en el repositorio local. Al ejecutar `git log --oneline` aparecen ya dos commits: la inicializacion del proyecto y el README.

- **Crear el repositorio en GitHub**
  Se va a la cuenta de GitHub, se crea un nuevo repositorio con el nombre `formulario-contacto`, se deja publico y sin inicializar (sin README, sin .gitignore, sin licencia desde GitHub), ya que todo eso viene del repositorio local.

- **Conectar el repositorio local con el remoto**
  GitHub muestra la URL del nuevo repositorio. Con esa URL se ejecuta en la terminal:
  ```
  git remote add origin URL_del_repositorio
  ```
  Esto vincula el repositorio local con el remoto. El parametro `-u` en el primer push establece el rastreo entre ambas ramas.

- **Primer push con -u**
  Para el primer push se usa `git push -u origin master`. El flag `-u` (upstream) configura la relacion de rastreo entre la rama local `master` y la remota `origin/master`, de modo que en futuros pushes basta con escribir solo `git push`.

- **Verificacion en GitHub**
  Al refrescar la pagina del repositorio en GitHub aparecen el `.gitignore` y el `README.md` renderizado. El README se muestra como la portada del proyecto.

- **Plan de trabajo que sigue**
  Con el repositorio ya sincronizado, el siguiente paso es crear el archivo `formulario.html` directamente en la rama `master`, ya que en este punto solo trabaja el usuario uno. Mas adelante se creara una rama separada para los estilos CSS y se dara acceso a un colaborador para la parte de JavaScript.

---

## Ejemplo sencillo

```
1. Hacer commit del README si no se habia hecho:
   git add .
   git commit -m "Agregado README.md"

2. Crear repositorio en GitHub (publico, sin inicializar)

3. Conectar local con remoto:
   git remote add origin https://github.com/usuario/formulario-contacto.git

4. Primer push:
   git push -u origin master

5. Refrescar GitHub
   -> Aparece el .gitignore y el README renderizado
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `git remote add origin URL` | Vincula el repositorio local con el repositorio remoto en GitHub |
| `git push -u origin master` | Primer push que establece el rastreo entre la rama local y la remota |
| `-u` (upstream) | Flag que configura el rastreo para futuros pushes mas cortos |
| `origin` | Nombre convencional del repositorio remoto principal |
| Repositorio sin inicializar | Se crea sin README ni .gitignore en GitHub porque ya vienen del local |

---

## Resumen final en pocas palabras

Se crea el repositorio en GitHub sin inicializarlo, se conecta con el local usando `git remote add origin URL` y se hace el primer push con `git push -u origin master`. Al refrescar GitHub el proyecto queda visible con el README como portada. A partir de este punto el repositorio esta disponible para que cualquier colaborador pueda clonarlo y empezar a trabajar.
