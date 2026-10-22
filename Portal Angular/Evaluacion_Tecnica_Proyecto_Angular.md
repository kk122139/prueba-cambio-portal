# Evaluación Técnica — Proyecto Final Angular

**GESSOF Ltda.** — Soluciones Tecnológicas y Talento Especializado

**Curso:** Angular de Cero a Experto | Fernando Herrera  
**Contenido cubierto hasta:** Sección 7

---

## Descripción General

Como evaluación técnica del curso *Angular de Cero a Experto*, el estudiante deberá desarrollar una aplicación web funcional con Angular que consuma una API pública de su elección. Todos los requisitos del proyecto están basados exclusivamente en el contenido visto hasta la Sección 8 del curso. No se evaluará ningún concepto que no haya sido abordado en clases.

---

## Objetivo

Demostrar que el estudiante es capaz de construir una aplicación Angular desde cero, tomar decisiones técnicas fundamentadas, consumir datos reales desde una API, y estructurar el código de forma ordenada y profesional usando únicamente las herramientas y patrones enseñados en el curso hasta la Sección 8.

---

## Requisitos Técnicos Obligatorios

### 1. Proyecto creado correctamente con Angular CLI
> *Sección 4 — Primeros pasos en Angular*

El proyecto debe estar generado con `ng new`, ejecutarse sin errores con `ng serve`, y usar la estructura moderna de Angular.

---

### 2. TypeScript bien aplicado: interfaces y tipado
> *Sección 3 — Bases de TypeScript*

Los datos que llegan desde la API deben estar tipados con al menos una interface propia. No se acepta el uso de `any` para representar la respuesta de la API. Se valorará el uso de tipos union, propiedades opcionales y funciones con tipos de retorno declarados.

---

### 3. Componentes standalone con template y lógica separada
> *Sección 4 — Primeros pasos en Angular*

La aplicación debe tener al menos dos componentes distintos. Cada componente debe tener su archivo `.ts` con la lógica y su archivo `.html` con el template. No se aceptan componentes con toda la lógica mezclada en el template.

---

### 4. Uso de Signals para el estado reactivo
> *Sección 4 — Señales en Angular*

Las variables que cambian en tiempo de ejecución (resultados de búsqueda, estado de carga, errores) deben declararse como `signal()`. Los valores derivados deben usar `computed()`. No se acepta el uso de variables planas sin reactividad para estado que cambia.

---

### 5. Control de flujo en templates con @if y @for
> *Sección 4 — Control de flujo moderno*

El template debe usar `@if` para mostrar u ocultar secciones según el estado (carga, error, sin resultados) y `@for` para renderizar listas de datos provenientes de la API. No se acepta el uso de `*ngIf` ni `*ngFor`.

---

### 6. Comunicación entre componentes con input() y output()
> *Sección 5 — Comunicación de componentes*

Al menos un componente hijo debe recibir datos desde el componente padre usando `input()`. Si el hijo necesita notificar algo al padre (por ejemplo, un clic o una selección), debe hacerlo mediante `output()` y `emit()`.

---

### 7. Servicio con @Injectable para la lógica de negocio
> *Sección 5 — Servicios en Angular*

Toda la comunicación con la API y la lógica de negocio debe estar en un servicio separado, decorado con `@Injectable({ providedIn: 'root' })`. Los componentes no deben hacer peticiones HTTP directamente: solo consumen el servicio.

---

### 8. Consumo de API externa con HttpClient
> *Sección 7 — GifsApp: Comunicación HTTP*

La aplicación debe conectarse a una API pública usando `HttpClient`. El proveedor `provideHttpClient(withFetch())` debe estar registrado en `app.config.ts`. El servicio debe usar el método `http.get<T>()` con el tipo correspondiente. La URL base de la API debe estar declarada como propiedad del servicio, no hardcodeada en cada llamada.

---

### 9. Transformación de la respuesta de la API con un Mapper
> *Sección 7 — GifsApp: Mapper / Patrón DTO*

La respuesta cruda de la API no debe usarse directamente en los componentes. El servicio debe incluir una función o clase Mapper que transforme los datos recibidos en una interfaz propia de la aplicación. Esto separa la estructura interna del proyecto de los cambios que pueda tener la API externa.

---

### 10. Manejo de estados: cargando y error
> *Sección 7 — GifsApp: estados de la petición*

La aplicación debe mostrar feedback visual al usuario durante la carga (`isLoading`) y en caso de error (`hasError` o similar). Estos estados deben manejarse como `signal()` en el servicio y reflejarse en el template con `@if`.

---

## Requisitos Opcionales (pero recomendados)

Los siguientes elementos no son obligatorios, pero fueron vistos en el curso antes de la Sección 8 y suman a la evaluación:

- Uso de `effect()` para persistir datos en `localStorage` *(Sección 5)*
- Uso de `@for` con `track` correctamente definido *(Sección 4)*
- Uso de Tailwind CSS o daisyUI para estilos *(Secciones 6 y 7 — GifsApp)*
- Declarar la URL de la API como variable de entorno en `environments/` *(buena práctica mencionada en S7)*

---

## Entregables

- Presentación breve (5 a 10 minutos) donde el estudiante recorra la app y explique: el servicio, el Mapper y cómo se usan los signals.

---

