# Leccion 08: Crear y Trabajar con Ramas

## Que se aprende en esta leccion?

En esta leccion se aprende a crear ramas desde Visual Studio y desde GitHub, a trabajar en ellas de forma independiente y a hacer commit y push desde cada rama. Se crean dos ramas de ejemplo (feature/contacto y feature/suscripcion) con cambios reales en una aplicacion .NET MVC.

---

## Puntos clave explicados

- **Crear una rama local desde Visual Studio**
  En la ventana "Repositorio de Git" se hace clic en la flecha junto al nombre de la rama activa y se selecciona "Crear nueva rama". Se escribe el nombre (por ejemplo `feature/suscripcion`), se elige en que rama se basa (normalmente master) y se activa la opcion "Desproteger" para que la nueva rama quede seleccionada automaticamente al crearse.

- **Crear una rama desde GitHub**
  En la pagina del repositorio en GitHub se hace clic en el selector de ramas, se escribe el nombre de la nueva rama (por ejemplo `feature/contacto`) y se confirma basandola en master. Esta rama existe en el remoto pero aun no en el repositorio local.

- **Traer una rama remota al local con fetch**
  Para que una rama creada en GitHub aparezca en Visual Studio, se debe ejecutar "Recuperar cambios" (fetch). La rama aparecerae en la seccion "Remotas" del panel de ramas. Para empezar a trabajar en ella localmente se hace clic sobre ella en el panel de remotas, lo que la descarga y la selecciona como rama activa.

- **Trabajar en la rama correcta**
  Siempre verificar que la rama activa mostrada en la barra inferior sea la correcta antes de hacer cambios. Cada cambio que se haga en el editor se asociara a la rama que este seleccionada en ese momento.

- **Nueva funcionalidad: convencion de nomenclatura feature/**
  El prefijo `feature/` es una convencion ampliamente usada en Git, GitHub y DevOps para nombrar ramas que representan una nueva funcionalidad. Por ejemplo: `feature/suscripcion`, `feature/contacto`, `feature/productos`.

- **Commit y push desde una rama**
  El proceso es identico al que se hace desde master: hacer cambios, ir a "Cambios de Git", escribir el mensaje y confirmar. El push envia los cambios a la rama correspondiente en GitHub, no a master. El historico de cada rama es independiente.

- **Verificar el historial por rama**
  En la ventana "Repositorio de Git" se puede hacer clic en cada rama para ver su propio historial de commits. La rama master solo muestra sus commits; la rama feature/contacto muestra los commits de master mas el suyo propio.

---

## Ejemplo sencillo

```
Crear rama local:
En "Repositorio de Git" -> flecha junto a master -> "Crear nueva rama"
Nombre: feature/suscripcion -> Basada en: master -> Desproteger: si -> Crear

Crear rama en GitHub:
GitHub -> selector de ramas -> escribir "feature/contacto" -> Crear nueva rama

Traer rama de GitHub al local:
"Recuperar cambios" (fetch) -> aparece en "Remotas"
Clic en origin/feature-contacto -> queda en local y seleccionada

Trabajo en la rama:
Verificar barra inferior: "feature/contacto"
Hacer cambios en el codigo
"Cambios de Git" -> mensaje -> "Confirmar todo"
"Enviar cambios" (push) -> sube a origin/feature-contacto, NO a master
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Elemento | Explicacion |
|---|---|
| `feature/nombre` | Convencion de nomenclatura para ramas de nueva funcionalidad |
| `Crear nueva rama` | Opcion en el panel de ramas de "Repositorio de Git" para crear una rama local |
| `Desproteger` | Opcion que selecciona la nueva rama automaticamente al crearla |
| Seccion Remotas | Muestra las ramas que existen en GitHub pero aun no en el repositorio local |
| `Recuperar cambios` (fetch) | Descarga las ramas remotas para que aparezcan en Visual Studio |
| Historial por rama | Cada rama tiene su propio historial de commits visible en "Repositorio de Git" |

---

## Resumen final en pocas palabras

Desde Visual Studio se pueden crear ramas locales directamente en el panel de "Repositorio de Git". Las ramas creadas en GitHub se traen con fetch y se activan desde la seccion de remotas. Cada rama tiene su propio historial independiente y los commits y pushes siempre van a la rama activa, no a master. La convencion `feature/nombre` es la estandar en entornos profesionales.
