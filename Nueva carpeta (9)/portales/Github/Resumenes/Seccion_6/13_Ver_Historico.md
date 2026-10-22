# Leccion 13: Ver Historico de un Archivo

## Que se aprende en esta leccion?

En esta leccion se aprende a ver el historial de cambios especifico de un archivo individual en Visual Studio, usando las opciones de Git disponibles al hacer clic derecho sobre cualquier archivo del proyecto. Tambien se explora la funcion "Culpar / Anotar" que muestra quien hizo cada cambio y cuando.

---

## Puntos clave explicados

- **Ver el historial de un archivo especifico**
  Mientras que "Repositorio de Git" muestra el historial de todos los commits del repositorio, Visual Studio permite ver el historial de cambios de un solo archivo. Haciendo clic derecho sobre cualquier archivo en el Explorador de Soluciones y eligiendo "Git > Ver historial", se abre una ventana con todos los commits que tocaron ese archivo, junto con sus mensajes y fechas.

- **Comparar una version del archivo con la anterior**
  Desde el historial del archivo se puede hacer clic derecho sobre un commit especifico y elegir "Comparar con anterior". Esto muestra exactamente que cambio en ese archivo entre ese commit y el commit previo. Es ideal para rastrear cuando se introdujo un cambio especifico.

- **Ver detalles de una confirmacion desde el historial del archivo**
  Tambien se puede elegir "Ver detalles de la confirmacion" para ver toda la informacion del commit que toco ese archivo: autor, fecha, ID, mensaje y los cambios de todos los archivos involucrados en ese commit.

- **Funcion "Culpar / Anotar" (Git Blame)**
  Haciendo clic derecho sobre un archivo abierto en el editor y eligiendo "Git > Culpar, anotar", Visual Studio muestra el archivo con anotaciones en cada linea que indican: el ID del commit en que esa linea fue escrita o modificada, el autor que lo hizo y la fecha. Es muy util en equipos para identificar quien introdujo un cambio o un bug en una linea especifica.

- **Utilidad en equipos de desarrollo**
  Estas herramientas son especialmente valiosas en proyectos con multiples colaboradores: permiten rastrear la historia de un archivo, identificar el origen de un error y ver la evolucion del codigo a lo largo del tiempo sin tener que revisar commit por commit.

---

## Ejemplo sencillo

```
Ver historial de un archivo:
Explorador de Soluciones -> clic derecho sobre _Layout.cshtml
-> Git -> Ver historial
-> Se muestra la lista de commits que modificaron ese archivo

Comparar con version anterior:
Historial del archivo -> clic derecho sobre un commit
-> "Comparar con anterior"
-> Vista comparativa: lineas en rojo (lo que habia), verde (lo que quedo)

Ver anotaciones de autor (Git Blame):
Archivo abierto en el editor -> clic derecho
-> Git -> Culpar, anotar
-> Cada linea muestra: ID del commit | autor | fecha
-> Permite identificar quien escribio o modifico cada linea
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Elemento | Equivalente Git | Explicacion |
|---|---|---|
| `Git > Ver historial` (archivo) | `git log -- archivo` | Muestra los commits que modificaron ese archivo especifico |
| `Comparar con anterior` | `git diff ID^ ID -- archivo` | Muestra que cambio en ese archivo entre ese commit y el previo |
| `Ver detalles de la confirmacion` | `git show ID` | Muestra todos los cambios del commit seleccionado |
| `Culpar, anotar` | `git blame` | Muestra linea por linea quien hizo cada cambio y cuando |
| Git Blame | `git blame` | Tecnica de auditoria para identificar el autor de cada linea del archivo |

---

## Resumen final en pocas palabras

Visual Studio permite ver el historial de cambios de cualquier archivo individual con clic derecho > Git > Ver historial. Desde ahi se puede comparar el archivo con versiones anteriores para rastrear cambios. La funcion "Culpar, anotar" (Git Blame) es especialmente poderosa en equipos: muestra linea por linea quien fue el autor de cada cambio y cuando lo hizo, facilitando la deteccion de errores y la auditoria del codigo.
