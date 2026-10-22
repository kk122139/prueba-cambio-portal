# Leccion 08: Practica Conflictos al Fusionar Ramas

## Que se aprende en esta leccion?

En esta leccion se practica de forma real el escenario de conflicto al fusionar ramas. Se crea una rama secundaria, se modifica el mismo archivo que tambien fue modificado en la rama principal, y se experimenta en vivo el conflicto que aparece al intentar el merge. Luego se resuelve el conflicto y se completa el proceso de fusion en sus dos fases.

---

## Puntos clave explicados

- **Preparar el escenario de conflicto**
  Se parte de la rama principal con un archivo `index.html` que tiene contenido en una linea especifica. Luego se crea una nueva rama (`rama-suscripcion`) usando `git switch -c` y se modifica esa misma linea del archivo en la nueva rama. Esto crea las condiciones para que haya conflicto al hacer merge.

- **Por que ocurre el conflicto en este caso**
  Tanto la rama principal como la rama de suscripcion modificaron el mismo archivo en la misma linea. Al intentar fusionar, Git detecta que no puede aplicar los cambios automaticamente y reporta un conflicto.

- **El merge tiene dos fases en la practica**
  La fase 1 (merge de bajada) consiste en traer los cambios de la rama principal a la rama de trabajo (`git merge rama-principal` estando en `rama-suscripcion`). Aqui puede aparecer el conflicto si ambas ramas tocaron el mismo archivo.

  La fase 2 (merge de subida) consiste en, una vez resuelto el conflicto y actualizada la rama de trabajo, fusionar los cambios propios desde la rama de trabajo hacia la rama principal (`git merge rama-suscripcion` estando en `rama-principal`).

- **Como se resuelve el conflicto**
  Git muestra el conflicto visualmente en el editor. El desarrollador ve las dos versiones del codigo, decide que partes conservar, edita el archivo para dejarlo como debe quedar, guarda y hace un commit. Visual Studio Code facilita este proceso mostrando opciones graficas para aceptar los cambios.

- **Despues del merge de bajada, el merge de subida no genera conflictos**
  Al haber bajado primero los cambios de la rama principal y resuelto el conflicto, cuando luego se hace el merge de subida (de la rama de trabajo hacia la principal) ya no hay conflictos porque los cambios estan sincronizados.

- **Resultado final**
  Despues del proceso completo, la rama principal queda con todos los cambios integrados correctamente: los que existian antes y los que se agregaron en la rama secundaria. El historial refleja todo el proceso de fusion.

---

## Ejemplo sencillo

```
Situacion inicial:
- Rama principal: index.html con H2 en linea 2
- Nueva rama "rama-suscripcion": se agrega un hipervínculo en esa misma linea

Fase 1 - Merge de bajada (traer los cambios de la principal a mi rama):
  git switch rama-suscripcion
  git merge rama-principal
  -> CONFLICTO en index.html

  Abrir index.html en VS Code
  -> Git muestra las dos versiones en conflicto
  -> Elegir que codigo conservar (o combinar ambas versiones)
  -> Guardar el archivo
  git add .
  git commit -m "Resuelto conflicto de merge"

Fase 2 - Merge de subida (enviar mis cambios a la rama principal):
  git switch rama-principal
  git merge rama-suscripcion
  -> Fast forward: sin conflictos, todo esta sincronizado
  -> El hipervínculo ahora aparece en la rama principal
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `git switch -c nombre` | Crea una nueva rama y la selecciona de inmediato |
| `git merge rama-principal` | Trae los cambios de la rama principal a la rama activa (merge de bajada) |
| `git merge rama-suscripcion` | Envia los cambios de la rama de trabajo a la rama activa (merge de subida) |
| `Conflicto de fusion` | Situacion donde Git no puede fusionar automaticamente porque dos ramas modificaron las mismas lineas |
| `Resolucion manual` | El desarrollador edita el archivo conflictivo, elige que codigo queda, y hace un nuevo commit |
| `Merge de bajada` | Primera fase: traer los cambios actualizados de la rama principal a la rama de trabajo |
| `Merge de subida` | Segunda fase: enviar los cambios propios desde la rama de trabajo hacia la rama principal |
| `Fast forward` | Mensaje que aparece cuando el merge de subida se completa sin conflictos |

---

## Resumen final en pocas palabras

Resolver un conflicto de fusion requiere dos pasos: primero bajar los cambios de la rama principal hacia la rama de trabajo (y resolver los conflictos que aparezcan), y luego subir los propios cambios hacia la rama principal. Una vez resuelto el conflicto en la bajada, la subida ocurre sin problemas. Visual Studio Code facilita la resolucion mostrando las dos versiones del codigo en conflicto de forma grafica.
