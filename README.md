# Academia TI — Portal de aprendizaje

![Academia TI](assets/images/logo-academia.svg)

Portal web estático para la **gestión de proyectos, tareas y equipo** y, sobre todo, como **centro de capacitación técnica** con cursos en video y control de progreso.

## Características

- **Dashboard**: contadores de proyectos activos, tareas completadas y pendientes.
- **Gestión**: secciones de `Proyectos`, `Tareas`, `Equipo` e `Informes`, con permisos por rol (`admin`, `dev`, `viewer`).
- **Capacitación**: ruta de aprendizaje y 9 cursos con progreso por sección:
  Java Básico, Java Spring Boot, Apigee X, Angular, Git y GitHub, Power BI, Power Apps, Power Automate y N8N.
- **Videos**: cada lección reproduce un video **público de YouTube** embebido en el sitio (modo de privacidad mejorada `youtube-nocookie.com`).
- **Tema claro/oscuro** y personalización del perfil.

## Datos y sesión (sin base de datos)

El portal **no se conecta a ninguna base de datos ni servicio externo de datos**. Todo se guarda en el `localStorage` del navegador:

| Clave | Contenido |
|---|---|
| `academy_store_v1` | Usuarios (contraseña con hash PBKDF2-SHA256 y sal), perfiles, proyectos, tareas y progreso |
| `academy_session_v1` | Usuario con sesión iniciada |
| `*_progress_*` | Progreso de cada curso |

- **Primer ingreso**: si no existe ningún usuario, la cuenta con la que ingresas queda creada como **administradora**.
- **Integrantes**: un administrador los agrega en `Equipo`; cada integrante define su contraseña la primera vez que ingresa con su correo.
- Los datos viven solo en ese navegador: otro navegador u otro equipo parte vacío.
- El inicio de sesión necesita un contexto seguro (`http://localhost`, `http://127.0.0.1` o `https://`).

El código está en [`js/local-store.js`](js/local-store.js).

## Videos de YouTube

- [`assets/js/youtube-videos.js`](assets/js/youtube-videos.js) asocia cada lección (por su identificador interno) con un ID de YouTube. Para cambiar un video, reemplaza el ID de 11 caracteres.
- N8N guarda la URL de cada clase en [`portales/N8N/constants.ts`](portales/N8N/constants.ts). Un administrador también puede cambiarla desde el propio portal.
- El listado completo para revisión (curso, lección y video) está en [`docs/videos-youtube.csv`](docs/videos-youtube.csv).

## Ejecutar localmente

No requiere compilación, salvo el curso N8N (Vite + React).

1. Compila N8N una vez, porque `portales/N8N/dist` no se versiona:
   ```bash
   cd portales/N8N && npm install && npm run build
   ```
2. Levanta el servidor local desde la raíz:
   ```bash
   python servidor_preview.py
   ```
3. Abre `http://127.0.0.1:8090`.

## Pruebas

Las pruebas usan `node:test` y Playwright con el Chrome instalado (o `CHROME_PATH`):

```bash
npm install --no-save playwright
node --test --test-concurrency=1 tests/*.cjs
```

## Stack

HTML5, CSS3 y JavaScript (módulos ES6) · Bootstrap 5 · Font Awesome · React + Vite (solo N8N).
