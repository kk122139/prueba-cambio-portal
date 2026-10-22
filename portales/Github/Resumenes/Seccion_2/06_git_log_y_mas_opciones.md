# Leccion 06: Git Log y Mas Opciones

## Que se aprende en esta leccion?

En esta leccion se practica el uso del comando `git log` para revisar el historial completo de commits realizados en el proyecto. Tambien se presenta una variacion mas compacta del mismo comando que muestra la informacion en una sola linea por commit.

---

## Puntos clave explicados

- **Para que sirve git log**
  Permite ver todo el historial de commits del repositorio. Es util para recordar que cambios se hicieron, cuando y por quien. Los commits aparecen ordenados de mas reciente a mas antiguo.

- **Que informacion muestra git log**
  Por cada commit muestra cuatro datos:
  - El ID completo del commit (un codigo largo y unico)
  - El HEAD, que indica en que rama se esta trabajando
  - El autor y su correo electronico (configurados previamente con `git config`)
  - La fecha y hora del commit
  - El mensaje descriptivo del commit

- **Los commits se muestran de mas reciente a mas antiguo**
  El ultimo commit realizado aparece primero en la lista. Esto facilita ver rapidamente que fue lo ultimo que se hizo en el proyecto.

- **Como navegar y salir del git log**
  Cuando hay muchos commits, `git log` muestra la informacion en modo de paginacion. Para ver mas commits se presiona `Enter`. Para salir de esa vista se presiona `Escape`, luego se escriben los caracteres `:wq` y se presiona `Enter`.

- **git log --oneline: version compacta**
  Es una variacion del comando que muestra el mismo historial pero de forma resumida: cada commit ocupa una sola linea con su ID abreviado y el mensaje. Es muy util cuando hay muchos commits y se quiere tener una vista rapida del historial.

---

## Ejemplo sencillo

Luego de haber hecho varios commits, se ejecuta:

```
git log
```

Resultado (de mas reciente a mas antiguo):
```
commit a1b2c3d...
Author: NombreUsuario <correo@gmail.com>
Date:   Sabado 20 de abril - 10:30

    Funcionalidad 2: creado cotizador.html

commit e4f5g6h...
Author: NombreUsuario <correo@gmail.com>
Date:   Sabado 20 de abril - 10:15

    Funcionalidad 1: editado index y creado main.js
```

Version compacta con --oneline:

```
git log --oneline
```

Resultado:
```
a1b2c3d Funcionalidad 2: creado cotizador.html
e4f5g6h Funcionalidad 1: editado index y creado main.js
f7g8h9i Archivo empresa modificado con parrafo H4 H5
j1k2l3m Agregado proyecto y pagina index
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `git log` | Muestra el historial completo de commits con ID, autor, fecha y mensaje |
| `git log --oneline` | Muestra el historial de commits resumido en una sola linea por commit |
| `ID del commit` | Codigo unico que identifica cada commit en el historial |
| `HEAD` | Indica la rama en la que se esta trabajando actualmente |
| `Author` | Nombre y correo del desarrollador que hizo el commit, tomado del `git config` |
| `Date` | Fecha y hora exacta en que se realizo el commit |
| `:wq + Enter` | Forma de salir del modo de paginacion que abre `git log` cuando hay muchos commits |
| `clear` | Comando para limpiar la pantalla de la terminal antes de ejecutar otros comandos |

---

## Resumen final en pocas palabras

`git log` es el comando que permite ver toda la historia del proyecto: quien hizo cada cambio, cuando y que hizo. La variacion `git log --oneline` ofrece la misma informacion de forma mas compacta, ideal para tener una vista rapida del historial. Ambos son comandos de solo lectura, no modifican nada en el repositorio.
