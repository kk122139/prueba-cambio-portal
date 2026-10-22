#  PROJECT_RULES.md
## Portal de Aprendizaje Github

---

## 1. Idioma y enfoque general

- Todo el contenido del proyecto debe estar **100% en español**.
- El lenguaje debe ser:
  - Claro
  - Didactico
  - Pensado para personas **sin conocimientos previos**
  - Sin exceso de tecnicismos innecesarios

---

## 2. Fuente del contenido

- Todos los videos, transcripciones (SRT) y materiales estan **alojados en Google Drive**.
- El contenido se organiza en **8 secciones** del curso.
- Duracion total aproximada: **12 horas de video**.

---

## 3. Estructura del curso en Drive

Cada seccion del curso contiene archivos con el siguiente patron:

NN.video_nombre.mp4
NN.video_nombre.srt
NN.X_material_descarga.html
NN.X_imagen_referencia.jpg
NN.entre otros


Donde:
- `NN` corresponde al numero del video dentro de la seccion, siempre de dos digitos, partiendo en cero entre el 1 -9
- Todos los archivos que comienzan con el mismo numero pertenecen al **mismo video**
- El `.mp4` se usa para reproduccion
- El `.srt` se usa **exclusivamente para generar el resumen**
- El resto de archivos son **material de apoyo** y deben mostrarse como:
  - enlaces
  - recursos descargables
  - vistas embebidas si son HTML
  
- Archivo Drive.txt contiene todo la informacion de drive para poder acceder a ellos.
- Estrucutra del archivo:
   Numero de seccion
   Nombre de la seccion
   Nombre de archivo
   Id de google drive 
   Tipo de archivo
- Separado por punto y coma (;)

---

## 4. Estructura del proyecto web

- Existe un portal llamado Angular dentro de la carpeta, donde se debe analizar el archivo `index.html` base que **debe respetarse visual y estructuralmente**.
- El proyecto debe ser **modular**, evitando:
  - un solo HTML gigante
  - logica mezclada con contenido
- Separacion obligatoria:
  - HTML (estructura)
  - CSS (estilos)
  - JavaScript (logica) separada por seccion
  - Datos / configuracion

---

## 5. Secciones del portal

El sitio tiene 5 secciones principales:

### 5.1 Inicio
Debe mostrar:
- Resumen general del curso
- Objetivos de aprendizaje
- El siguiente contenido textual debe incluirse y respetarse:

Lo que aprenderás
Aprende Git y GitHub desde cero. Realiza commits, maneja ramas y colabora en proyectos con facilidad. Conviértete en un experto en control de versiones.
Domina Git y GitHub para tus proyectos académicos. Aplica buenas prácticas de control de versiones y colabora eficazmente en trabajos de equipo.
Gestiona tus proyectos personales con Git y GitHub. Mantén un historial claro, usa GitHub Pages y automatiza tareas repetitivas.
Facilita la colaboración en tu startup. Gestiona pull requests, protege ramas y usa GitHub Issues para un seguimiento eficiente del proyecto.
Integra Git y GitHub en el desarrollo empresarial. Automatiza despliegues, gestiona permisos y asegura el cumplimiento de normativas.
Gestiona proyectos de clientes con eficiencia. Colabora con equipos remotos, documenta y organiza tus repositorios con profesionalismo.
Contribuye a proyectos open source. Maneja forks, pull requests y colabora con otros desarrolladores, mejorando tus habilidades y ampliando tu red.
Gestiona configuraciones y scripts con Git. Colabora en la gestión de infraestructura, documenta y versiona configuraciones críticas de sistemas.
Integra Git y GitHub en el desarrollo web. Gestiona ramas para distintos entornos, despliega aplicaciones y colabora con diseñadores y desarrolladores.
Explora Git y GitHub para cualquier proyecto. Contribuye a open source, mantén un portafolio organizado y conecta con la comunidad global.
Mejora la gestión de código en proyectos móviles. Sincroniza cambios en dispositivos, colabora con otros desarrolladores y mantén un flujo de trabajo eficiente
Usa Git y GitHub para mejorar la gestión de proyectos. Facilita la colaboración, realiza seguimiento del progreso y alinea a tu equipo de desarrollo.


---

### 5.2 Herramientas
- Debe listar todas las herramientas necesarias para el curso.
- Cada herramienta debe incluir:
  - Nombre
  - Descripcion breve
  - **Link oficial actualizado a la fecha**
- Es obligatorio buscar los links en internet (fuentes oficiales). 

---

### 5.3 Curso (seccion principal)

- Cada seccion del curso debe mostrarse de forma independiente.
- Cada seccion debe tener:
	- Un carrusel de videos
	- Un carrusel por seccion (no uno global)
- El carrusel debe venir siempre corralativamente con todas las clases correspondiente, no saltar ningun numero, solo en caso que no
haya material correspondiente.
Por ejemplo: si una leccion no tiene asociando un video en mp4, solo debe ir el material descargable o el html que corresponda, segun el numero de clase.
	
### 5.4 Evaluacion 
Se requiere generar una evaluacion en base a preguntas con alternativas.

Fuente de preguntas:
 - Utilizar todas las preguntas y respuestas contenidas en el archivo:
   Resumenes/Evaluacion_Git_GitHub.md

La evaluación debe incluir todas las preguntas del archivo (no seleccionar solo algunas).

-Al entrar se mostra un mensaje con los resultados anteriores (en caso de haber rendido la prueba) y la opcion de iniciar la evaluacion.
Al presionar el botón, iniciar el cuestionario.

Aleatoriedad requerida:
Orden de preguntas

- Las preguntas deben mostrarse en orden aleatorio cada vez que se inicia el examen.
- Si el usuario repite la evaluación, el orden debe ser diferente.

Orden de alternativas (REQUERIMIENTO IMPORTANTE)

NO quiero que cambie el orden visual de A, B, C, D.
Quiero:
Mantener siempre el orden visual:
A
B
C
D

Pero:
El contenido de cada alternativa debe asignarse aleatoriamente.
Es decir, la respuesta correcta puede estar en A en un intento y en B en otro.
Lo que cambia es el texto asignado a cada letra, no el orden de las letras.

Ejemplo:

Pregunta:
En un bucle while, ¿cuándo se evalúa la condición?

Intento 1:
A: Antes de ejecutar el código cada vez (correcta)
B: ...
C: ...
D: ...

Intento 2:
A: ...
B: Antes de ejecutar el código cada vez (correcta)
C: ...
D: ...

El orden A-B-C-D debe mantenerse fijo visualmente, pero el contenido debe variar aleatoriamente en cada intento.


Comportamiento durante la evaluación:

- NO mostrar si la respuesta es correcta o incorrecta al momento de seleccionarla.
- NO dar retroalimentación inmediata.
- El usuario debe completar toda la evaluación primero.

Resultados finales:

Al finalizar el cuestionario:

- Mostrar un botón: “Ver Resultados”

Al presionarlo, mostrar:

- Puntaje obtenido
- Qué preguntas fueron correctas
- Qué preguntas fueron incorrectas
- Explicación completa de cada pregunta

Formato obligatorio de explicación

La explicación debe mostrarse EXACTAMENTE con el siguiente patrón (tal como aparece en el archivo .md):

*EXPLICACIÓN:*
- ? *b) es CORRECTA* porque en el curso (Lección 2) se explica que "JDK es el compilador de Java: Es un software que convierte el código que escribimos en instrucciones que la computadora puede ejecutar."
- ? *a) es FALSA* porque el JDK no es un editor de texto. El editor es el IDE Apache NetBeans.
- ? *c) es FALSA* porque el JDK no es una librería, es el Kit de Desarrollo de Java completo.
- ? *d) es FALSA* porque el JDK no es un navegador, es una herramienta de desarrollo.

Requisitos:

- Mostrar explicación completa.
- Respetar emojis.
- Respetar formato en negrita.
- Respetar estructura textual exacta.
- No resumir explicaciones.
- No reinterpretar el contenido.
- Mostrarlo tal como está en el archivo .md.

Persistencia y seguimiento de intentos

- Se requiere persistencia de resultados.
- Si el usuario realiza la evaluación más de una vez:
- Debe poder visualizar:
	- Número total de intentos realizados.
	- Puntaje obtenido en cada intento.
	- Último puntaje obtenido.


Resumen funcional esperado

El componente Evaluación debe:
- Cargar preguntas desde archivo .md.
- Mostrar pantalla introductoria.
- Iniciar cuestionario con preguntas aleatorias.
- Reordenar contenido de alternativas manteniendo A-B-C-D.
- No mostrar respuestas hasta el final.
- Mostrar resultados con explicaciones completas.
- Guardar intentos y puntajes con persistencia.
- Permitir ver historial de intentos.
 
### 5.5 Glosario 
desde el archivo Resumenes/Glosario_Git_GitHub.md, se debe tomar cada componente incluido en este y ser mostrado en forma de tarjetas dentro
del componente, respetando el formato, colores y distribucion con respecto a los demas portales en la misma seccion.

---

## 6. Videos y resumenes

Para cada video:

- El video debe poder reproducirse desde Google Drive, con el link adjunto en documento Drive.txt
- Debe mostrarse un **resumen asociado al video**.
- El resumen debe:
	- Ser agradable a la vistas
	- No incluir solo texto
	- Separar los puntos exactamente como viene dado cada Resumen
	- Los resumenes deben ser tomados independientemente de cada Archivo
	- Los resumenes se encuentran en la carpeta Resumenes/Seccion_XX, siendo XX el numero de seccion (01 al 08)
	- Dentro de cada seccion esta los resumenes por video con sus respectivos nombres.
	- La seccion 08 solamente corresponde al cierre del curso, no tiene Resumen.

---

## 7. Material de apoyo

- Todo material adicional del mismo numero del video debe mostrarse:
  - como enlaces
  - como recursos embebidos si corresponde
- No se debe ignorar ningun archivo de apoyo.
- Si solo existe material y no hay video asociado, agregarlo al carrusel en el orden que corresponde pudiendo descargar el material o acceder al enlace html.

---

## 8. Principios de desarrollo

- Codigo limpio
- Modularidad
- Reutilizacion de componentes
- Escalabilidad del proyecto
- Facilidad de mantenimiento

---

## 9. Restricciones importantes

- No asumir datos inexistentes
- No inventar contenido fuera del Drive
- No mezclar secciones
- No romper la estructura base del `index.html`
- No generar soluciones monoloticas
- Mantener el mismo diseño, tanto en colores, letras y estrucutra de los demas portales.
---

## 10. Regla de oro

Si existe duda:
**priorizar claridad, modularidad y experiencia de aprendizaje**
Todo forma parte de un mismo portal gigante con muchos cursos, es importante mantener el tipografia, estilos y funcionalidades,
sobre todo a la hora de ver videos, abrir enlaces html o buscar dentro del gloasario. mantener misma estrucutra.
