# Glosario del Curso: Git y GitHub

> Referencia completa de conceptos, comandos, herramientas y terminos vistos a lo largo del curso.
> Organizado por categorias para facilitar la consulta.

---

## Tabla de Contenido

1. [Conceptos Fundamentales](#1-conceptos-fundamentales)
2. [Comandos Git Esenciales](#2-comandos-git-esenciales)
3. [Comandos de Ramas](#3-comandos-de-ramas)
4. [Comandos de Sincronizacion Remota](#4-comandos-de-sincronizacion-remota)
5. [Comandos de Inspeccion y Historial](#5-comandos-de-inspeccion-y-historial)
6. [Comandos de Deshacer y Recuperar](#6-comandos-de-deshacer-y-recuperar)
7. [Estados y Ciclo de Vida de un Archivo](#7-estados-y-ciclo-de-vida-de-un-archivo)
8. [GitHub: Plataforma y Funciones](#8-github-plataforma-y-funciones)
9. [Flujos de Trabajo Colaborativo](#9-flujos-de-trabajo-colaborativo)
10. [Archivos Especiales de Git](#10-archivos-especiales-de-git)
11. [Herramientas e IDEs](#11-herramientas-e-ides)
12. [Extensiones y Complementos](#12-extensiones-y-complementos)
13. [Indicadores Visuales en Editores](#13-indicadores-visuales-en-editores)
14. [Conceptos de CI/CD y DevOps](#14-conceptos-de-cicd-y-devops)
15. [Buenas Practicas del Curso](#15-buenas-practicas-del-curso)

---

## 1. Conceptos Fundamentales

### Control de Versiones
**Definicion:** Sistema que registra y gestiona los cambios en el codigo fuente a lo largo del tiempo. Permite ver el historial completo de modificaciones, revertir a versiones anteriores y colaborar sin sobreescribir el trabajo de otros.

**Sin control de versiones:** Los archivos se nombran manualmente como `proyecto_final`, `proyecto_final_v2`, `proyecto_DEFINITIVO`, generando confusion y perdida de trabajo.

**Con control de versiones:** Cada cambio queda registrado con autor, fecha y descripcion, pudiendo volver a cualquier punto de la historia.

---

### Git
**Definicion:** Sistema de control de versiones distribuido (DVCS). Es una herramienta local que se instala en el computador y permite gestionar el historial de cambios de un proyecto sin necesidad de conexion a internet.

**Caracteristicas:**
- Distribuido: cada desarrollador tiene una copia completa del repositorio
- Rapido y eficiente incluso en proyectos grandes
- Permite trabajar sin conexion a red
- La mayoria de sus operaciones son locales

**Ejemplo:** `git init`, `git add .`, `git commit -m "mensaje"` se ejecutan todos localmente.

---

### GitHub
**Definicion:** Plataforma web para alojar repositorios Git en la nube. Agrega herramientas de colaboracion como pull requests, revisiones de codigo, issues y gestion de proyectos. No es lo mismo que Git.

**Diferencia clave:**
- Git = local, en tu computador
- GitHub = remoto, en internet

**Alternativas similares:** Bitbucket, Azure DevOps.

---

### Repositorio
**Definicion:** Carpeta o directorio donde Git almacena el historial completo de cambios de un proyecto. Existe en dos formas: local (en tu computador) y remoto (en GitHub).

**Ejemplo:**
```
mi-proyecto/
  ├── .git/         <- carpeta oculta del repositorio
  ├── index.html
  └── estilos.css
```

---

### Repositorio Local
**Definicion:** Copia del repositorio que reside en el equipo del desarrollador. Contiene el historial completo de commits y permite trabajar sin conexion. Se crea con `git init` o `git clone`.

---

### Repositorio Remoto
**Definicion:** Copia del repositorio alojada en un servidor en internet (tipicamente GitHub). Es el punto central desde donde los colaboradores sincronizan su trabajo. Se referencia como `origin`.

---

### Sistema Centralizado (VCS)
**Definicion:** Tipo de control de versiones donde existe un unico servidor central. Todos los usuarios obtienen y envian cambios a ese servidor. Si el servidor falla, todos quedan bloqueados.

**Ejemplos:** Perforce (Helix Core).

**Desventajas:** Dependencia total del servidor, rendimiento lento por red, colaboracion limitada.

---

### Sistema Distribuido (DVCS)
**Definicion:** Tipo de control de versiones donde cada usuario tiene una copia completa del repositorio incluido su historial. Git es un sistema distribuido. Se puede trabajar offline y sincronizar despues.

**Ventajas:** Cada copia actua como respaldo, operaciones locales rapidas, mejor colaboracion.

---

### HEAD
**Definicion:** Puntero especial que indica el commit actual en el que se esta trabajando. Normalmente apunta al ultimo commit de la rama activa.

**Detached HEAD:** Estado que ocurre cuando HEAD apunta a un commit especifico en lugar de a una rama. Se activa con `git checkout ID_commit`. Para preservar cambios en este estado se debe crear una nueva rama.

**Ejemplo:** Al hacer `git checkout abc1234`, HEAD queda desconectado de cualquier rama.

---

### Commit
**Definicion:** Instantanea o fotografia del estado de los archivos en un momento especifico. Cada commit tiene un identificador unico (hash), un mensaje descriptivo, el autor y la fecha. Es la unidad basica del historial de Git.

**Ejemplo:**
```bash
git commit -m "Agregado formulario de contacto"
```

---

### Hash (ID de commit)
**Definicion:** Identificador unico alfanumerico que Git genera automaticamente para cada commit. Permite referenciar cualquier punto del historial de forma exacta.

**Ejemplo:** `a3f5c12d8e9b1047f6c3...` (se puede usar solo los primeros 7 caracteres).

---

### Branch / Rama
**Definicion:** Linea de desarrollo independiente dentro del repositorio. Permite trabajar en nuevas funcionalidades o correcciones sin afectar la rama principal. Cada rama tiene su propio historial de commits.

**Ejemplo:**
```
main ──────────────────────────────────
        \──── feature/login ────/
```

---

### Merge / Fusion
**Definicion:** Operacion que integra los cambios de una rama en otra. Combina los historiales de ambas ramas en una sola linea de tiempo.

**Ejemplo:** Fusionar `feature/contacto` en `main` lleva todos los commits de la feature a la rama principal.

---

### Conflicto de Merge
**Definicion:** Situacion que ocurre cuando dos ramas han modificado las mismas lineas del mismo archivo y Git no puede resolver automaticamente cual version conservar. Requiere resolucion manual.

**Causa tipica:** Dos desarrolladores editan la misma linea del mismo archivo en ramas distintas.

---

### Fast Forward
**Definicion:** Tipo de merge que ocurre cuando la rama destino no tiene commits nuevos desde que se creo la rama fuente. Git simplemente mueve el puntero hacia adelante sin crear un commit de merge adicional. El historial queda lineal.

---

### Staging Area / Area de Preparacion
**Definicion:** Zona intermedia entre el directorio de trabajo y el repositorio local. Los archivos se agregan aqui con `git add` antes de hacer el commit. Permite seleccionar exactamente que cambios incluir en cada commit.

```
Directorio de trabajo --> Staging Area --> Repositorio Local
       (edicion)             (git add)        (git commit)
```

---

### Directorio de Trabajo (Working Directory)
**Definicion:** La carpeta del proyecto tal como se ve en el explorador de archivos. Es donde se editan los archivos. Git rastrea las diferencias entre este estado y el ultimo commit.

---

### Origin
**Definicion:** Nombre por defecto que Git asigna al repositorio remoto principal. Es un alias que apunta a la URL del repositorio en GitHub. Se establece con `git remote add origin URL`.

**Ejemplo:** `git push origin main` envia commits al remoto llamado `origin` en la rama `main`.

---

## 2. Comandos Git Esenciales

### `git init`
**Descripcion:** Inicializa un repositorio Git nuevo en la carpeta actual. Crea la carpeta oculta `.git` que contiene toda la informacion del repositorio.

**Uso:**
```bash
git init
```
**Equivalente en VS Code / Visual Studio:** boton "Inicializar repositorio" en Control de codigo fuente.

---

### `git config`
**Descripcion:** Configura opciones de Git a nivel global o local. Los parametros mas importantes son el nombre de usuario y el correo electronico, que identifican al autor de cada commit.

**Uso:**
```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu@correo.com"
git config --list   # ver toda la configuracion
```
**Nota:** En Visual Studio 2022 esto se configura desde Herramientas > Opciones > Control de codigo fuente > Configuracion global de Git.

---

### `git add`
**Descripcion:** Agrega uno o varios archivos al area de staging. Los archivos en staging estan listos para ser incluidos en el proximo commit.

**Uso:**
```bash
git add nombre_archivo.html   # agrega un archivo especifico
git add .                     # agrega todos los archivos modificados
```

---

### `git commit`
**Descripcion:** Crea un nuevo commit (instantanea) con los archivos que estan en el area de staging. El mensaje es obligatorio y debe ser descriptivo.

**Uso:**
```bash
git commit -m "Descripcion del cambio"
git commit          # abre el editor de texto para escribir el mensaje
```
**Buena practica:** Un commit por funcionalidad o cambio logico, no un commit con todo mezclado.

---

### `git status`
**Descripcion:** Muestra el estado actual del repositorio: que archivos han sido modificados, cuales estan en staging y cuales no tienen seguimiento.

**Uso:**
```bash
git status
```

---

### `git --version`
**Descripcion:** Muestra la version de Git instalada en el sistema.

**Uso:**
```bash
git --version
```

---

## 3. Comandos de Ramas

### `git branch`
**Descripcion:** Gestiona las ramas del repositorio. Sin argumentos lista las ramas existentes. Con un nombre crea una rama nueva.

**Uso:**
```bash
git branch              # listar ramas
git branch nueva-rama   # crear una rama nueva
git branch -m nuevo-nombre   # renombrar la rama actual
git branch -d nombre         # eliminar una rama (con cambios mergeados)
```

---

### `git checkout`
**Descripcion:** Cambia a una rama existente o viaja a un commit especifico del historial. Tambien sirve para descartar cambios no confirmados en un archivo.

**Uso:**
```bash
git checkout nombre-rama         # cambiar a una rama existente
git checkout -b nueva-rama       # crear y cambiar a una nueva rama en un paso
git checkout ID_commit           # viajar a un commit especifico (Detached HEAD)
git checkout -- nombre_archivo   # descartar cambios de un archivo
```

---

### `git switch`
**Descripcion:** Comando moderno para cambiar entre ramas. Mas claro y especifico que `git checkout` para esta tarea.

**Uso:**
```bash
git switch nombre-rama     # cambiar a una rama existente
git switch -c nueva-rama   # crear y cambiar a una nueva rama
```

---

### `git merge`
**Descripcion:** Fusiona los cambios de una rama en la rama actualmente seleccionada. Se ejecuta estando en la rama que va a recibir los cambios.

**Uso:**
```bash
# Estando en main, fusionar feature/login en main:
git merge feature/login
```
**Buena practica:** Antes de hacer merge-up (feature → main), hacer primero merge-down (main → feature) para detectar y resolver conflictos en la rama de trabajo.

---

## 4. Comandos de Sincronizacion Remota

### `git remote add`
**Descripcion:** Conecta el repositorio local con un repositorio remoto en GitHub. Solo se ejecuta una vez al inicio del proyecto.

**Uso:**
```bash
git remote add origin https://github.com/usuario/repositorio.git
```

---

### `git push`
**Descripcion:** Envia los commits del repositorio local al repositorio remoto. Los cambios quedan disponibles en GitHub para otros colaboradores.

**Uso:**
```bash
git push origin main          # enviar rama main al remoto
git push origin nombre-rama   # enviar una rama especifica
git push origin --tags        # enviar todos los tags al remoto
```
**Nota:** Si la rama remote tiene commits que el local no tiene, el push fallara. Hay que hacer pull primero.

---

### `git pull`
**Descripcion:** Descarga los cambios del repositorio remoto Y los aplica al repositorio local y directorio de trabajo. Equivale a `git fetch` + `git merge`.

**Uso:**
```bash
git pull origin main
```
**Buena practica:** Siempre hacer pull antes de hacer push para evitar conflictos.

---

### `git fetch`
**Descripcion:** Descarga los cambios del repositorio remoto al repositorio local, pero NO los aplica al directorio de trabajo. Permite revisar los cambios antes de aplicarlos.

**Uso:**
```bash
git fetch origin
```
**Diferencia con pull:** Fetch = descarga sin aplicar. Pull = descarga y aplica.

---

### `git clone`
**Descripcion:** Crea una copia completa de un repositorio remoto en el equipo local, incluyendo todo el historial de commits. Se usa la primera vez para descargar un proyecto.

**Uso:**
```bash
git clone https://github.com/usuario/repositorio.git
```
**Diferencia con pull:** Clone se usa la primera vez. Pull se usa para actualizar un repositorio que ya existe localmente.

---

## 5. Comandos de Inspeccion y Historial

### `git log`
**Descripcion:** Muestra el historial completo de commits del repositorio con toda la informacion: hash, autor, fecha y mensaje. Para salir del visor se presiona `q`.

**Uso:**
```bash
git log
git log --oneline   # historial compacto, un commit por linea
```

---

### `git diff`
**Descripcion:** Muestra las diferencias entre el estado actual de los archivos y el ultimo commit. En los IDEs esto se visualiza con la vista comparativa lado a lado.

**Uso:**
```bash
git diff
git diff ID1 ID2   # comparar dos commits especificos
```

---

### `git blame`
**Descripcion:** Muestra, linea por linea de un archivo, quien fue el autor del ultimo cambio en cada linea y en que commit. Muy util para rastrear cuando se introdujo un bug.

**Uso:**
```bash
git blame nombre_archivo.html
```
**Equivalente en VS Code:** clic derecho sobre el archivo > Git > Culpar, anotar (GitLens).
**Equivalente en Visual Studio:** clic derecho > Git > Ver historial del archivo.

---

## 6. Comandos de Deshacer y Recuperar

### `git restore`
**Descripcion:** Deshace los cambios no confirmados de un archivo y lo vuelve al estado del ultimo commit. Es la forma moderna de descartar cambios (reemplaza a `git checkout -- archivo`).

**Uso:**
```bash
git restore nombre_archivo.html   # descartar cambios de un archivo
git restore .                     # descartar todos los cambios pendientes
```
**Advertencia:** Los cambios descartados se pierden permanentemente.

---

### `git reset`
**Descripcion:** Elimina commits del historial y mueve el HEAD hacia atras. Tiene tres modos segun que tan agresivo sea el borrado.

**Uso:**
```bash
git reset --mixed ID_commit   # elimina commits, devuelve archivos al working dir
git reset --soft ID_commit    # elimina commits, devuelve archivos al staging
git reset --hard ID_commit    # elimina commits y borra los cambios (irreversible)
```
**Advertencia:** `--hard` es destructivo. Usar con cuidado.

---

### `git revert`
**Descripcion:** Deshace un commit especifico creando un nuevo commit inverso que revierte esos cambios. El historial original se preserva. Es la forma segura de deshacer en repositorios compartidos.

**Uso:**
```bash
git revert ID_commit
```
**Diferencia con reset:** Revert preserva el historial (recomendado en equipos). Reset lo modifica (riesgoso en repositorios compartidos).

---

### `git stash`
**Descripcion:** Guarda temporalmente los cambios en progreso en una "caja de seguridad" y limpia el directorio de trabajo. Util cuando hay que pausar el trabajo actual para atender una urgencia sin hacer commit.

**Uso:**
```bash
git stash                  # guardar cambios (archivos rastreados)
git stash -u               # guardar incluyendo archivos sin seguimiento
git stash list             # listar los stashes guardados
git stash apply            # recuperar cambios SIN eliminar del stash
git stash pop              # recuperar cambios Y eliminar del stash
```

**Escenario tipico:** Estoy desarrollando una feature y me piden que arregle urgente un bug → `git stash` → arreglo el bug → `git stash pop` → continuo con la feature.

---

## 7. Estados y Ciclo de Vida de un Archivo

| Estado | Indicador (IDE) | Descripcion |
|---|---|---|
| **Untracked** | `U` | Archivo nuevo que Git no conoce aun. Nunca fue agregado al repositorio. |
| **Added / Staged** | `A` | Archivo nuevo que ya fue agregado al staging con `git add`. Listo para commit. |
| **Modified** | `M` | Archivo ya rastreado que tiene cambios sin confirmar. |
| **Staged (modified)** | `M` en verde | Archivo modificado que fue agregado al staging, listo para commit. |
| **Committed** | sin indicador | Cambios guardados en el repositorio local con `git commit`. |
| **Pushed** | candado / sin flechas | Cambios enviados al repositorio remoto en GitHub. |

**Ciclo completo:**
```
Untracked/Modified --> Staged --> Committed --> Pushed
                    git add   git commit     git push
```

---

## 8. GitHub: Plataforma y Funciones

### Pull Request (PR) / Solicitud de Incorporacion de Cambios
**Definicion:** Mecanismo de GitHub para proponer la integracion de los cambios de una rama en otra (generalmente en main/master). Permite que otros colaboradores revisen, comenten y aprueben los cambios antes de que se fusionen.

**Flujo:**
```
1. Desarrollador crea rama y sube cambios (push)
2. Crea Pull Request en GitHub
3. Revisor asignado inspecciona el codigo
4. Revisor aprueba (Approve) o solicita cambios
5. Administrador hace Merge del Pull Request
6. Rama feature puede eliminarse
```

---

### Issue
**Definicion:** Herramienta de GitHub para registrar tareas, errores, mejoras o cualquier punto de discusion sobre el proyecto. Se pueden vincular a pull requests usando `#numero_issue` en el mensaje del commit o descripcion del PR.

---

### Fork
**Definicion:** Copia independiente de un repositorio que queda en la cuenta del usuario. Se usa principalmente para contribuir a proyectos de codigo abierto (open source). Los cambios en el fork no afectan al repositorio original hasta que se crea un Pull Request.

**Flujo:** Fork → Clone local → Cambios → Push al fork → Pull Request al repositorio original.

---

### Colaborador
**Definicion:** Persona que tiene permisos de acceso a un repositorio privado de otro usuario. Se agrega desde Settings > Collaborators en GitHub. El colaborador debe aceptar la invitacion por email.

---

### Branch Protection Rule (Regla de Proteccion de Rama)
**Definicion:** Configuracion en GitHub que impide que los cambios se suban directamente a una rama protegida (como main/master). Obliga a que los cambios pasen por un Pull Request con revision aprobada.

**Ubicacion:** Settings > Branches > Add rule.

---

### Release / Lanzamiento
**Definicion:** Version oficial del proyecto marcada en GitHub que representa un hito importante: publicacion de nueva funcionalidad, correccion de bugs criticos, etc. Se asocia tipicamente con un tag de version.

---

### Tag / Etiqueta
**Definicion:** Marcador permanente que se coloca sobre un commit especifico para identificar versiones importantes del proyecto (v1.0, v2.0, etc.). A diferencia de las ramas, los tags no se mueven.

**Uso:**
```bash
git tag v1.0                          # tag simple en el commit actual
git tag -a v1.0 -m "Version 1.0"     # tag anotado con mensaje
git tag -a v1.0 -m "mensaje" ID       # tag en un commit especifico
git push origin --tags                # enviar todos los tags a GitHub
git tag                               # listar tags
```

---

### README.md
**Definicion:** Archivo en formato Markdown que GitHub muestra automaticamente como la portada del repositorio. Contiene la descripcion del proyecto, instrucciones de instalacion, uso y cualquier documentacion relevante.

---

## 9. Flujos de Trabajo Colaborativo

### Flujo ENVIAR (local → remoto)
```
1. git add .            (agregar al staging)
2. git commit -m "msg"  (guardar en repositorio local)
3. git push origin rama (enviar al repositorio remoto)
```

### Flujo RECIBIR (remoto → local)
```
Opcion A (recomendada para revisiar primero):
1. git fetch   (descarga sin aplicar)
2. git merge   (aplicar los cambios)

Opcion B (directa):
1. git pull    (descarga y aplica en un paso)
```

### Flujo de Ramas con Merge en Dos Fases
```
Fase 1 - Merge DOWN (antes de integrar):
1. Estar en la rama feature
2. git merge main        (traer lo de main a feature)
3. Resolver conflictos si los hay
4. Probar la aplicacion
5. git commit + git push

Fase 2 - Merge UP (integrar al principal):
1. Cambiar a main
2. git merge feature/nombre
3. git commit + git push
```

### Confirmar y Sincronizar (Visual Studio)
**Definicion:** Opcion del IDE que realiza commit + pull + push en un solo paso. Primero confirma los cambios locales, luego trae lo que haya en GitHub (pull) y finalmente sube los cambios propios (push). Es la opcion mas completa y recomendada al trabajar en equipo.

---

## 10. Archivos Especiales de Git

### `.git/`
**Descripcion:** Carpeta oculta que Git crea automaticamente al ejecutar `git init`. Contiene toda la informacion del repositorio: historial, configuracion, ramas, etc. No se debe modificar manualmente.

---

### `.gitignore`
**Descripcion:** Archivo de texto que lista patrones de archivos y carpetas que Git debe ignorar completamente. Los archivos listados aqui no aparecen en el repositorio remoto ni en commits.

**Casos de uso:**
- Credenciales y tokens de acceso
- Archivos de log (`*.log`)
- Carpetas de dependencias (`node_modules/`)
- Archivos de compilacion (`/bin`, `/obj`, `/debug`, `/release`)
- Variables de entorno (`.env`)

**Ejemplo de contenido:**
```
tokens.js
node_modules/
*.log
.env
/bin/
/obj/
```

**Sintaxis:**
- `nombre_archivo` → archivo especifico
- `carpeta/` → carpeta completa
- `*.extension` → todos los archivos con esa extension

---

### `.gitattributes`
**Descripcion:** Archivo de configuracion que define como Git debe tratar ciertos tipos de archivos (finales de linea, binarios, etc.). Visual Studio lo genera automaticamente al crear un repositorio.

---

## 11. Herramientas e IDEs

### Git Bash
**Descripcion:** Terminal de linea de comandos que se instala junto con Git en Windows. Ofrece un entorno Unix/Linux para ejecutar comandos de Git. Es la herramienta principal para el trabajo con Git por linea de comandos.

**Acceso:** Clic derecho en cualquier carpeta > "Open Git Bash here".

---

### Visual Studio Code (VS Code)
**Descripcion:** Editor de codigo gratuito y multiplataforma desarrollado por Microsoft. Tiene integracion nativa con Git a traves de la pestaña "Control de codigo fuente". Es el editor mas popular para desarrollo web y muchos otros lenguajes.

**Integracion Git:**
- Pestaña "Control de codigo fuente" (icono de ramas)
- Terminal integrado para comandos
- Vista comparativa de cambios
- Selector de rama en la barra inferior

---

### Visual Studio 2022
**Descripcion:** IDE completo de Microsoft orientado principalmente al desarrollo con la plataforma .NET (C#, ASP.NET, Blazor, etc.). Tiene integracion nativa y completa con Git y GitHub sin necesidad de instalar nada adicional.

**Diferencia con VS Code:** Visual Studio es un IDE completo y pesado para .NET; VS Code es un editor ligero y flexible para multiples lenguajes.

**Herramientas Git integradas:**
- Menu Git en la barra superior
- Ventana "Cambios de Git" (staging, commit, push)
- Ventana "Repositorio de Git" (historial, ramas, entrantes/salientes)
- Editor de merge visual
- Selector de rama en barra inferior

---

### Git Bash / Terminal Integrada en VS Code
**Descripcion:** Consola de comandos dentro de VS Code. Permite ejecutar cualquier comando de Git directamente desde el editor sin abrir ventanas externas. Se activa desde Ver > Terminal.

---

### Salida Git (Output Git)
**Descripcion:** Pestana dentro del terminal integrado de VS Code que muestra en tiempo real los comandos de Git que el IDE ejecuta por detras cuando se usa la interfaz grafica. Util para aprender la correspondencia entre interfaz y comandos.

**Acceso en VS Code:** Terminal > Salida > filtro "Git".

---

## 12. Extensiones y Complementos

### vscode-icons (VS Code Icons)
**Descripcion:** Extension para VS Code que agrega iconos representativos por tipo de archivo en el explorador. Facilita identificar visualmente si un archivo es HTML, CSS, JSON, JavaScript, etc.

**Instalacion:** Panel de extensiones (Ctrl+Shift+X) > buscar "vscode-icons" > Instalar.

---

### GitLens (Git Supercharged)
**Descripcion:** Extension para VS Code que amplifica enormemente las capacidades Git del editor. Agrega visualizacion avanzada del historial, anotaciones por linea, grafico de commits y mucho mas.

**Funciones principales:**
- **Anotaciones por linea:** Al posicionar el cursor en cualquier linea del codigo, muestra el commit, autor y fecha del ultimo cambio en esa linea. Equivale a `git blame` pero visual e inmediato.
- **Commit Graph:** Vista grafica de todas las ramas y commits en una linea de tiempo. Muestra bifurcaciones, merges, autores y fechas.
- **Panel de Commits:** Historial navegable con detalles de cambios por commit.
- **Panel de Branches, Remotes, Stashes, Tags:** Todo el estado del repositorio en un solo lugar.

**Instalacion:** Panel de extensiones > buscar "GitLens" > instalar "Git Supercharged".

---

## 13. Indicadores Visuales en Editores

### En VS Code (letras junto al archivo)

| Indicador | Significado |
|---|---|
| `U` | Untracked — archivo nuevo sin seguimiento |
| `A` | Added — archivo nuevo agregado al staging |
| `M` | Modified — archivo modificado con cambios pendientes |

### En Visual Studio 2022 (iconos en barra inferior y explorador)

| Icono | Significado |
|---|---|
| Candado cerrado | Sin cambios pendientes, todo sincronizado localmente |
| Lapiz + numero | N archivos con cambios pendientes |
| Flechas / contador `0↑ 0↓` | Commits salientes (pendientes de push) y entrantes (disponibles para pull) |
| Check/palomita | Cambios detectados pendientes de staging |

### En GitHub (vista de archivo)

| Indicador | Significado |
|---|---|
| Linea en rojo con `−` | Linea eliminada o reemplazada |
| Linea en verde con `+` | Linea agregada o nueva |

---

## 14. Conceptos de CI/CD y DevOps

### CI — Continuous Integration (Integracion Continua)
**Definicion:** Practica de desarrollo donde los cambios de codigo se integran al repositorio principal con frecuencia y de forma automatizada, ejecutando pruebas para detectar errores rapidamente. GitHub tiene integracion con herramientas de CI.

---

### CD — Continuous Delivery / Continuous Deployment
**Definicion:** Extension de CI donde el codigo integrado se despliega automaticamente a entornos de prueba o produccion. GitHub Actions es la herramienta de GitHub para implementar flujos CI/CD.

---

### GitHub Actions
**Definicion:** Herramienta de automatizacion integrada en GitHub que permite crear flujos de trabajo automatizados (workflows) para CI/CD, pruebas, despliegues y otras tareas al hacer push, crear pull requests, etc.

---

### DevOps
**Definicion:** Metodologia de desarrollo que combina practicas de desarrollo de software (Dev) y operaciones de TI (Ops) para acortar el ciclo de vida del software. Git y GitHub son herramientas centrales en cualquier flujo DevOps.

---

## 15. Buenas Practicas del Curso

### Sobre commits
- Hacer un commit por funcionalidad o cambio logico, no mezclar todo en uno solo.
- El mensaje del commit debe ser descriptivo y claro: `"Agregado formulario de contacto"`, no `"cambios"`.
- Antes de hacer commit, revisar los cambios con la vista comparativa.

### Sobre ramas
- Nunca trabajar directamente en la rama principal (`main`/`master`).
- Crear una rama nueva para cada feature, bugfix o experimento.
- Usar el prefijo `feature/nombre` como convencion de nomenclatura: `feature/login`, `feature/carrito`.
- Antes de hacer merge-up (feature → main): hacer primero merge-down (main → feature) para detectar conflictos en un entorno seguro.
- Eliminar las ramas una vez que su merge ha sido completado (local y remoto).

### Sobre sincronizacion
- Siempre hacer `pull` antes de hacer `push` para traer cambios del remoto primero.
- Hacer `pull` frecuentemente para mantener el repositorio local actualizado.
- Usar `fetch` cuando se quiere revisar cambios antes de aplicarlos.

### Sobre el .gitignore
- Crear el `.gitignore` al inicio del proyecto, no despues.
- Nunca subir credenciales, tokens o archivos `.env` al repositorio.
- Nunca subir carpetas de dependencias como `node_modules/`.

### Sobre herramientas
- Aprender los comandos de Git independientemente del editor que se use. Esto da independencia de plataforma.
- Usar la interfaz grafica del IDE como complemento, no como unico conocimiento.

---

*Glosario generado a partir del contenido del curso de Git y GitHub.*
