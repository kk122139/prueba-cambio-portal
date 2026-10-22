# Leccion 09: Git Pull y GitHub

## Que se aprende en esta leccion?

En esta leccion se aprende el comando `git pull`, que permite traer al repositorio local los cambios que otros han subido al repositorio remoto. Tambien se explica la diferencia clave entre `git pull` y `git clone`, dos comandos que pueden confundirse pero que sirven para propositos distintos.

---

## Puntos clave explicados

- **Que es git pull**
  Es el comando que trae los cambios mas recientes desde el repositorio remoto y los fusiona automaticamente con la rama local. Es fundamental cuando se trabaja en equipo, ya que permite mantener el repositorio local actualizado con lo que otros colaboradores han subido.

- **git pull = git fetch + git merge**
  Internamente, `git pull` realiza dos operaciones: primero descarga los cambios del repositorio remoto (`git fetch`), y luego los fusiona con la rama local (`git merge`). Todo esto ocurre automaticamente con un solo comando.

- **Cuando usar git pull**
  Se usa cuando ya existe un repositorio local y se necesita actualizar con los cambios que se hicieron en el remoto. Por ejemplo, cuando un colega subio un archivo nuevo y el repositorio local no lo tiene.

- **Diferencia entre git pull y git clone**
  Son comandos completamente distintos:
  - `git clone`: se usa la primera vez, cuando no existe copia local. Descarga el proyecto completo desde cero.
  - `git pull`: se usa cuando ya existe un repositorio local y solo se quiere actualizar con los cambios nuevos del remoto.

- **Como se ejecuta git pull**
  El formato del comando es:
  ```
  git pull origin nombre_rama_local
  ```
  Donde `origin` es el nombre del repositorio remoto y `nombre_rama_local` es la rama que se quiere actualizar, por ejemplo `rama-principal` o `main`.

- **Practica en la leccion**
  Se edita directamente un archivo en GitHub (simulando que otro usuario hizo cambios en el remoto). Luego, desde el repositorio local, se ejecuta `git pull` y se comprueba que el archivo se actualiza automaticamente con el nuevo contenido.

- **Conflictos**
  Si al fusionar los cambios del remoto con la rama local hay partes del codigo que entran en conflicto, Git pedira que se resuelvan manualmente antes de completar la fusion.

---

## Ejemplo sencillo

```
Escenario: alguien edito index.html directamente en GitHub y agrego un H2.
El repositorio local no tiene ese cambio.

git pull origin rama-principal

Resultado: el archivo index.html en local se actualiza
automaticamente con el H2 que se agrego en el remoto.
```

Diferencia resumida:
```
git clone URL       -> Primera vez, sin repositorio local previo
git pull origin rama -> Ya existe repositorio local, solo actualizar
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `git pull origin nombre_rama` | Trae los cambios del repositorio remoto y los fusiona con la rama local |
| `git fetch` | Primera parte interna del git pull: descarga los cambios sin fusionarlos |
| `git merge` | Segunda parte interna del git pull: fusiona los cambios descargados en la rama local |
| `Fusion (merge)` | Proceso de combinar los cambios del remoto con los del repositorio local |
| `Conflicto` | Situacion que ocurre cuando dos cambios distintos afectan las mismas lineas de un archivo |
| `git clone` | Comando para descargar un repositorio remoto por primera vez cuando no existe copia local |
| `origin` | Nombre convencional del repositorio remoto en GitHub |

---

## Resumen final en pocas palabras

`git pull` es el comando para traer y aplicar en local los cambios que otros subieron al repositorio remoto. Se usa cuando ya existe un repositorio local y se necesita actualizarlo. La diferencia con `git clone` es clara: clone es para la primera vez (sin copia local), pull es para actualizar una copia que ya existe.
