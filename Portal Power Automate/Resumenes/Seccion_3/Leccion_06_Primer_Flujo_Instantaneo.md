# 06. Primer Flujo - Flujos Instantáneos

## ¿Qué se aprende en esta lección?

Crearás tu primer flujo de nube de tipo instantáneo (manual), aprenderás cómo funciona la interfaz del diseñador, cómo crear acciones, variables y cómo ejecutar tu primer flujo.

## Puntos clave explicados

* **Tipos de flujos de nube**
  - Automáticos: desencadenados por eventos externos
  - Instantáneos: ejecutados manualmente
  - Programados: ejecutados a intervalos específicos
  - Describe para diseñar: con ayuda de IA

* **Flujos instantáneos (manuales)**
  - Se ejecutan manualmente
  - No se desencadenan automáticamente
  - Usuario activa el flujo proactivamente
  - Ejemplo: botón que ejecuta acciones

* **Creación del primer flujo**
  - Nuevo flujo → Selecciona tipo instantáneo
  - Dale un nombre
  - Puedes omitir desencadenador ahora
  - Lo decidiré luego si lo prefieres

* **Desencadenador manual**
  - "Trigger manual" o flujo manual
  - Usuario lo activa proactivamente
  - Permite añadir parámetros de entrada
  - Parámetros que usuario informa al ejecutar

* **Parámetros de entrada**
  - Se añaden al desencadenador
  - Permiten que usuario informe valores
  - Ejemplo: parámetro "nombre" de tipo texto
  - Ejemplo: parámetro "edad" de tipo número
  - Esos valores se usan durante el flujo

* **Inicializar variables**
  - Es una acción muy importante
  - Crea un contenedor para almacenar datos
  - Tipo entero para números sin decimales
  - Tipo texto (String) para texto
  - Se pueden inicializar sin valor inicial

* **Asignar valores a variables**
  - Después de inicializar, asigna valores
  - Puedes asignar parámetros de entrada
  - Puedes asignar salida de acciones previas
  - Los valores dinámicos se seleccionan con icono especial

* **Valores dinámicos**
  - Se obtienen de acciones previas
  - Icono especial para valores dinámicos
  - Todas las acciones generan salida
  - Esa salida se puede usar en acciones posteriores
  - Es fundamental entender este concepto

* **Navegación del lienzo**
  - Click y arrastrar para mover canvas
  - Zoom disponible para cambiar escala
  - Muchas acciones requieren capacidad de mover
  - Con condicionales lo agradecerás

* **Nomenclatura de acciones**
  - Todas las acciones tienen nombre por defecto
  - Muy importante cambiar a nombres reconocibles
  - Facilita encontrar propiedades después
  - Nuevo diseñador mejora mucho esto
  - Agrupa por tipo de acción
  - Antiguo diseñador era más complicado

* **Interfaz del diseñador**
  - Botones para agregar acciones
  - Opción "+" en lado izquierdo
  - Muestra opciones de acciones disponibles
  - Cada acción tiene configuraciones propias
  - Contexto dinámico según la acción

* **Estructura básica del flujo**
  - Siempre necesita trigger/desencadenador
  - Siempre necesita al menos una acción
  - Puede tener múltiples variables
  - Variables deben inicializarse y asignarse
  - Orden de ejecución es importante

* **Cómo ejecutar el flujo**
  - Botón de prueba en la parte superior
  - Selecciona "Ejecutar manualmente"
  - Rellena los parámetros de entrada
  - Ejecuta el flujo
  - Verás la ejecución paso a paso
  - Puedes ver output de cada acción
  - Puedes expandir acciones para ver detalles

* **Análisis de ejecución**
  - Muestra tiempo de cada acción
  - Indica si fue exitosa
  - Muestra input/output de cada acción
  - Puedes expandir para ver detalles
  - Input: datos que entran a la acción
  - Output: datos que salen de la acción

## Ejemplo sencillo

Creas flujo manual con parámetros entrada "nombre" y "edad". Inicializas variables. Asignas parámetros a variables. Ejecutas manualmente, ingresas valores (Juan, 30). El flujo almacena los valores en variables y completa exitosamente.

## Funciones, palabras clave o elementos importantes

* **Flujo instantáneo**
  - Flujo ejecutado manualmente

* **Desencadenador manual**
  - Trigger que el usuario activa

* **Parámetro de entrada**
  - Dato que el usuario proporciona al ejecutar

* **Inicializar variable**
  - Crear contenedor para almacenar dato

* **Asignar valor**
  - Poner un valor en una variable

* **Valor dinámico**
  - Dato obtenido de acción previa

* **Lienzo**
  - Área donde diseñas el flujo

* **Acción**
  - Tarea que realiza el flujo

* **Trigger**
  - Desencadenador del flujo

* **Ejecución**
  - Corrida del flujo

* **Output**
  - Resultado que genera una acción

## Resumen final en pocas palabras

Flujo instantáneo se ejecuta manualmente. Se crea con un trigger manual y al menos una acción. Puedes parámetros de entrada que el usuario proporciona. Las variables almacenan datos. Los valores dinámicos conectan acciones. La interfaz permite diseñar visualmente sin código.
