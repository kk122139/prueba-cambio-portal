# Leccion 12: Sincronizacion Git

## Que se aprende en esta leccion?

En esta leccion se explica el concepto de sincronizacion en Git (conocido en la comunidad como "git sync"), que describe el proceso continuo de `git push` y `git pull` que los desarrolladores deben hacer para mantener el repositorio local y el remoto siempre actualizados entre si.

---

## Puntos clave explicados

- **El problema de la desincronizacion**
  Cuando varios desarrolladores trabajan en el mismo repositorio, cada uno tiene una copia local. Si uno de ellos sube cambios al repositorio remoto, las copias de los demas quedan desactualizadas. Si alguno intenta hacer un `git push` sin haber actualizado primero su copia local, Git le devolvera un error.

- **Por que falla el git push en este caso**
  Git no permite enviar cambios si el repositorio remoto tiene commits que el repositorio local no tiene. Antes de poder hacer push, el desarrollador debe traer primero esos cambios con `git pull`.

- **El proceso correcto para sincronizar**
  Cuando el repositorio remoto tiene cambios nuevos que el local no tiene, el flujo correcto es:
  1. Hacer `git pull` para traer los cambios nuevos del remoto
  2. Una vez actualizado el local, hacer `git push` para enviar los propios cambios

- **Que es git sync**
  No es un comando de Git. Es un termino que la comunidad de desarrolladores usa para referirse al proceso de estar constantemente haciendo `git push` y `git pull` para mantener sincronizados el repositorio local y el remoto. Es un termino informal, no un comando ejecutable.

- **La sincronizacion es continua**
  En un equipo de trabajo, los desarrolladores deben estar constantemente sincronizando: antes de empezar a trabajar hacen pull para traer lo nuevo, y despues de terminar hacen push para enviar sus cambios. Este ciclo se repite todo el tiempo durante el desarrollo del proyecto.

- **El ciclo de sincronizacion aplica para todos**
  Cuando el desarrollador uno sube cambios, el desarrollador dos debe hacer pull. Cuando el desarrollador dos sube cambios, el desarrollador uno debe hacer pull. Asi se mantiene el repositorio remoto como la fuente de verdad compartida.

---

## Ejemplo sencillo

```
Escenario: dos desarrolladores trabajan en el mismo repositorio.

Repositorio remoto: 2 archivos
Desarrollador A (local): 2 archivos
Desarrollador B (local): 2 archivos

Paso 1: Desarrollador B crea 2 archivos nuevos y hace git push.
Repositorio remoto ahora tiene 4 archivos.

Paso 2: Desarrollador A intenta hacer git push con su nuevo archivo.
-> ERROR: el remoto tiene 4 archivos y A solo tiene 2.

Paso 3: Desarrollador A hace git pull para traer los 2 archivos nuevos.
Ahora A tiene 4 archivos en local.

Paso 4: Desarrollador A hace git push exitosamente.
Repositorio remoto ahora tiene 5 archivos.

Paso 5: Desarrollador B hace git pull para traer el nuevo archivo de A.
Asi se mantiene todo sincronizado.
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `git push` | Envia los commits del repositorio local al repositorio remoto |
| `git pull` | Trae y aplica los cambios del repositorio remoto en el repositorio local |
| `git sync` | Termino informal de la comunidad que describe el ciclo continuo de push y pull para mantener sincronizados local y remoto. No es un comando ejecutable |
| `Desincronizacion` | Estado en que el repositorio local no tiene los ultimos cambios que existen en el remoto |
| `Error de push` | Ocurre cuando se intenta hacer push pero el remoto tiene commits que el local no tiene |
| `Repositorio remoto` | Copia del proyecto en GitHub (o similar), compartida por todos los colaboradores |
| `Fuente de verdad` | El repositorio remoto funciona como la version oficial y actualizada del proyecto para todos |

---

## Resumen final en pocas palabras

La sincronizacion en Git es el proceso de mantener alineados el repositorio local y el remoto mediante `git push` y `git pull`. Si el repositorio remoto tiene cambios nuevos, no se puede hacer push hasta haber hecho pull primero. Este ciclo de subir y bajar cambios es continuo durante el trabajo colaborativo y se le conoce informalmente como "git sync", aunque no es un comando oficial de Git.
