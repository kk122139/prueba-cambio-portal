## Leccion 2: Sistema de Control de Versiones Centralizado vs Distribuido

### Que se aprende en esta leccion?

En esta leccion se explica la diferencia entre dos tipos de sistemas de control de versiones: el centralizado y el distribuido. Se entiende por que Git, que es distribuido, es el sistema mas recomendado y el que se usara durante todo el curso.

---

### Puntos clave explicados

- **Sistema centralizado**
  Existe un unico servidor que guarda todo el codigo. Todos los usuarios deben conectarse a ese servidor para trabajar. Si el servidor falla, nadie puede trabajar.

- **Sistema distribuido**
  Cada desarrollador tiene en su propia computadora una copia completa del proyecto, incluyendo todo el historial de cambios. No se depende de un solo servidor para trabajar.

- **Ventajas del sistema centralizado**
  Es mas sencillo de configurar y es util para equipos pequenos. Permite mayor control sobre quien accede a que parte del codigo.

- **Desventajas del sistema centralizado**
  Si el servidor central falla, todos los usuarios quedan bloqueados. Las operaciones pueden ser mas lentas por depender de la conexion a la red. Es menos flexible para equipos que trabajan desde distintos lugares.

- **Ventajas del sistema distribuido**
  Cada copia del repositorio actua como un respaldo completo. Muchas operaciones se realizan de forma local, lo que las hace mas rapidas. Se puede trabajar sin conexion a internet y subir los cambios despues.

- **Desventajas del sistema distribuido**
  Puede ser mas complejo de entender al principio. Las copias completas del repositorio ocupan mas espacio en disco. Si no se coordina bien el equipo, pueden aparecer conflictos de fusion.

- **Conflictos de fusion (merge conflicts)**
  Ocurren cuando dos personas editan las mismas lineas de un archivo al mismo tiempo y Git no sabe cual version conservar. Esto se puede resolver y el curso ensenara como hacerlo.

---

### Ejemplo sencillo

En un sistema centralizado, es como si todos los empleados de una empresa trabajaran sobre un unico documento guardado en un solo computador de la oficina. Si ese computador se apaga, nadie puede trabajar.

En un sistema distribuido, es como si cada empleado tuviera su propia copia completa del documento en su computadora personal. Pueden trabajar desde cualquier lugar y despues sincronizar sus cambios.

---

### Funciones, palabras clave o elementos importantes

| Termino | Explicacion |
|---|---|
| **Sistema centralizado** | Un solo servidor guarda todo el codigo y todos dependen de el |
| **Sistema distribuido** | Cada desarrollador tiene una copia completa del repositorio en su maquina |
| **Perforce / Helix Core** | Ejemplos de sistemas de control de versiones centralizados |
| **Git** | Sistema de control de versiones distribuido, el mas popular del mundo |
| **Mercurial** | Otro ejemplo de sistema de control de versiones distribuido |
| **Operaciones locales** | Acciones que Git realiza directamente en tu computadora, sin necesitar internet |
| **Conflicto de merge** | Problema que ocurre cuando dos personas modifican las mismas lineas de codigo |
| **Pull request** | Solicitud de revision de cambios antes de fusionarlos con la rama principal |
| **Continuous Integration (CI)** | Metodologia de desarrollo que GitHub soporta para automatizar pruebas y entregas |

---

### Resumen final en pocas palabras

Git es un sistema de control de versiones distribuido, no centralizado. Esto significa que cada desarrollador tiene su propia copia completa del proyecto y puede trabajar sin depender de un servidor. GitHub complementa a Git al ofrecer un espacio en linea para alojar, compartir y gestionar los repositorios de forma colaborativa.

