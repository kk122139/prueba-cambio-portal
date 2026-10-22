# Leccion 14: Proyecto Forking

## Que se aprende en esta leccion?

En esta leccion se aprende que es el "forking" en GitHub, para que sirve y como hacerlo. El fork permite a cualquier usuario crear una copia independiente de un repositorio publico en su propia cuenta para experimentar, modificar o contribuir al proyecto original sin afectarlo directamente.

---

## Puntos clave explicados

- **Que es un fork**
  Un fork es una copia completa de un repositorio de GitHub que queda en la cuenta del usuario que lo solicita. Esa copia es completamente independiente del repositorio original: los cambios que se hagan en el fork no afectan el repositorio fuente.

- **Para que se usa el fork**
  Se usa principalmente para contribuir a proyectos de codigo abierto. El flujo tipico es: hacer fork del proyecto, clonarlo al computador local, hacer los cambios deseados y luego enviar un pull request al repositorio original para que el autor evalúe si acepta los cambios.

- **Diferencia entre fork y clone**
  `git clone` descarga una copia del repositorio al computador local pero sigue vinculado al repositorio original. El fork crea una copia en la cuenta de GitHub del usuario, completamente independiente, antes de clonarla localmente.

- **Como hacer un fork**
  Desde GitHub, se va al repositorio que se quiere forkear y se hace clic en el boton "Fork" que aparece en la parte superior derecha. GitHub pide un nombre para la copia y en que cuenta o organizacion se creara. Al confirmar, el repositorio aparece en la cuenta del usuario como un repositorio nuevo con indicacion de que es un fork.

- **Opciones al hacer el fork**
  Se puede elegir si se quiere copiar solo la rama principal (main/master) o todas las ramas del repositorio original.

- **Clonar el fork al computador local**
  Una vez creado el fork en GitHub, se puede clonar al computador local con `git clone URL_del_fork` y empezar a trabajar normalmente con todos los comandos de Git.

- **Caso de uso real**
  Si alguien quiere contribuir a un proyecto de codigo abierto como React, Laravel o cualquier otro, primero hace fork del repositorio oficial, trabaja en su copia, hace los cambios y luego envia un pull request al proyecto original para que los mantenedores revisen su contribucion.

---

## Ejemplo sencillo

```
Situacion: la cuenta B quiere trabajar sobre un repositorio de la cuenta A
sin afectar el repositorio original.

Paso 1: Ir al repositorio de la cuenta A en GitHub
Paso 2: Clic en "Fork" (esquina superior derecha)
Paso 3: Seleccionar la cuenta B como destino del fork
Paso 4: Dar nombre al repositorio fork y clic en "Create fork"

Resultado: aparece en la cuenta B una copia del repositorio
con el indicador "forked from cuenta-A/nombre-repo"

Paso 5: Clonar el fork al computador local
git clone URL_del_fork_en_cuenta_B

Paso 6: Trabajar normalmente, hacer commits y push al fork
Paso 7: Si se quiere contribuir al original, crear un pull request
        desde el fork hacia el repositorio original
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Concepto | Explicacion |
|---|---|
| `Fork` | Copia independiente de un repositorio que queda en la cuenta de GitHub del usuario |
| `Boton Fork` | Opcion en la interfaz de GitHub para iniciar el proceso de fork |
| `Repositorio original` | El repositorio fuente del que se hizo el fork, no se ve afectado por cambios en el fork |
| `Pull request al original` | Forma de proponer que los cambios del fork se integren en el repositorio original |
| `git clone` | Paso siguiente al fork para descargar la copia al computador local |
| `Codigo abierto` | Tipo de proyecto donde el fork es el mecanismo estandar de contribucion |

---

## Resumen final en pocas palabras

El fork es la herramienta de GitHub que permite copiar un repositorio completo a la propia cuenta para trabajar de forma independiente. Es el mecanismo estandar para contribuir a proyectos de codigo abierto: se hace fork, se clonan los cambios en local, se trabaja y se envia un pull request al repositorio original. Los cambios en el fork nunca afectan el repositorio fuente.
