# Leccion 11: Flujo de Trabajo Git

## Que se aprende en esta leccion?

En esta leccion se presenta el flujo de trabajo completo con Git y GitHub, consolidando todo lo aprendido en la seccion. Se explica el ciclo para enviar cambios al remoto y el ciclo para recibir cambios desde el remoto, de forma grafica y conceptual.

---

## Puntos clave explicados

- **El flujo de trabajo para enviar cambios**
  El ciclo para subir cambios al repositorio remoto tiene cuatro pasos:
  1. Trabajar en el directorio local (crear, editar o borrar archivos)
  2. `git add` para pasar los cambios al area de staging
  3. `git commit -m "mensaje"` para guardar los cambios en el repositorio local
  4. `git push` para enviar los cambios al repositorio remoto (GitHub)

- **Hacer commits por funcionalidad**
  En lugar de acumular muchos cambios y hacer un solo commit grande, la buena practica es hacer commits frecuentes y especificos: cada vez que se termina una funcionalidad, se agrega al staging y se hace commit de inmediato. Esto mantiene un historial limpio y organizado.

- **El flujo de trabajo para recibir cambios**
  Cuando otros colaboradores han subido cambios al repositorio remoto y se necesita actualizar el repositorio local, existen dos opciones:
  - `git fetch`: descarga los cambios al repositorio local pero no los aplica en el directorio de trabajo ni en la rama local. Permite revisar antes de fusionar.
  - `git pull`: descarga los cambios y los aplica directamente en el repositorio local, la rama local y el directorio de trabajo. Todo queda actualizado de inmediato.

- **Diferencia practica entre fetch y pull para el flujo**
  Si se tiene un archivo abierto en el editor y se usa `git fetch`, ese archivo no se actualizara aunque se hayan descargado los cambios. Si se usa `git pull`, el archivo se actualiza automaticamente con el contenido nuevo.

- **El flujo incluira ramas mas adelante**
  El instructor menciona que el tema de ramas se vera en una seccion dedicada y que ampliara este flujo de trabajo. Por ahora, los comandos vistos son la base esencial para trabajar con Git y GitHub.

---

## Ejemplo sencillo

Flujo completo para enviar cambios:
```
(se crea o edita un archivo)
git add nombre_archivo
git commit -m "descripcion del cambio"
git push origin rama-principal
```

Flujo para recibir cambios (opcion rapida):
```
git pull origin rama-principal
(el archivo se actualiza automaticamente en local)
```

Flujo para recibir cambios (con revision previa):
```
git fetch origin
(se revisan los cambios descargados)
git merge
(se aplican los cambios a la rama local)
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `git add` | Pasa los archivos modificados al area de staging |
| `git commit -m "mensaje"` | Guarda los cambios del staging en el repositorio local con un mensaje descriptivo |
| `git push origin rama` | Envia los commits del repositorio local al repositorio remoto |
| `git pull origin rama` | Trae y aplica automaticamente los cambios del remoto en el repositorio local |
| `git fetch` | Descarga los cambios del remoto sin aplicarlos en la rama local todavia |
| `Flujo de envio` | Ciclo: directorio de trabajo -> staging -> repositorio local -> repositorio remoto |
| `Flujo de recepcion` | Ciclo: repositorio remoto -> repositorio local -> directorio de trabajo |
| `Commit por funcionalidad` | Practica recomendada de hacer commits frecuentes y especificos en lugar de uno general con muchos cambios |

---

## Resumen final en pocas palabras

El flujo de trabajo con Git tiene dos sentidos: enviar (add, commit, push) y recibir (fetch o pull). Para enviar cambios al remoto se sigue el ciclo add, commit, push. Para recibir cambios del remoto se usa pull (automatico) o fetch seguido de merge (con revision previa). Este es el flujo basico que se usara constantemente durante todo el desarrollo con Git y GitHub.
