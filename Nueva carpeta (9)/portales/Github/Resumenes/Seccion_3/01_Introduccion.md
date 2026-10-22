# Leccion 01: Introduccion a las Ramas

## Que se aprende en esta leccion?

En esta leccion se presenta el concepto fundamental de las ramas en Git. Se explica para que sirven, cuales son sus ventajas en el desarrollo de software colaborativo y como funciona el puntero HEAD. Es una leccion principalmente conceptual que sienta las bases de todo lo que se vera en la seccion.

---

## Puntos clave explicados

- **Que es una rama (branch)**
  Una rama es una linea de desarrollo independiente dentro de un proyecto. Cada rama tiene su propio conjunto de cambios y commits, y lo que se hace en una rama no afecta a las demas hasta que se fusionen.

- **Para que sirven las ramas**
  Permiten a los desarrolladores trabajar en nuevas funcionalidades, correcciones de errores o experimentos de forma aislada, sin tocar el codigo de la rama principal que ya funciona correctamente.

- **La rama principal (master)**
  Al crear un repositorio con `git init`, se crea automaticamente una rama llamada `master`. Esta es la rama principal del proyecto y debe mantenerse siempre estable y sin errores.

- **Flujo correcto con ramas**
  Cuando se necesita una nueva funcionalidad, se crea una rama separada, se trabaja en ella, y una vez validada y probada, se fusiona (merge) con la rama principal.

- **Utilidades de las ramas**
  - Desarrollo independiente sin afectar el codigo base
  - Aislamiento de cambios para pruebas y experimentos
  - Facilidad de colaboracion en equipo
  - Seguimiento de cada funcionalidad por separado
  - Implementacion gradual de nuevas caracteristicas
  - Posibilidad de revertir cambios sin afectar el resto del proyecto

- **Que es HEAD**
  HEAD es un indicador o apuntador que senala el ultimo commit realizado en la rama en la que se esta trabajando actualmente. Si se cambia de rama, HEAD se mueve a esa nueva rama. Es como un marcador que dice "aqui estoy ahora mismo".

---

## Ejemplo sencillo

```
Rama master (principal):
  Commit 1: se crea index.html
  Commit 2: se crea empresa.html

Se necesita una nueva funcionalidad -> se crea una rama nueva:
  Rama "funcionalidad-contacto":
    Commit 3: se crea servicios.html
    Commit 4: se crea contacto.html

Estos cambios NO afectan la rama master hasta hacer un merge.
```

Cuando se hace `git checkout` hacia una nueva rama, HEAD se mueve a esa rama. Cada nuevo commit en esa rama avanza el HEAD en ella.

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `rama / branch` | Linea de desarrollo independiente dentro del proyecto |
| `master` | Nombre de la rama principal que Git crea por defecto al iniciar un repositorio |
| `HEAD` | Apuntador que indica en que rama y en que commit se esta trabajando en este momento |
| `merge` | Proceso de fusionar los cambios de una rama con otra |
| `git checkout` | Comando para moverse entre ramas (crea una nueva rama o cambia a una existente) |
| `git commit` | Guarda los cambios en la rama actual y avanza el HEAD |

---

## Resumen final en pocas palabras

Las ramas son uno de los pilares del trabajo con Git. Permiten trabajar de forma aislada sin afectar el codigo principal, colaborar en equipo sin conflictos y mantener un historial organizado por funcionalidades. HEAD es el indicador que siempre senala en que punto del historial y en que rama nos encontramos.
