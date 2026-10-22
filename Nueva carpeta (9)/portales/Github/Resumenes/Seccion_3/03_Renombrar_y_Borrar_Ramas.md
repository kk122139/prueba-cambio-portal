# Leccion 03: Renombrar y Borrar Ramas

## Que se aprende en esta leccion?

En esta leccion se aprende a renombrar una rama existente y a eliminarla cuando ya no es necesaria. Tambien se explica una restriccion importante: Git no permite borrar una rama que tenga cambios sin fusionar con la rama principal.

---

## Puntos clave explicados

- **Renombrar una rama con git branch -m**
  Para cambiar el nombre de una rama, primero hay que estar dentro de esa rama (cambiarse a ella con `git checkout`). Luego se ejecuta `git branch -m nuevo_nombre`. La rama pasara a llamarse con el nuevo nombre sin perder su historial.

- **Verificar el cambio de nombre**
  Despues de renombrar, se puede ejecutar `git branch` para confirmar que el nombre cambio correctamente.

- **Borrar una rama con git branch -d**
  El comando `git branch -d nombre_rama` borra la rama indicada. No es necesario estar dentro de la rama que se quiere borrar, se puede hacer desde cualquier otra.

- **No se puede borrar una rama con cambios sin fusionar**
  Si una rama tiene cambios que no han sido fusionados con la rama principal (merge pendiente), Git devolvera un error al intentar borrarla con `-d`. Git protege al desarrollador para que no pierda trabajo importante por accidente.

- **Siempre crear ramas desde la rama principal**
  Cuando se necesita crear una nueva rama para trabajar en una funcionalidad nueva, la buena practica es primero ir a la rama principal y desde ahi crear la nueva rama. Esto asegura que la nueva rama parta con todo el codigo actualizado de la rama principal.

---

## Ejemplo sencillo

Renombrar una rama:
```
1. Ir a la rama que se quiere renombrar:
   git checkout pagina-servicios-contacto

2. Renombrarla:
   git branch -m servicios-contacto

3. Verificar el cambio:
   git branch
   (* servicios-contacto)
     rama-principal
```

Borrar una rama:
```
1. Ir a la rama principal (no se puede borrar una rama desde la misma):
   git checkout rama-principal

2. Crear una rama de prueba:
   git branch rama-test-borrar

3. Borrar la rama (sin cambios pendientes):
   git branch -d rama-test-borrar

4. Verificar que ya no existe:
   git branch
```

Intento de borrar rama con cambios sin fusionar:
```
git branch -d servicios-contacto
-> ERROR: "is not fully merged"
-> Git no permite borrarla porque tiene cambios sin hacer merge
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `git branch -m nuevo_nombre` | Renombra la rama actual al nombre indicado (se debe estar en esa rama) |
| `git branch -d nombre_rama` | Borra la rama indicada (solo si no tiene cambios pendientes de merge) |
| `is not fully merged` | Mensaje de error de Git cuando se intenta borrar una rama con cambios sin fusionar |
| `git branch` | Lista las ramas y muestra cual esta activa con asterisco |
| `git checkout nombre_rama` | Cambia a la rama indicada |

---

## Resumen final en pocas palabras

Para renombrar una rama se usa `git branch -m nuevo_nombre` estando dentro de ella. Para borrarla se usa `git branch -d nombre_rama` desde cualquier otra rama. Git protege al desarrollador impidiendo borrar ramas que tengan cambios importantes sin haber hecho merge, evitando la perdida accidental de trabajo.
