# Evaluacion: Curso de Git y GitHub
### 15 Preguntas | 3 Niveles de Dificultad

---

> **Instrucciones:** Lee cada pregunta con atencion y selecciona la alternativa correcta (A, B, C o D).
> La evaluacion esta organizada en tres bloques de dificultad creciente.

---

## NIVEL 1 — Basico
### Conceptos fundamentales y comandos esenciales
*(Preguntas 1 a 5)*

---

### Pregunta 1

**¿Cual es la diferencia principal entre Git y GitHub?**

- A) Git es para repositorios publicos y GitHub para repositorios privados.
- B) Git es una herramienta local que se instala en el computador, mientras que GitHub es un servicio en linea para alojar repositorios.
- C) Git y GitHub son exactamente lo mismo, solo tienen nombres distintos.
- D) GitHub es una version mas moderna y actualizada de Git que lo reemplaza completamente.

**Respuesta correcta: B**

**Justificacion:**

Segun lo explicado en la leccion, Git es la herramienta de control de versiones que se instala localmente en el computador del desarrollador y permite gestionar el historial de cambios de forma local. GitHub es un servicio web (online) que permite alojar repositorios de Git en la nube para colaborar con otros.

- **A es incorrecta** porque la distincion publica/privada no tiene nada que ver con la diferencia entre Git y GitHub. Ambos tipos de repositorios existen en GitHub.
- **C es incorrecta** porque son herramientas completamente distintas: una es local y la otra es remota en internet.
- **D es incorrecta** porque GitHub no reemplaza a Git. Son complementarios: Git sigue siendo necesario en el computador local para que GitHub funcione.

**Referencia:** Seccion 1, Leccion 1 — "Por que necesito un Control de Versiones" / Leccion 2 — "Sistema de Control de Versiones Centralizado vs Distribuido".

---

### Pregunta 2

**¿Que comando se utiliza para inicializar un repositorio Git nuevo en una carpeta local vacia?**

- A) `git start`
- B) `git clone`
- C) `git init`
- D) `git create`

**Respuesta correcta: C**

**Justificacion:**

`git init` es el comando que crea la carpeta oculta `.git` dentro del directorio actual, convirtiendo esa carpeta en un repositorio de Git. A partir de ese momento, Git comienza a rastrear los cambios de los archivos que se encuentren en ella.

- **A es incorrecta** porque `git start` no es un comando de Git. No existe.
- **B es incorrecta** porque `git clone` se usa cuando el repositorio ya existe en un servidor remoto (por ejemplo GitHub) y se quiere descargar una copia local. No crea un repositorio nuevo desde cero.
- **D es incorrecta** porque `git create` tampoco existe como comando de Git.

**Referencia:** Seccion 2, Leccion 01 — "Comandos Basicos y Ciclo de Vida" / Seccion de VS Code, Leccion 01 — "Introduccion".

---

### Pregunta 3

**¿Cual es el orden correcto del flujo de trabajo basico en Git para guardar cambios y enviarlos a GitHub?**

- A) `git commit` → `git add` → `git push`
- B) `git push` → `git add` → `git commit`
- C) `git add` → `git commit` → `git push`
- D) `git init` → `git commit` → `git push`

**Respuesta correcta: C**

**Justificacion:**

El flujo de trabajo correcto tiene tres pasos en orden especifico: primero se agregan los archivos al area de staging con `git add`, luego se guardan en el repositorio local con `git commit`, y finalmente se envian al repositorio remoto en GitHub con `git push`.

- **A es incorrecta** porque un commit no puede incluir archivos que no se hayan agregado al staging primero. El orden es `add` antes de `commit`.
- **B es incorrecta** porque el push debe ser el ultimo paso, una vez que ya existe un commit en el repositorio local. No se puede hacer push antes de commitear.
- **D es incorrecta** porque `git init` es un comando de configuracion inicial que solo se ejecuta una vez al crear el repositorio. No forma parte del flujo diario de envio de cambios.

**Referencia:** Seccion 2, Leccion 11 — "Flujo de Trabajo Git".

---

### Pregunta 4

**En Visual Studio Code, ¿que letra aparece junto a un archivo que acaba de ser creado y que Git todavia no esta rastreando?**

- A) `M` (Modified)
- B) `A` (Added)
- C) `C` (Created)
- D) `U` (Untracked)

**Respuesta correcta: D**

**Justificacion:**

VS Code muestra la letra `U` (de "Untracked" — sin seguimiento) junto a los archivos que existen en el directorio de trabajo pero que Git todavia no conoce, es decir, que nunca han sido agregados al staging ni commiteados.

- **A es incorrecta** porque la `M` (Modified) aparece cuando un archivo que ya tenia seguimiento fue modificado despues de un commit anterior.
- **B es incorrecta** porque la `A` (Added) aparece cuando el archivo ya fue agregado al staging con `git add`, pero aun no tiene commit.
- **C es incorrecta** porque la letra `C` no existe como indicador en la interfaz de VS Code para este contexto.

**Referencia:** Seccion de VS Code, Leccion 02 — "Creacion de Proyecto y Git Init".

---

### Pregunta 5

**¿Cual es la funcion principal del archivo `.gitignore`?**

- A) Guardar el historial completo de todos los commits realizados en el repositorio.
- B) Listar los archivos y carpetas que Git debe ignorar y no incluir en los commits ni en el repositorio remoto.
- C) Definir el nombre de usuario y correo electronico del autor de los commits.
- D) Configurar la rama principal del repositorio como protegida.

**Respuesta correcta: B**

**Justificacion:**

El archivo `.gitignore` contiene patrones de nombres de archivos y carpetas que Git debe ignorar completamente: no los rastrea, no los incluye en commits y no los sube al repositorio remoto. Es esencial para excluir archivos sensibles (tokens, credenciales), archivos temporales, de log y carpetas de dependencias como `node_modules/`.

- **A es incorrecta** porque el historial de commits se guarda internamente en la carpeta `.git/`, no en el `.gitignore`.
- **C es incorrecta** porque el nombre de usuario y correo se configuran con el comando `git config --global user.name` y `git config --global user.email`, no con el `.gitignore`.
- **D es incorrecta** porque la proteccion de ramas se configura en GitHub desde la seccion Settings > Branches, no desde el `.gitignore`.

**Referencia:** Seccion 2, Leccion 06 — "Git Ignore" / Seccion de VS Code, Leccion 04 — "Git Ignore".

---

## NIVEL 2 — Intermedio
### Ramas, sincronizacion remota y herramientas del IDE
*(Preguntas 6 a 10)*

---

### Pregunta 6

**¿Cual es la diferencia entre `git fetch` y `git pull`?**

- A) No hay diferencia, ambos comandos hacen exactamente lo mismo.
- B) `git fetch` descarga los cambios del remoto y los aplica al directorio de trabajo; `git pull` solo los descarga sin aplicarlos.
- C) `git fetch` descarga los cambios del remoto sin aplicarlos al directorio de trabajo; `git pull` descarga y aplica los cambios en un solo paso.
- D) `git fetch` es un comando obsoleto que fue reemplazado completamente por `git pull`.

**Respuesta correcta: C**

**Justificacion:**

`git fetch` descarga la informacion de los cambios del repositorio remoto al repositorio local, pero no actualiza los archivos del directorio de trabajo. Esto permite revisar que cambios llegaron antes de decidir si aplicarlos. `git pull` equivale a ejecutar `git fetch` + `git merge` de forma consecutiva: descarga Y aplica los cambios al directorio de trabajo en un solo paso.

- **A es incorrecta** porque su comportamiento es claramente diferente: uno aplica los cambios y el otro no.
- **B es incorrecta** porque describe los comandos al reves. Es `git fetch` el que no aplica cambios al directorio de trabajo, no `git pull`.
- **D es incorrecta** porque `git fetch` no esta obsoleto. Es un comando vigente y muy util cuando se quiere inspeccionar cambios antes de integrarlos.

**Referencia:** Seccion 2, Leccion 09 — "Git Fetch" y Leccion 10 — "Git Fetch" / Seccion de Visual Studio, Leccion 06 — "Fetch y Pull".

---

### Pregunta 7

**Al trabajar con ramas en un proyecto, ¿cual es la buena practica recomendada en el curso antes de hacer el merge de una rama feature hacia la rama principal (main/master)?**

- A) Eliminar la rama feature antes de hacer el merge para evitar conflictos.
- B) Hacer primero un merge de bajada (traer main hacia la rama feature), verificar que todo funcione y luego hacer el merge de subida (feature hacia main).
- C) Siempre hacer el merge directamente desde GitHub sin pasar por el entorno local.
- D) Hacer `git push` de todos los commits de la feature antes de intentar cualquier tipo de merge.

**Respuesta correcta: B**

**Justificacion:**

El curso explica que la buena practica es realizar el merge en dos fases. Primero se hace un "merge-down" (traer los cambios de main hacia la rama feature), lo que permite detectar y resolver posibles conflictos de forma segura en la rama de trabajo sin afectar main. Una vez verificado que todo funciona correctamente en la feature con los ultimos cambios de main, entonces se hace el "merge-up" (llevar la feature hacia main).

- **A es incorrecta** porque si se elimina la rama feature antes de mergearla, se pierden todos los cambios de esa rama. La eliminacion ocurre despues del merge, no antes.
- **C es incorrecta** porque aunque GitHub permite hacer merges desde la web, el curso no establece esto como la practica recomendada para el flujo con ramas locales. La verificacion local es importante.
- **D es incorrecta** porque hacer push no es un requisito previo al merge local. El merge local se puede hacer antes de subir los cambios al remoto.

**Referencia:** Seccion 3, Leccion 08 — "Practica Conflictos al Fusionar Ramas" / Seccion de Visual Studio, Leccion 09 — "Resolver Conflictos de Fusion (Merge)".

---

### Pregunta 8

**¿Que sucede cuando se ejecuta `git stash` y luego `git stash pop`?**

- A) `git stash` hace un commit temporal y `git stash pop` lo deshace eliminandolo del historial.
- B) `git stash` guarda los cambios en progreso en un area temporal limpiando el directorio de trabajo, y `git stash pop` recupera esos cambios y los elimina del stash.
- C) `git stash` sube los cambios al repositorio remoto y `git stash pop` los baja de vuelta al local.
- D) `git stash` y `git stash pop` son equivalentes a `git add` y `git commit` respectivamente.

**Respuesta correcta: B**

**Justificacion:**

`git stash` guarda los cambios actuales en un area temporal (la "caja de seguridad" del stash) y deja el directorio de trabajo limpio, como si no hubiera cambios pendientes. `git stash pop` hace el proceso inverso: recupera los cambios guardados en el stash y los vuelve al directorio de trabajo, y ademas los elimina automaticamente del stash. Esto es diferente de `git stash apply`, que recupera los cambios pero los mantiene guardados en el stash.

- **A es incorrecta** porque el stash no crea commits en el historial de Git. Es un area completamente separada del historial de commits.
- **C es incorrecta** porque el stash es una operacion completamente local. No interactua con el repositorio remoto.
- **D es incorrecta** porque `git add` agrega archivos al staging y `git commit` los guarda en el historial. El stash es un mecanismo diferente, temporal, que no genera commits.

**Referencia:** Seccion 4, Leccion 10 — "Git Stash" / Seccion de Visual Studio, Leccion 07 — "Stash".

---

### Pregunta 9

**En Visual Studio 2022, ¿que indican los contadores "Salientes" y "Entrantes" que aparecen en la ventana "Repositorio de Git"?**

- A) "Salientes" muestra cuantos archivos se modificaron y "Entrantes" cuantos archivos nuevos se crearon.
- B) "Salientes" son los commits del repositorio local pendientes de push a GitHub, y "Entrantes" son los commits disponibles en GitHub que todavia no estan en el repositorio local.
- C) "Salientes" indica cuantos colaboradores estan trabajando en el proyecto y "Entrantes" cuantos pull requests hay pendientes.
- D) Ambos contadores muestran la cantidad de conflictos de merge detectados en la rama activa.

**Respuesta correcta: B**

**Justificacion:**

En la ventana "Repositorio de Git" de Visual Studio 2022, "Salientes" (outgoing) muestra los commits que ya estan en el repositorio local pero aun no han sido enviados a GitHub mediante push. "Entrantes" (incoming) muestra los commits que existen en GitHub y estan disponibles para traer al repositorio local mediante pull. Estos indicadores permiten saber en todo momento el estado de sincronizacion entre el repositorio local y el remoto.

- **A es incorrecta** porque los contadores no miden cantidad de archivos modificados ni creados. Miden commits pendientes de sincronizacion.
- **C es incorrecta** porque el numero de colaboradores y pull requests no se muestran en estos contadores. Son funciones diferentes de GitHub.
- **D es incorrecta** porque los conflictos de merge se muestran en la ventana "Cambios de Git", no como contadores de salientes/entrantes en "Repositorio de Git".

**Referencia:** Seccion de Visual Studio, Leccion 03 — "Interfaz Git en Visual Studio".

---

### Pregunta 10

**¿Que es un Fork en GitHub y para que se utiliza principalmente?**

- A) Es una copia del repositorio local que se guarda en una carpeta de respaldo del mismo computador.
- B) Es una rama especial que solo puede crear el administrador del repositorio para hacer experimentos.
- C) Es una copia independiente de un repositorio publico que queda en la cuenta de GitHub del usuario, usada principalmente para contribuir a proyectos de codigo abierto.
- D) Es el proceso de eliminar definitivamente un repositorio de GitHub sin posibilidad de recuperarlo.

**Respuesta correcta: C**

**Justificacion:**

El Fork es una copia completa e independiente de un repositorio que se crea en la cuenta de GitHub del usuario que lo solicita. Los cambios que se hagan en el fork no afectan el repositorio original. Su uso principal es para contribuir a proyectos de codigo abierto: el desarrollador hace fork, trabaja en su copia, y luego propone sus cambios al repositorio original mediante un pull request.

- **A es incorrecta** porque el fork no es una copia local en el mismo computador. Es una copia que reside en GitHub, en la cuenta del usuario, no en su disco duro.
- **B es incorrecta** porque cualquier usuario puede hacer fork de un repositorio publico, no solo el administrador. Ademas, no es una "rama especial", es un repositorio independiente.
- **D es incorrecta** porque eliminar un repositorio es una accion completamente diferente al fork. El fork crea, no elimina.

**Referencia:** Seccion 2, Leccion 14 — "Proyecto Forking".

---

## NIVEL 3 — Avanzado
### Comandos avanzados, comportamiento interno de Git y escenarios complejos
*(Preguntas 11 a 15)*

---

### Pregunta 11

**¿Cual es la diferencia clave entre `git reset --soft`, `git reset --mixed` y `git reset --hard`?**

- A) La unica diferencia es la velocidad de ejecucion: `--soft` es el mas rapido y `--hard` el mas lento.
- B) `--soft` deja los archivos en el staging, `--mixed` los devuelve al directorio de trabajo, y `--hard` borra los archivos fisicamente del disco. Todas eliminan commits del historial local.
- C) `--soft` elimina solo el ultimo commit, `--mixed` elimina los ultimos cinco commits y `--hard` elimina todos los commits del historial.
- D) Las tres opciones son identicas en resultado pero difieren en si requieren o no confirmacion del usuario antes de ejecutarse.

**Respuesta correcta: B**

**Justificacion:**

Las tres variantes de `git reset` eliminan commits del historial local apuntando HEAD a un commit anterior, pero difieren en donde quedan los archivos de esos commits eliminados. `--soft` los deja en el staging (listos para commitear de nuevo). `--mixed` (la opcion por defecto) los devuelve al directorio de trabajo sin staging. `--hard` los borra fisicamente del disco, siendo la opcion mas destructiva e irreversible.

- **A es incorrecta** porque la diferencia no tiene nada que ver con la velocidad. La diferencia es el destino final de los archivos afectados.
- **C es incorrecta** porque ninguna de las opciones limita la cantidad de commits a eliminar. El alcance lo determina el ID del commit que se pasa como argumento, no la opcion elegida.
- **D es incorrecta** porque las tres opciones producen resultados completamente distintos. No son identicas ni en resultado ni en confirmacion.

**Referencia:** Seccion 4, Leccion 04 — "Git Reset".

---

### Pregunta 12

**¿Por que `git revert` es considerado mas seguro que `git reset` para deshacer cambios en un repositorio compartido con otros desarrolladores?**

- A) Porque `git revert` es mas rapido de ejecutar y no requiere conocer el ID del commit.
- B) Porque `git revert` crea un nuevo commit que deshace los cambios sin eliminar el historial existente, mientras que `git reset` elimina commits del historial, lo que puede generar problemas para otros colaboradores que ya descargaron esos commits.
- C) Porque `git revert` funciona en todos los sistemas operativos y `git reset` solo funciona en Windows.
- D) Porque `git revert` no requiere estar conectado a internet y `git reset` si lo requiere.

**Respuesta correcta: B**

**Justificacion:**

`git revert` deshace los cambios de un commit especifico creando un nuevo commit inverso que se agrega al historial, sin tocar los commits anteriores. Esto es seguro en repositorios compartidos porque el historial sigue siendo el mismo para todos los colaboradores. `git reset`, en cambio, elimina commits del historial local; si esos commits ya fueron enviados al remoto y otros colaboradores los descargaron, se generan inconsistencias y conflictos graves en el repositorio compartido.

- **A es incorrecta** porque `git revert` si requiere conocer el ID del commit (se obtiene con `git log --oneline`), igual que `git reset`. La velocidad tampoco es la razon de preferirlo.
- **C es incorrecta** porque tanto `git revert` como `git reset` funcionan en todos los sistemas operativos. No hay restriccion por plataforma.
- **D es incorrecta** porque ambos comandos son operaciones locales que no requieren conexion a internet para ejecutarse.

**Referencia:** Seccion 4, Leccion 04 — "Git Reset" y Leccion 05 — "Git Revert".

---

### Pregunta 13

**¿Que es el "Fast Forward" en Git y cuando ocurre?**

- A) Es un modo de push acelerado que sube multiples commits al repositorio remoto en un solo paso mas rapido que el push normal.
- B) Es un tipo de merge en el que los commits de la rama secundaria se incorporan directamente a la rama principal de forma lineal, sin crear un commit de fusion adicional. Ocurre cuando la rama principal no tuvo nuevos commits mientras se trabajaba en la rama secundaria.
- C) Es el nombre del proceso de descarga inicial al ejecutar `git clone`, que trae el repositorio completo de una sola vez.
- D) Es una opcion de `git log` que muestra solo los ultimos diez commits del historial para agilizar la visualizacion.

**Respuesta correcta: B**

**Justificacion:**

Fast Forward es un comportamiento de merge que ocurre cuando la rama principal (main/master) no tuvo nuevos commits desde que se creo la rama secundaria, o cuando ya se realizo el merge-down previo. En este caso Git simplemente "avanza" el puntero de la rama principal para que incluya los commits de la secundaria, generando un historial completamente lineal sin necesidad de crear un commit de fusion extra. Es el comportamiento por defecto y el recomendado por producir un historial mas limpio.

- **A es incorrecta** porque Fast Forward no tiene relacion con la velocidad del push. Es un concepto exclusivo del proceso de merge entre ramas.
- **C es incorrecta** porque el proceso de descarga de `git clone` no se llama Fast Forward. Son operaciones completamente distintas.
- **D es incorrecta** porque Fast Forward no es una opcion de `git log`. El parametro `--oneline` de `git log` muestra el historial compacto, pero eso es diferente.

**Referencia:** Seccion 3, Leccion 09 — "Que es Fast Forward".

---

### Pregunta 14

**En la seccion de Git con VS Code del curso, ¿que funcion especifica ofrece la extension GitLens que NO esta disponible en la integracion nativa de Git en VS Code?**

- A) La capacidad de hacer commits y push directamente desde la interfaz grafica del editor.
- B) La posibilidad de ver el nombre de la rama activa en la barra inferior del editor.
- C) Las anotaciones por linea de codigo que muestran, al posicionar el cursor, el ultimo commit que modifico esa linea, el autor y el tiempo transcurrido.
- D) El acceso a la vista comparativa de cambios que muestra el antes y el despues de un archivo modificado.

**Respuesta correcta: C**

**Justificacion:**

Las anotaciones por linea (equivalente visual de `git blame`) son una funcion exclusiva de GitLens. Al posicionar el cursor en cualquier linea de un archivo abierto, aparece automaticamente al final de esa linea la informacion del ultimo commit que la modifico: el mensaje del commit, el autor y cuanto tiempo hace. Esto no esta disponible en la integracion nativa de Git en VS Code.

- **A es incorrecta** porque hacer commits y push desde la interfaz si esta disponible en la integracion nativa de Git en VS Code, a traves de la pestana "Control de codigo fuente". No es una funcion exclusiva de GitLens.
- **B es incorrecta** porque el nombre de la rama activa en la barra inferior es una funcion de la integracion nativa de VS Code con Git, no de GitLens.
- **D es incorrecta** porque la vista comparativa de cambios (antes/despues de un archivo) tambien esta disponible en la integracion nativa de VS Code. Aparece al hacer clic sobre un archivo modificado en el panel de control de codigo fuente.

**Referencia:** Seccion de VS Code, Leccion 07 — "Git Lens".

---

### Pregunta 15

**En el contexto del curso, al usar `git stash`, ¿cual es la diferencia practica entre `git stash apply` y `git stash pop`?**

- A) `git stash apply` solo funciona con archivos rastreados (tracked), mientras que `git stash pop` funciona tambien con archivos no rastreados (untracked).
- B) `git stash apply` recupera los cambios del stash y los mantiene guardados en el stash para poder volver a aplicarlos; `git stash pop` recupera los cambios Y los elimina del stash automaticamente.
- C) `git stash apply` recupera los cambios y los deja en el staging area, mientras que `git stash pop` los recupera y los deja en el directorio de trabajo sin staging.
- D) No hay diferencia practica entre ambos comandos; son sinonimos que producen exactamente el mismo resultado.

**Respuesta correcta: B**

**Justificacion:**

La diferencia clave esta en que ocurre con el stash despues de recuperar los cambios. `git stash apply` devuelve los cambios al directorio de trabajo pero los mantiene almacenados en el stash, por lo que se podrian volver a aplicar si fuera necesario. `git stash pop` tambien devuelve los cambios al directorio de trabajo, pero ademas elimina ese elemento del stash automaticamente, ya que se asume que el trabajo fue recuperado y no se necesita mantenerlo guardado.

- **A es incorrecta** porque la diferencia entre archivos rastreados y no rastreados no la determina `apply` vs `pop`, sino `git stash` vs `git stash -u`. Ambos comandos (`apply` y `pop`) trabajan con cualquier tipo de cambio guardado en el stash.
- **C es incorrecta** porque tanto `apply` como `pop` devuelven los cambios al directorio de trabajo, no al staging. La diferencia no es el destino de los archivos recuperados.
- **D es incorrecta** porque si producen resultados diferentes: uno elimina el elemento del stash y el otro lo conserva. No son sinonimos.

**Referencia:** Seccion 4, Leccion 10 — "Git Stash" / Seccion de Visual Studio, Leccion 07 — "Stash".

---

## Tabla de Respuestas Correctas

| Pregunta | Respuesta | Nivel | Tema |
|---|---|---|---|
| 1 | B | Basico | Git vs GitHub |
| 2 | C | Basico | git init |
| 3 | C | Basico | Flujo de trabajo |
| 4 | D | Basico | Indicadores VS Code |
| 5 | B | Basico | .gitignore |
| 6 | C | Intermedio | fetch vs pull |
| 7 | B | Intermedio | Flujo de merge con ramas |
| 8 | B | Intermedio | git stash / stash pop |
| 9 | B | Intermedio | Interfaz Visual Studio |
| 10 | C | Intermedio | Fork en GitHub |
| 11 | B | Avanzado | git reset (--soft/--mixed/--hard) |
| 12 | B | Avanzado | git revert vs git reset |
| 13 | B | Avanzado | Fast Forward |
| 14 | C | Avanzado | GitLens vs integracion nativa |
| 15 | B | Avanzado | git stash apply vs pop |

---

## Indice de Referencia por Seccion

| Seccion del Curso | Preguntas Relacionadas |
|---|---|
| Seccion 1 — Fundamentos conceptuales | 1, 2 |
| Seccion 2 — Comandos Git fundamentales | 2, 3, 5, 10 |
| Seccion 3 — Trabajo con Ramas | 7, 13 |
| Seccion 4 — Comandos avanzados | 8, 11, 12, 15 |
| Seccion de Visual Studio 2022 | 9 |
| Seccion de VS Code | 4, 6, 14 |
| Transversal (varias secciones) | 6, 7 |

---

*Evaluacion generada a partir del contenido del curso de Git y GitHub.*
