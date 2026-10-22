# Leccion 02: Crear una Rama

## Que se aprende en esta leccion?

En esta leccion se aprende de forma practica como crear una nueva rama en Git, como moverse entre ramas usando `git checkout`, y como verificar en que rama se esta trabajando en cada momento. Tambien se demuestra visualmente que los archivos de una rama no son visibles desde otra hasta que se hace un merge.

---

## Puntos clave explicados

- **Verificar las ramas existentes con git branch**
  El comando `git branch` (sin argumentos) muestra la lista de ramas que existen en el repositorio. La rama activa aparece marcada con un asterisco y en color verde.

- **Crear una rama nueva con git branch**
  Para crear una nueva rama se usa el mismo comando `git branch` pero seguido del nombre que se le quiere dar. El nombre puede ser cualquiera, aunque es buena practica usar un nombre descriptivo que indique que se va a hacer en esa rama.

- **La nueva rama se crea desde la rama activa**
  Al crear una rama, Git toma como punto de partida la rama en la que se esta en ese momento. Por eso es importante asegurarse de estar en la rama principal antes de crear una rama nueva para una funcionalidad.

- **Moverse entre ramas con git checkout**
  El comando `git checkout nombre_rama` permite cambiarse a la rama indicada. Si el nombre se escribe mal, Git mostrara un error.

- **Los archivos son diferentes segun la rama**
  Cuando se crea un archivo en una rama y luego se vuelve a la rama principal, ese archivo desaparece del explorador de archivos porque no existe en la rama principal. Al volver a la rama donde fue creado, el archivo reaparece. Esto demuestra que Git hace seguimiento de los cambios por rama.

- **Crear archivos y hacer commit en la nueva rama**
  Una vez en la nueva rama, se crean los archivos correspondientes, se agregan al staging con `git add` y se guardan con `git commit`. Esos cambios solo existiran en esa rama hasta que se haga un merge.

---

## Ejemplo sencillo

```
1. Verificar ramas existentes:
   git branch
   (* rama-principal)

2. Crear una nueva rama para la funcionalidad:
   git branch pagina-servicios-contacto

3. Verificar que se creo:
   git branch
   (* rama-principal)
     pagina-servicios-contacto

4. Moverse a la nueva rama:
   git checkout pagina-servicios-contacto

5. Crear archivos servicios.html y contacto.html en esa rama
6. git add .
7. git commit -m "Creacion pagina servicios y contacto"

8. Volver a la rama principal:
   git checkout rama-principal
   (servicios.html y contacto.html desaparecen del explorador)

9. Volver a la otra rama:
   git checkout pagina-servicios-contacto
   (los archivos vuelven a aparecer)
```

---

## Funciones, palabras clave o elementos importantes

| Termino / Comando | Explicacion |
|---|---|
| `git branch` | Sin argumentos: lista las ramas existentes y muestra cual esta activa |
| `git branch nombre` | Crea una nueva rama con el nombre indicado |
| `git checkout nombre_rama` | Cambia a la rama indicada |
| `asterisco (*)` | Indicador de la rama actualmente activa en la lista de `git branch` |
| `Tracking / seguimiento` | Capacidad de Git para rastrear los cambios de cada rama por separado |

---

## Resumen final en pocas palabras

Crear una rama se hace con `git branch nombre` y moverse a ella con `git checkout nombre`. Los archivos creados en una rama no son visibles desde otras ramas hasta que se haga una fusion. Esto es lo que permite trabajar de forma aislada y segura sin afectar la rama principal.
