# Leccion 09: Resolver Conflictos de Fusion (Merge)

## Que se aprende en esta leccion?

En esta leccion se aprende a hacer merge entre ramas desde Visual Studio y a resolver conflictos de fusion usando el editor de merge integrado del IDE. Se practica el flujo correcto de dos fases: primero de master hacia la rama de trabajo, luego de la rama de trabajo hacia master.

---

## Puntos clave explicados

- **Como hacer merge desde Visual Studio**
  En la ventana "Repositorio de Git", con la rama destino seleccionada (la que va a recibir los cambios), se hace clic derecho sobre la rama origen y se elige "Combinar con rama actual". La rama "actual" siempre es la que esta seleccionada (en negrita) en el panel.

- **El flujo correcto de dos fases**
  Antes de enviar los cambios de una rama feature a master, la buena practica es hacer el proceso en dos pasos: primero mandar de master hacia la rama feature (merge-down), luego mandar de la rama feature hacia master (merge-up). Esto permite detectar conflictos y probar la aplicacion en la rama feature antes de tocar master.

- **Antes del merge: hacer pull en master**
  Siempre antes de empezar el proceso de merge es recomendable estar en master y ejecutar un pull para asegurarse de que el repositorio local esta actualizado con los ultimos cambios del remoto.

- **Como se genera un conflicto**
  Se crea un conflicto editando la misma linea de codigo en dos ramas distintas. En el ejemplo: la master y la rama feature/suscripcion tienen textos diferentes en el titulo del layout. Al intentar fusionarlas, Visual Studio detecta el conflicto.

- **Opcion "Confirmar automaticamente despues de combinar"**
  Al ejecutar el merge, Visual Studio muestra una opcion para confirmar (hacer commit) automaticamente si no hay conflictos. Se recomienda desactivarla para poder revisar el resultado antes de confirmar.

- **El editor de merge de Visual Studio**
  Cuando hay un conflicto, Visual Studio ofrece abrir el "Editor de merge". Es una herramienta visual que muestra tres paneles: el estado de la rama entrante (izquierda), el estado de la rama actual (derecha) y el resultado final (abajo). Se puede elegir que version conservar marcando las casillas, o editar el resultado manualmente. Tambien es posible conservar ambas versiones.

- **Completar el merge**
  Despues de resolver el conflicto en el editor se hace clic en "Aceptar merge". Visual Studio regresa a "Cambios de Git" con los archivos en staging listos para commit. Se escribe el mensaje del merge y se confirma. Luego se hace push para sincronizar con GitHub.

- **Fase 2: merge de feature hacia master**
  Una vez completado el merge-down (master → feature), se cambia la rama seleccionada a master, se hace clic derecho sobre feature/suscripcion y se elige "Combinar con rama actual" para enviar los cambios de la feature a master. Se prueba la aplicacion, se confirma y se hace push.

---

## Ejemplo sencillo

```
Escenario: feature/suscripcion y master tienen textos distintos en la misma linea del layout

Fase 1 - Merge DOWN (master → feature/suscripcion):
1. Seleccionar feature/suscripcion como rama activa
2. Clic derecho sobre master -> "Combinar con rama actual"
3. Desactivar "Confirmar automaticamente..."
4. Clic en "Combinar" -> aparece conflicto en layout
5. Clic en "Abrir editor de merge"
6. Elegir que version del titulo conservar
7. Clic en "Aceptar merge"
8. "Cambios de Git" -> escribir mensaje -> Confirmar
9. Enviar cambios (push)

Fase 2 - Merge UP (feature/suscripcion → master):
1. Seleccionar master como rama activa
2. Clic derecho sobre feature/suscripcion -> "Combinar con rama actual"
3. Desactivar "Confirmar automaticamente..."
4. Combinar -> probar aplicacion
5. Escribir mensaje -> Confirmar -> Enviar (push)
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Elemento | Explicacion |
|---|---|
| `Combinar con rama actual` | Opcion de clic derecho para hacer merge desde una rama hacia la rama activa |
| Rama activa / actual | La que esta seleccionada (en negrita) en el panel; es la que recibe los cambios del merge |
| Merge-down | Primera fase: traer los cambios de master hacia la rama feature para detectar conflictos |
| Merge-up | Segunda fase: enviar los cambios de la feature hacia master una vez todo esta verificado |
| Editor de merge | Herramienta visual con tres paneles para resolver conflictos eligiendo que version conservar |
| `Aceptar merge` | Boton que confirma la resolucion del conflicto y deja los archivos listos para commit |

---

## Resumen final en pocas palabras

El merge en Visual Studio se hace con clic derecho > "Combinar con rama actual". El flujo correcto es siempre de dos fases: primero traer master hacia la feature (merge-down) para detectar conflictos en un entorno seguro, luego enviar la feature hacia master (merge-up) una vez todo funciona. Los conflictos se resuelven visualmente con el editor de merge integrado, que permite elegir que version conservar linea por linea.
