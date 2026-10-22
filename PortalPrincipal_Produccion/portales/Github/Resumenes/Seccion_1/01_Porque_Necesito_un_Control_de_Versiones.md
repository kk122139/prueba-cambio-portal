## Leccion 1: Por que necesito un Control de Versiones

### Que se aprende en esta leccion?

En esta leccion se explica de forma conceptual que es el control de versiones, por que es necesario en el desarrollo de software y como Git y GitHub ayudan a resolver los problemas que aparecen cuando no se usa ninguna herramienta de este tipo.

---

### Puntos clave explicados

- **Que es el control de versiones**
  Un sistema que permite registrar y gestionar todos los cambios que se hacen en el codigo a lo largo del tiempo. Es como tomar una foto del proyecto cada vez que haces algo importante.

- **Problema: confusion de versiones**
  Sin control de versiones, los archivos terminan llamandose "Proyecto_final", "Proyecto_final_v2", "Proyecto_final_ESTE_SI", generando carpetas interminables y confusion sobre que version es la correcta.

- **Problema: perdida de trabajo**
  Sin esta herramienta, es facil sobreescribir archivos importantes o borrar funcionalidades que se desarrollaron semanas atras sin posibilidad de recuperarlas.

- **Problema: dificultad para trabajar en equipo**
  Cuando varias personas trabajan sobre el mismo archivo sin control de versiones, una puede borrar el trabajo de la otra sin darse cuenta.

- **Beneficio: historial completo**
  Con control de versiones se guarda un registro de todo lo que se hizo en el proyecto. Se puede retroceder en el tiempo y ver que cambios se hicieron y cuando.

- **Beneficio: colaboracion eficiente**
  Varias personas pueden trabajar en el mismo proyecto sin pisarse el trabajo unas a otras.

- **Beneficio: ramas (branches)**
  Se puede crear una copia separada del proyecto para trabajar en una nueva funcionalidad sin afectar el codigo principal. La rama principal siempre se mantiene estable y sin errores.

- **Beneficio: seguridad**
  El codigo queda respaldado, reduciendo el riesgo de perder todo el trabajo.

---

### Ejemplo sencillo

**Sin control de versiones:**
Dos desarrolladores trabajan en el mismo archivo HTML de un sitio web. Uno guarda sus cambios y sobreescribe el trabajo del otro. El resultado: retrasos, trabajo perdido y frustracion.

**Con Git y GitHub:**
Cada desarrollador trabaja en su propia rama separada. Cuando termina, propone sus cambios mediante un "pull request" que debe ser revisado antes de integrarse al proyecto principal. Resultado: trabajo organizado, sin sobreescritura y mejor colaboracion.

---

### Funciones, palabras clave o elementos importantes

| Termino | Explicacion |
|---|---|
| **Control de versiones** | Sistema que registra todos los cambios del codigo a lo largo del tiempo |
| **Git** | Herramienta local e instalada en tu computadora para gestionar versiones de forma descentralizada |
| **GitHub** | Servicio en linea donde se guardan y comparten repositorios de Git |
| **Rama (branch)** | Copia separada del proyecto donde se puede trabajar sin afectar el codigo principal |
| **Pull request** | Solicitud para integrar los cambios de una rama a la rama principal, con revision previa |
| **Merge** | Accion de fusionar los cambios de una rama con otra |
| **Repositorio** | Carpeta o espacio donde se guarda el proyecto con todo su historial de cambios |

---

### Resumen final en pocas palabras

El control de versiones es una herramienta esencial para cualquier desarrollador. Evita la perdida de trabajo, facilita el trabajo en equipo y mantiene un historial completo de todo lo que se hace en un proyecto. Git funciona de forma local y GitHub funciona en linea, y juntos forman una combinacion muy poderosa.

