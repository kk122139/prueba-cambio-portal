# Roadmap de capacitación, logos de cursos y rediseño de Equipo

26 de octubre de 2026 · Rama `nikohomie` · Nicolás Leiva

## Resumen

| # | Cambio | Sección |
|---|---|---|
| 1 | La ruta de aprendizaje pasa de lista vertical a **roadmap horizontal** por etapas. | Capacitación |
| 2 | Las tarjetas de cursos y la ruta usan los **logos reales** de cada tecnología. | Capacitación |
| 3 | **Cards del equipo rediseñadas**, grilla adaptable, buscador y contador. | Equipo |
| 4 | **Corrección:** el selector de permisos no tenía el rol `viewer` y, al editar a un usuario `viewer`, se guardaba como `dev`. | Equipo |

No se modificó la base de datos, no hay migraciones y no cambió ninguna llamada a Supabase. Todos los cambios son de frontend.

## 1. Ruta de aprendizaje como roadmap

Antes, la ruta quedaba en una columna angosta y sus nueve cursos aparecían como una lista vertical oculta tras "Ver etapas y cursos".

Ahora:

- Las tres etapas se muestran en columnas unidas por flechas. Bajo 1100 px se apilan con una flecha hacia abajo.
- Cada curso es un nodo con su logo y un **anillo de progreso** con el color del curso. Al completarlo aparece una insignia ✓ verde.
- Las líneas entre cursos son continuas en las etapas con orden (1 → 2 → 3) y punteadas en la etapa de orden libre. Se vuelven verdes cuando el curso anterior está completo.
- El curso recomendado pulsa y lleva el chip "Siguiente". La animación respeta `prefers-reduced-motion`.
- El encabezado muestra el avance conjunto en grande.
- Las etapas se muestran **abiertas por defecto**. "Etapas y cursos" permite ocultarlas, y se recuerda la elección mientras la página siga abierta.
- La tarjeta "Continuar capacitación" ocupa todo el ancho, con el texto a la izquierda y las acciones a la derecha.
- Los encabezados de etapa usan `subgrid` para que los nodos queden alineados entre columnas.

No cambió la lógica de recomendación, continuación ni lectura de progreso: solo el render en `render()`.

## 2. Logos reales de los cursos

Los íconos de Font Awesome se reemplazaron por los logos de cada tecnología, tanto en las 9 tarjetas del catálogo como en los nodos de la ruta. Los archivos están en `assets/images/logos/`, guardados en el repo para no depender de un CDN.

| Curso | Logo |
|---|---|
| Java Básico | Devicon `java-original` |
| Java Spring Boot | Spring |
| Apigee X | Ícono de producto de Google Cloud. El logo de marca de Apigee es solo texto y no cabe en un cuadro. |
| Portal Angular | Angular |
| Git & GitHub | Git |
| Power BI | Power BI |
| N8N | Ícono de n8n, sin texto |
| Power Apps | El PNG que ya estaba en `PowerApps/` |
| Power Automate | Power Automate |

`assets/images/logos/CREDITOS.md` detalla el origen y la licencia de cada archivo. Dos son CC BY 4.0 y uno es de Icons8: ambos requieren atribución.

## 3. Cards del equipo

**Grilla.** Antes se usaba `col-md-6 col-lg-4` de Bootstrap. Ahora es CSS grid `repeat(auto-fill, minmax(230px, 1fr))`: se reparte sola según el ancho y las cards de una misma fila tienen el mismo alto.

**Card.**

- Banner de color estable por persona. El tono sale de un hash FNV-1a de su id.
- Avatar superpuesto al banner. Si la foto falla o no existe, se muestran las iniciales.
- Badge con el rol de sistema: Administrador, Desarrollador o Capacitación.
- Se muestran hasta 5 skills. **"+N" es un botón** que despliega el resto y cambia a "Ver menos". Funciona con teclado y usa `aria-expanded`.
- Editar y eliminar son botones redondos en la esquina del banner (solo admin, igual que antes).
- La capacitación (solo admin) ahora es un resumen compacto: porcentaje promedio, número de cursos y una barra, con "Ver detalle por curso" desplegable. Antes la lista completa estiraba las cards de forma dispareja.

**Encabezado.** Agrega un contador de integrantes y un buscador por nombre, cargo o skill, con un estado vacío cuando nada coincide.

**Seguridad.** Antes el `alt` y el `src` del avatar se insertaban sin escapar, lo que permitía inyectar HTML. Ahora todo pasa por `escapeHtml`.

**Estilos.** Los estilos están en `assets/css/portal-team.css`. Se quitaron las reglas antiguas de `.team-card` en `css/dashboard.css` para evitar conflictos.

## 4. Corrección del rol `viewer`

El selector "Permisos de Sistema" del modal de miembro solo ofrecía `dev` y `admin`. Al editar a un usuario `viewer`, el selector quedaba vacío y `saveMember()` guardaba `dev`, con lo que esa persona ganaba acceso aunque solo se le cambiara el cargo.

- Se agregó la opción **"Capacitación (Solo cursos y tareas)" → `viewer`**.
- Al editar, si el selector queda vacío por un rol no listado, ahora se **conserva el rol actual** en vez de cambiarlo a `dev`. Al crear un miembro, el valor por defecto sigue siendo `dev`.

El badge de la card y los permisos salen de `profiles.system_role` en Supabase. Se puede cambiar desde el portal (un admin, con el lápiz de la card) o en Supabase en Table Editor → `profiles`.

## Archivos

| Archivo | Cambio |
|---|---|
| `assets/js/portal-learning.js` | Render del roadmap y logos de los nodos. |
| `assets/css/portal-learning.css` | Estilos del roadmap. |
| `assets/css/portal-team.css` | Nuevo: estilos de la sección Equipo. |
| `assets/images/logos/` | Nuevo: 9 logos y `CREDITOS.md`. |
| `index.html` | Logos de las tarjetas, encabezado y render de Equipo, opción `viewer` y guardado de `systemRole`. Conserva el BOM y los finales de línea CRLF. |
| `css/dashboard.css` | Se quitan las reglas antiguas de las cards del equipo. |
| `tests/rutas-continuar.test.cjs` | Se ajusta a las etapas abiertas por defecto: comprueba que se pueden cerrar y volver a abrir. |

## Cómo levantarlo en local

1. En Windows, si el clone falla por rutas largas, habilitarlas:

   ```powershell
   git config --global core.longpaths true
   ```

2. Servir el portal con el script del repo. El README dice 8080, pero `servidor.py` usa el **3030**. `python -m http.server` no sirve: en Windows entrega los `.js` como `text/plain` y los módulos no cargan.

   ```powershell
   python servidor.py
   ```

3. Compilar el curso N8N. `portales/N8N/dist/` está en `.gitignore` y sin compilarlo ese curso da 404.

   ```powershell
   cd portales/N8N
   $env:PUPPETEER_SKIP_DOWNLOAD = 'true'
   npm ci
   npm run build
   ```

4. Si el navegador guardó en caché una versión anterior, recargar con **Ctrl+Shift+R**.

## Pruebas

Se ejecutaron las 4 suites existentes (52 pruebas) en este equipo, con Playwright instalado fuera del repo y Chrome local:

```powershell
$env:NODE_PATH = '<carpeta con playwright>\node_modules'
node --test tests/java-basico.test.cjs tests/progreso-secciones.test.cjs tests/reproductor-tema.test.cjs tests/rutas-continuar.test.cjs
```

**Resultado: 52 de 52 aprobadas en 10 corridas consecutivas.**

Antes de esas corridas, en 3 ocasiones falló una prueba de Power BI, cada vez una distinta. Las tres veces fue justo después de usar intensivamente otro navegador en la misma máquina, y la prueba pasó al repetirla sola. En el código original de `main` pasaron 4 de 4 corridas. Lo más probable es que sean pruebas sensibles a la carga de la máquina, pero conviene vigilarlas.

**Verificación manual en el navegador:**

- **Ruta:** sin avance y con avance simulado (completo, en curso y sin iniciar), en tema oscuro y claro, a 1366 px, 845 px y 390 px, sin scroll horizontal. Clic en un nodo para abrir el curso.
- **Logos:** los 18 cargan sin errores (9 tarjetas y 9 nodos), en ambos temas.
- **Equipo:** con datos ficticios inyectados solo en el navegador (sin sesión no hay datos de equipo). Se probaron la vista admin y dev, el avatar roto con iniciales, un miembro sin foto ni cargo, "+N" con "Ver menos", el buscador con y sin resultados, el detalle de progreso, ambos temas y 390 px.
- **Rol `viewer`:** con Supabase reemplazado por funciones que solo capturan los datos. Editar a un `viewer` mantiene `viewer`, y un rol desconocido se conserva.

**No verificado:** el flujo con un usuario real de Supabase y los datos reales del equipo.

## Pendientes recomendados

Estos puntos surgieron durante la revisión. Ninguno se abordó en esta rama.

1. **Permisos en Supabase (RLS).** Los roles hoy solo se aplican en el navegador: `checkPermissions()` oculta elementos con CSS. Hay que verificar que RLS impida a un usuario cambiar su propio `system_role`, que solo un admin escriba proyectos y tareas, y que cada usuario solo escriba sus filas de `course_progress`. En el repo no hay SQL ni políticas para revisarlo.
2. **XSS almacenado.** Quedan unas 10 interpolaciones sin `escapeHtml` con nombres de proyectos, tareas, clientes y miembros en `index.html`. Un nombre malicioso se ejecutaría en el navegador de otro usuario.
3. **El cambio de contraseña desde Perfil no funciona.** `updateProfileAndAuth()` retorna después de actualizar el perfil y el formulario siempre envía `id` y `skills`, así que la nueva contraseña nunca se aplica (ya se mencionaba en `GESSOF_HANDOFF_CODEX.md`).
4. **Progreso por usuario.** Las claves de avance en localStorage son las mismas para todos los usuarios de un navegador, y se suben a Supabase con el `id` de quien esté conectado. El avance tampoco se descarga al iniciar sesión en otro equipo.
5. **Limpieza del repo.** Hay unos 11.600 archivos y unos 490 MB, de los cuales cerca de 420 MB son copias: `Nueva carpeta (9)/`, `PortalPrincipal_Produccion/`, `css/Nueva carpeta (4)` y `(5)`, y `java-springboot/`, `java-basico/` y `apigee/` repetidos en la raíz y en `portales/`. Antes de borrar hay que confirmar cuáles son de verdad duplicados. También conviene un `package.json` con scripts de prueba y de build de N8N, y un CI que corra las pruebas.
6. **Modularizar `index.html`.** Tiene 4.300 líneas, con un script inline de unas 2.460 líneas y 59 `onclick` inline. Separarlo por sección facilita las pruebas y permite activar una CSP.
