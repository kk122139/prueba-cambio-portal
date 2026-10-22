# 📚 GLOSARIO COMPLETO - POWER AUTOMATE

**Referencia exhaustiva de conceptos, funciones y términos del curso completo**

---

## 🔍 NAVEGACIÓN RÁPIDA

- [Conceptos Fundamentales](#conceptos-fundamentales)
- [Tipos de Flujos](#tipos-de-flujos)
- [Controles y Lógica](#controles-y-lógica)
- [Variables y Datos](#variables-y-datos)
- [Funciones de Texto](#funciones-de-texto)
- [Funciones de Array](#funciones-de-array)
- [Funciones de Fecha](#funciones-de-fecha)
- [Funciones Matemáticas](#funciones-matemáticas)
- [Funciones Condicionales](#funciones-condicionales)
- [Acciones Comunes](#acciones-comunes)
- [Email y Notificaciones](#email-y-notificaciones)
- [SharePoint y Excel](#sharepoint-y-excel)
- [Flujos de Aprobación](#flujos-de-aprobación)
- [Integración y Conectores](#integración-y-conectores)
- [Gestión de Errores](#gestión-de-errores)
- [Soluciones y Despliegue](#soluciones-y-despliegue)
- [Variables de Entorno](#variables-de-entorno)
- [Azure DevOps](#azure-devops)
- [Conceptos Avanzados](#conceptos-avanzados)
- [Buenas Prácticas](#buenas-prácticas)
- [Herramientas y Plataformas](#herramientas-y-plataformas)
- [Seguridad y Permisos](#seguridad-y-permisos)
- [Siglas y Acrónimos](#siglas-y-acrónimos)

---

## CONCEPTOS FUNDAMENTALES

**Automatización**  
Proceso que ejecuta tareas repetitivas sin intervención manual. En Power Automate: flujos que procesan datos automáticamente.

**Flujo (Flow)**  
Proceso automatizado en Power Automate. Secuencia lógica de acciones que se ejecuta cuando ocurre un evento o de forma programada.

**Trigger (Disparo)**  
Evento que inicia la ejecución de un flujo. Ejemplos: correo recibido, archivo creado, botón presionado.

**Acción**  
Paso que ejecuta un flujo. Procesa datos, envía notificaciones, actualiza información.

**Cloud Flow**  
Flujo ejecutado en la nube de Microsoft. Característica principal de Power Automate.

**Entorno**  
Espacio aislado en Power Platform. Típicamente: Desarrollo, Test, Producción. Cada entorno tiene su propia configuración.

**Solución**  
Contenedor de componentes (flujos, tablas, aplicaciones) que se transporta entre entornos.

**Entidad**  
Tabla de datos en Dataverse. Estructura para almacenar información. Ejemplo: Cuentas, Contactos, Pedidos.

**Dataverse**  
Base de datos de Power Platform. Almacena datos de aplicaciones. Relacionada con Microsoft Dynamics 365.

**Componente**  
Elemento dentro de una solución. Puede ser flujo, tabla, aplicación, etc.

---

## TIPOS DE FLUJOS

**Flujo Instantáneo (Instant Cloud Flow)**  
Se ejecuta bajo demanda. Usuario dispara con botón o acción. Sin esperar eventos. Respuesta inmediata.

**Flujo Programado (Scheduled Cloud Flow)**  
Se ejecuta en horario específico. Frecuencia: diaria, semanal, mensual. Ideal para tareas rutinarias y mantenimiento.

**Flujo Automático (Automated Cloud Flow)**  
Se ejecuta cuando ocurre evento. Ejemplo: email recibido, archivo creado. Responde a triggers automáticamente.

**Flujo de Aprobación**  
Tipo especial de flujo. Envía solicitud a aprobador. Espera respuesta. Continúa según resultado.

**Flujo Secundario (Child Flow)**  
Flujo llamado por otro flujo. Modular y reutilizable. Recibe inputs, retorna outputs. Mejora modularidad.

**Flujo Desatendido**  
Se ejecuta sin intervención humana. En background. Procesa datos automáticamente.

**Flujo Presencial**  
Requiere intervención humana. Usuario dispara o aprueba. Interactivo.

---

## CONTROLES Y LÓGICA

**Condición (Condition)**  
Control de decisión. Bifurcación: si se cumple (true) o no se cumple (false). Rama principal y alternativa.

**Bucle (Loop)**  
Repetición de pasos. Itera sobre colección de elementos. Dos tipos principales: Do-Until y Apply to each.

**Do-Until Loop**  
Repite pasos hasta cumplir condición. Punto de ruptura. Evita iteraciones infinitas.

**Apply to Each**  
Itera sobre array/colección. Ejecuta pasos para cada elemento. Uno por uno.

**Switch (Selector)**  
Control multi-opción. Evalúa una expresión. Múltiples casos (cases). Rama por defecto (default).

**Scope (Alcance)**  
Contenedor colapsable de pasos. Organiza visualmente. Facilita gestión de errores.

**Terminación (Terminate)**  
Detiene ejecución de flujo. Estados: Succeeded, Failed, Cancelled. Control de salida explícito.

**Condiciones Complejas**  
Combinación de AND/OR. Múltiples criterios. Lógica booleana avanzada.

---

## VARIABLES Y DATOS

**Variable**  
Contenedor de valor que persiste en flujo. Tipos: string, integer, float, boolean, object, array.

**Inicializar Variable**  
Crear variable en inicio de flujo. Asignar tipo y valor inicial. Primera acción típicamente.

**Expresión**  
Fórmula que calcula o transforma datos. Acceso con icono fx. Funciones matemáticas, texto, fechas.

**Datos Dinámicos (Dynamic Content)**  
Valores generados durante ejecución. Outputs de pasos anteriores. Se reutilizan en pasos posteriores.

**JSON (JavaScript Object Notation)**  
Formato de datos estándar. Pares nombre-valor. Estructura jerárquica. Usado en Power Automate.

**Parse JSON**  
Acción en Data Operations. Convierte string JSON a objeto. Crea esquema. Acceso a propiedades.

**Esquema (Schema)**  
Definición de estructura JSON. Especifica tipos y nombres de propiedades. Generado automáticamente.

**Array (Matriz)**  
Colección de elementos. Indexada (posiciones 0, 1, 2...). Se usa con funciones como split, first, last.

**Objeto (Object)**  
Estructura de datos complejos. Propiedades nombradas. Se usa con Parse JSON.

**Conexión**  
Autenticación a servicio externo. A nivel de entorno. No viaja entre entornos. Credenciales seguras.

**Referencia a Conexión**  
Puntero a conexión. En soluciones. No es conexión misma. Se mapea en cada entorno.

---

## FUNCIONES DE TEXTO

**Trim**  
Elimina espacios en blanco al inicio y final de texto.  
`trim(texto)`

**TrimStart**  
Elimina espacios solo al inicio.  
`trimStart(texto)`

**TrimEnd**  
Elimina espacios solo al final.  
`trimEnd(texto)`

**Split**  
Divide texto en array usando separador.  
`split(texto, separador)` → Retorna array

**Join**  
Une elementos de array en texto con separador.  
`join(array, separador)` → Retorna string

**Concat**  
Concatena dos o más strings. Une textos.  
`concat(str1, str2, ...)`

**toLower**  
Convierte texto a minúsculas.  
`toLower(texto)`

**toUpper**  
Convierte texto a mayúsculas.  
`toUpper(texto)`

**Length (String)**  
Cuenta caracteres en string.  
`length(texto)`

**Substring**  
Extrae parte de string.  
`substring(texto, inicio, largo)`

**Contains**  
Verifica si string contiene substring.  
`contains(texto, subcadena)` → Retorna boolean

**StartsWith**  
Verifica si string comienza con texto.  
`startsWith(texto, prefix)` → Retorna boolean

**EndsWith**  
Verifica si string termina con texto.  
`endsWith(texto, suffix)` → Retorna boolean

**Replace**  
Reemplaza texto.  
`replace(texto, buscar, reemplazar)`

---

## FUNCIONES DE ARRAY

**First**  
Extrae primer elemento de array.  
`first(array)` → Retorna elemento

**Last**  
Extrae último elemento de array.  
`last(array)` → Retorna elemento

**Take**  
Obtiene primeros N elementos de array.  
`take(array, cantidad)` → Retorna nuevo array

**Skip**  
Salta primeros N elementos.  
`skip(array, cantidad)` → Retorna resto

**Length (Array)**  
Cuenta elementos en array.  
`length(array)` → Retorna número entero

**Filter**  
Filtra array según condición. Selecciona elementos que cumplen criterio.  
`filter(array, condición)`

**Map**  
Transforma cada elemento de array. Aplica función a cada elemento.  
`map(array, función)`

**Índice**  
Posición en array (0-basado). First = índice 0. Last = índice length-1.

**Paginación**  
Técnica: `skip(array, (página-1)*tamaño), take(tamaño)`. Obtener página específica.

---

## FUNCIONES DE FECHA

**UtcNow**  
Retorna fecha y hora actual en UTC.  
`utcNow()` → Formato ISO 8601

**AddDays**  
Suma días a una fecha.  
`addDays(fecha, días)` → Retorna nueva fecha

**AddHours**  
Suma horas a una fecha.  
`addHours(fecha, horas)`

**AddMinutes**  
Suma minutos a una fecha.  
`addMinutes(fecha, minutos)`

**FormatDateTime**  
Formatea fecha según patrón.  
`formatDateTime(fecha, 'formato')` → Ejemplo: 'yyyy-MM-dd'

**DayOfWeek**  
Retorna día de la semana.  
`dayOfWeek(fecha)` → Retorna 0-6 (domingo-sábado)

**DayOfMonth**  
Retorna día del mes.  
`dayOfMonth(fecha)`

**Month**  
Retorna mes (1-12).  
`month(fecha)`

**Year**  
Retorna año.  
`year(fecha)`

**DaysBetween**  
Calcula días entre dos fechas.  
`daysBetween(fecha1, fecha2)`

**DateDiff**  
Diferencia entre fechas.  
`dateDiff(fecha1, fecha2, 'día')` → Requiere unidad

---

## FUNCIONES MATEMÁTICAS

**Add**  
Suma dos números.  
`add(num1, num2)` → Retorna suma

**Sub**  
Resta dos números.  
`sub(num1, num2)` → Retorna diferencia

**Mul**  
Multiplica dos números.  
`mul(num1, num2)` → Retorna producto

**Div**  
Divide dos números.  
`div(num1, num2)` → Retorna cociente

**Mod**  
Resto de división.  
`mod(num1, num2)` → Retorna residuo

**Abs**  
Valor absoluto.  
`abs(número)` → Retorna valor positivo

**Max**  
Número máximo de colección.  
`max(colección)` → Retorna máximo

**Min**  
Número mínimo de colección.  
`min(colección)` → Retorna mínimo

**Round**  
Redondea número.  
`round(número, decimales)` → Retorna redondeado

**Floor**  
Redondea hacia abajo.  
`floor(número)`

**Ceiling**  
Redondea hacia arriba.  
`ceiling(número)`

---

## FUNCIONES CONDICIONALES

**If**  
Condicional ternario.  
`if(condición, valor_si_verdadero, valor_si_falso)`

**Equals**  
Verifica igualdad.  
`equals(valor1, valor2)` → Retorna boolean

**And**  
Operador lógico AND. Ambas condiciones deben ser verdaderas.  
`and(cond1, cond2)`

**Or**  
Operador lógico OR. Una o ambas condiciones verdaderas.  
`or(cond1, cond2)`

**Not**  
Operador lógico NOT. Invierte boolean.  
`not(condición)`

**Greater**  
Mayor que.  
`greater(valor1, valor2)` → Retorna boolean

**GreaterOrEquals**  
Mayor o igual que.  
`greaterOrEquals(valor1, valor2)`

**Less**  
Menor que.  
`less(valor1, valor2)`

**LessOrEquals**  
Menor o igual que.  
`lessOrEquals(valor1, valor2)`

---

## ACCIONES COMUNES

**Compose**  
Transforma datos temporalmente. Sin crear variable. Para concatenar, formatear fechas, etc.

**Data Operations - Select**  
Transforma array. Mapea elementos a nueva estructura. Retorna array transformado.

**Filter Array**  
Filtra array según condición. Retorna elementos que cumplen criterio.

**Create HTML Table**  
Crea tabla HTML de array. Para mostrar datos formateados. Útil en emails.

**Create CSV Table**  
Crea tabla CSV de array. Formato delimitado por comas. Exportable.

**Parse JSON**  
Convierte string JSON a objeto. Genera esquema automáticamente. Permite acceso a propiedades.

**Initialize Variable**  
Crea variable. Tipo y valor inicial. Primera acción típicamente.

**Set Variable**  
Asigna nuevo valor a variable. Actualiza variable existente.

**Append to Array Variable**  
Añade elemento a array variable. Crece la colección.

**Increment Variable**  
Suma 1 a variable numérica. Contador.

**Decrement Variable**  
Resta 1 a variable numérica.

**Delay**  
Pausa ejecución. Especificar duración (segundos, minutos, horas).

---

## EMAIL Y NOTIFICACIONES

**Send an Email (Outlook)**  
Acción para enviar correo. Parámetros: To, Subject, Body. Adjuntos opcionales.

**When Email Arrives**  
Trigger cuando llega email. Configurable: folder, para quién, incluir adjuntos.

**Send Email Notification (Teams)**  
Envía notificación por Teams. Alternativa a email.

**Forward**  
Reenvía email. Mantiene cadena de respuestas.

**Reply**  
Responde email. Mantiene conversación.

**Get Email Details**  
Obtiene información completa de email. Body HTML, adjuntos, etc.

**Get Attachments**  
Extrae adjuntos de email. Acceso a ficheros.

**Cloud Storage - Get File Content**  
Lee contenido de archivo adjunto. Obtiene bytes o texto.

**Outlook - Create Event**  
Crea evento en calendario. Parámetros: título, fecha, hora, asistentes.

---

## SHAREPOINT Y EXCEL

**When a File is Created**  
Trigger de SharePoint. Dispara cuando archivo se crea en carpeta.

**When a File is Modified**  
Trigger de SharePoint. Dispara cuando archivo se modifica.

**Get File Properties**  
Obtiene información de archivo. Nombre, tamaño, fecha modificación.

**Get File Content**  
Lee contenido de archivo. Bytes o texto según tipo.

**Excel Online - List Rows in Table**  
Acción Excel. Lee datos de tabla. Retorna array de filas.

**Excel Online - Add Row**  
Añade fila a tabla Excel. Parámetros: valores columnas.

**Excel Online - Update Row**  
Actualiza fila en tabla. Identifica fila por ID.

**Excel Online - Delete Row**  
Elimina fila de tabla. Por ID.

**Create File (SharePoint)**  
Crea archivo en SharePoint. Contenido y carpeta especificados.

**List Files in Folder**  
Lista archivos en carpeta SharePoint. Retorna array.

**List Folders**  
Lista carpetas en ubicación. Para navegar estructura.

---

## FLUJOS DE APROBACIÓN

**Start and Wait for an Approval**  
Acción de aprobación. Envía solicitud a aprobador. Espera respuesta. Devuelve outcome.

**Approval Type**  
Tipos: Approve/Reject, Approve/Reject/Reassign, Custom Responses.

**Approval Outcomes**  
Respuestas: Approve, Reject, Reassign, Resubmit, Cancel.

**Approval Options**  
Estructura de aprobación. Título, Assigned To, Details, Item Link, Item Link Description.

**Multiple Approvers**  
Aprobaciones secuenciales en cascada. O paralelas (simultáneamente).

**External Approvers**  
Aprobadores fuera de organización. Guest en Microsoft Entra. Requiere UPN especial.

**Aprobadores en Teams**  
Notificaciones en Teams. Aprobación desde Teams client. Histórico integrado.

**Approval Outcome Condition**  
Condición basada en resultado aprobación. Rama true=aprobado, false=rechazado.

---

## INTEGRACIÓN Y CONECTORES

**Conectores**  
Puentes a servicios externos. Outlook, SharePoint, OneDrive, SQL, etc. Cientos disponibles.

**Power Apps Connector**  
Permite que Power Apps dispare flujos. Flujo recibe datos desde app.

**HTTP**  
Conecta a cualquier API REST. GET, POST, PUT, DELETE. Headers y body personalizables.

**Webhook**  
URL que Power Automate proporciona. Servicios externos pueden disparar flujo via webhook.

**Run a Flow**  
Acción que dispara otro flujo. Reutilización modular. Recibe inputs, retorna outputs.

**On a Selected Item**  
Trigger de lista SharePoint. Usuario elige elemento y dispara flujo.

**Approval with Modern Experience**  
Aprobación en interfaz moderna. Mejor UX que versión anterior.

**Recurrence Trigger**  
Trigger de frecuencia. Diaria, semanal, mensual, etc. Hora específica.

**Button Trigger**  
Trigger manual. Usuario presiona botón en Power Automate portal. Dispara flujo.

---

## GESTIÓN DE ERRORES

**Try-Catch Pattern**  
Patrón: Scope para intentar, Scope para errores. Captura y maneja excepciones.

**Configure Run After**  
Ejecuta acción solo si acción anterior falló/tuvo éxito. Configuración: is failed, is succeeded, is skipped.

**Scope for Error Handling**  
Contenedor de acciones. Permite detectar si falla alguna acción interior.

**Error Details**  
Información de error. Message, Code, Type. Para logging y notificación.

**Retry Policy**  
Reintenta acción si falla. Número de intentos y retraso entre intentos.

**Timeout**  
Máximo tiempo para acción. Si excede, falla. Configurable.

**Continue On Error**  
Opción en acciones. Si falla, continúa flujo. No detiene.

**Monitoring and Debugging**  
Ver historial de ejecuciones. Resultados de cada paso. Inputs/outputs para debugging.

---

## SOLUCIONES Y DESPLIEGUE

**Exportar Solución**  
Proceso de empaquetar solución. Genera archivo ZIP. Para llevar a otro entorno.

**Importar Solución**  
Llevar solución a nuevo entorno. Detecta referencias a conexiones. Las crea si no existen.

**Solución Manejada (Managed Solution)**  
Solución empaquetada para distribución. No editable en entorno destino. Ideal para producción.

**Solución No Manejada (Unmanaged Solution)**  
Solución para desarrollo. Completamente editable. Máxima flexibilidad. No recomendada para producción.

**Ciclo de Vida de Desarrollo**  
Fases: Desarrollo (no manejada) → Test (manejada) → Producción (manejada).

**Publicar Cambios**  
Confirma cambios en entorno. Antes de exportar, siempre publicar.

**Validación de Dependencias**  
Verifica que solución tiene todo lo necesario. Avisa si faltan referencias. Paso antes de exportar.

**Historial de Exportaciones**  
Registro de todas exportaciones. Muestra publicador, resultado, versión.

**Versionado**  
Números de versión en soluciones. Para rastrear cambios. Importante para auditoría.

---

## VARIABLES DE ENTORNO

**Variables de Entorno**  
Valores configurables a nivel entorno. No dentro solución. Permiten soluciones manejadas flexibles.

**Crear Variable de Entorno**  
En Power Platform → Variables de entorno. Nombre y tipo.

**Usar Variable de Entorno**  
Flujos referencian la variable. No están dentro solución.

**Configurar por Entorno**  
Desarrollo, Test y Prod pueden tener valores diferentes. Misma solución.

**Ventaja Principal**  
Soluciones manejadas + flexibilidad. Sin poder de edición pero configurable.

**Tipos de Variables**  
Texto, Número, Boolean, Secreto. Según necesidad.

---

## AZURE DEVOPS

**Azure DevOps**  
Plataforma Microsoft para automatización de despliegues. Pipelines, releases, repositorios.

**Pipeline (Build Pipeline)**  
Proceso de compilación y exportación. Toma código/solución, exporta, genera artefacto.

**Release (Release Pipeline)**  
Proceso de despliegue. Toma artefacto, despliega a entornos. Múltiples etapas.

**Etapa (Stage)**  
Un entorno destino. Test, Staging, Producción. Cada etapa ejecuta tareas.

**Artefacto**  
Producto de pipeline. ZIP de solución. Se almacena y pasa a release.

**Service Connection**  
Conexión entre Azure DevOps y Power Platform. Usa identidad (Service Principal). Credenciales centralizadas.

**Identidad (Service Principal)**  
Aplicación usuario no humana. En Microsoft Entra. Para comunicación servicios.

**Application ID (Client ID)**  
ID único de aplicación. Para autenticación. Parte de credenciales.

**Tenant ID**  
ID de organización Microsoft. Para autenticación. Parte de credenciales.

**Client Secret**  
Contraseña de aplicación. Para autenticación. GUARDAR SEGURO. Expira según política.

**Microsoft Entra ID**  
Sistema gestión identidades Microsoft. Antes Azure AD. Maneja autenticación y autorización.

**Permiso API**  
Autorización que identidad tiene. Para acceder Power Platform. Configure en Entra.

**Single Tenant**  
Aplicación para un tenant solo. Vs Multi-Tenant. Típico en empresas.

**Task (Tarea)**  
Paso en pipeline o release. Ejecuta acción. Ejemplo: Copy Files, Publish Artifacts.

**Trigger**  
Evento que inicia pipeline. Cambio en repositorio, programado, manual.

**Build Agent**  
Máquina que ejecuta pipeline. Gratuito: 1 agente, 1800 minutos/mes.

**Repository**  
Almacén de código/configuración. Git típicamente. Para versionado.

**Commit**  
Guardado de cambios en repositorio. Incluye mensaje descriptivo. Dispara pipeline.

**Aprobador**  
Persona autoriza despliegue entre etapas. Gatekeep de calidad.

**Rollback**  
Volver versión anterior. Si despliegue falla o hay problemas.

**Artifact Staging Directory**  
Carpeta temporal donde se prepara artefacto. Luego se publica. Ruta: $(Build.ArtifactStagingDirectory).

**Publish Artifacts**  
Acción en pipeline. Toma ficheros, crea artefacto, almacena en Azure DevOps.

**Copy Files**  
Acción en pipeline. Copia ficheros de una ruta a otra. Típicamente a ArtifactStagingDirectory.

**Power Platform Deploy Action**  
Tarea para desplegar solución. En release. Conecta con Power Platform via Service Connection.

---

## CONCEPTOS AVANZADOS

**Reutilización de Flujos**  
Crear flujos secundarios (child flows). Llamarlos desde flujos principales. Modularidad.

**Historial de Cambios**  
Versiones de soluciones. Draft, Publicada. Restaurar versiones anteriores.

**Historial de Ejecuciones**  
Registro de ejecuciones de flujos. Últimos 28 días. Estados: Succeeded, Failed, Running, Cancelled.

**Debugging**  
Revisión paso a paso. Ver inputs/outputs. Identificar problemas. Historial de ejecuciones.

**Filtros de Historial**  
Por fecha, estado, nombre flujo. Para buscar ejecuciones específicas.

**Descarga de Historial**  
Exportar historial en CSV. Para análisis o auditoría.

**Configuración de Entornos**  
Crear entornos aislados. Admin Center Power Platform. Región importante.

**Región de Entorno**  
Ubicación geográfica. Afecta latencia. Azure DevOps debe estar en misma región.

**Cadena de Transformación**  
Múltiples funciones aplicadas secuencialmente. Resultado de una es entrada de otra.

**Expresión Anidada**  
Funciones dentro de funciones. Ejemplo: trim(toLower(texto)).

**Operador Ternario**  
if(condición, valor_verdadero, valor_falso). Sintaxis condicional en una línea.

**Desacoplamiento**  
Separar responsabilidades. Pipeline exporta, release despliega. Cada uno independiente.

**Consistencia de Despliegues**  
Mismo proceso siempre. Automatización garantiza consistencia. Sin variaciones.

**Trazabilidad**  
Registro de acciones. Quién, cuándo, qué. Para auditoría y accountability.

**Latencia**  
Retraso en comunicación. Importancia de región. Si regiones diferentes, lag mayor.

**Performance**  
Velocidad ejecución. Funciones eficientes. Arrays grandes pueden ralentizar.

---

## BUENAS PRÁCTICAS

**Usar Trim Siempre**  
Con entrada de usuarios. Elimina espacios ocultos. Evita errores de comparación.

**Validación de Datos**  
Verificar antes procesar. No asumir formato correcto. Condicionales para validar.

**Manejo de Errores**  
Try-Catch pattern. Capturar excepciones. Notificar si falla. No dejar flujos rotos.

**Nombres Descriptivos**  
Variables, flujos, pasos con nombres claros. Facilita mantenimiento. Legibilidad.

**Comentarios**  
Documentar lógica compleja. Explicar decisiones. Futuro mantenedor agradecido.

**Modularidad**  
Flujos secundarios para lógica reutilizable. No duplicar código. Más fácil mantener.

**Soluciones Manejadas en Producción**  
Siempre. Nunca no manejadas en prod. Protege integridad. Buena práctica.

**Variables de Entorno para Configuración**  
No hardcodear valores. Usar variables. Facilita cambios y portabilidad.

**Pruebas en Múltiples Entornos**  
Desarrollo → Test → Producción. Cada etapa antes de siguiente. Reduce bugs.

**Monitoreo Continuo**  
Revisar historial ejecuciones. Identificar fallos. Corregir proactivamente.

**Documentación**  
Escribir documentación de flujos. Qué hace, inputs, outputs. Para usuarios y desarrolladores.

**Renovación de Secretos**  
Antes que expiren. Crear nuevos, actualizar en Azure DevOps. Evitar interrupciones.

---

## HERRAMIENTAS Y PLATAFORMAS

**Power Automate**  
Plataforma Microsoft para automatización. Cloud-based. Integración con Microsoft 365 y más.

**Power Platform**  
Suite Microsoft. Incluye Power Apps, Power Automate, Power BI, Power Pages.

**Microsoft Dynamics 365**  
Sistema CRM/ERP. Integrable con Power Automate. Fuente de datos común.

**SharePoint Online**  
Gestión documentos Microsoft. Integración nativa con Power Automate. Triggers y acciones.

**Microsoft Teams**  
Aplicación comunicación. Flujos pueden enviar notificaciones. Aprobaciones en Teams.

**Outlook**  
Email Microsoft. Trigger cuando llega email. Acción para enviar email.

**OneDrive**  
Almacenamiento cloud personal. Integrable con Power Automate.

**Excel Online**  
Hojas de cálculo en nube. Lectura/escritura desde flujos. Tablas especialmente.

**SQL Server**  
Base datos on-premise. Conector Power Automate. Consultas y actualizaciones.

**Azure**  
Nube Microsoft. Aloja Power Platform, Azure DevOps. Región importante.

**GitHub**  
Repositorio de código. Alternativa a Azure DevOps para control versiones. GitHub Actions para automatización.

**APIs REST**  
Estándar de comunicación. HTTP Power Automate conecta a cualquier API REST.

---

## SEGURIDAD Y PERMISOS

**Autenticación**  
Verificar identidad. Usuario/contraseña o OAuth. Requisito para acceso.

**Autorización**  
Qué puede hacer usuario/aplicación. Basada en roles. Granular.

**Roles**  
Conjuntos de permisos. Administrador, Usuario, Lector. Predefinidos o personalizados.

**Seguridad a Nivel de Campo**  
Control acceso a campos específicos. Granular. Requiere configuración.

**Seguridad a Nivel de Fila**  
Control acceso a registros específicos. Por dueño o equipo. Granular.

**Cadena de Custodia**  
Registro de quién accedió qué y cuándo. Auditoría. Importante en compliance.

**Datos Sensibles**  
Información confidencial. Manejar con cuidado. Encriptación en tránsito y en reposo.

**Secreto Seguro**  
Client Secret debe guardarse seguro. No en código. Azure Key Vault típicamente.

---

## SIGLAS Y ACRÓNIMOS

**API** - Application Programming Interface (Interfaz Programación Aplicaciones)

**CI/CD** - Continuous Integration/Continuous Deployment (Integración/Despliegue Continuo)

**CRM** - Customer Relationship Management (Gestión Relaciones Clientes)

**CSV** - Comma-Separated Values (Valores Separados por Comas)

**CRUD** - Create, Read, Update, Delete (Crear, Leer, Actualizar, Eliminar)

**DTO** - Data Transfer Object (Objeto Transferencia Datos)

**ERP** - Enterprise Resource Planning (Planificación Recursos Empresariales)

**HTTP** - HyperText Transfer Protocol (Protocolo Transferencia Hipertexto)

**JWT** - JSON Web Token (Token Web JSON)

**JSON** - JavaScript Object Notation (Notación Objeto JavaScript)

**MFA** - Multi-Factor Authentication (Autenticación Multi-Factor)

**OData** - Open Data Protocol (Protocolo Datos Abiertos)

**OAuth** - Open Authorization (Autorización Abierta)

**QA** - Quality Assurance (Aseguramiento Calidad)

**REST** - Representational State Transfer (Transferencia Estado Representacional)

**RPA** - Robotic Process Automation (Automatización Procesos Robótica)

**TFVC** - Team Foundation Version Control (Control Versiones Equipo)

**UPN** - User Principal Name (Nombre Principal Usuario)

**UTC** - Coordinated Universal Time (Hora Universal Coordinada)

**UX** - User Experience (Experiencia Usuario)

**XML** - eXtensible Markup Language (Lenguaje Marcado Extensible)

---

## 📌 REFERENCIAS RÁPIDAS

**Portales de Acceso**

- Power Automate: https://make.powerautomate.com
- Power Platform Admin Center: https://admin.powerplatform.com
- Microsoft Entra ID: https://entra.microsoft.com
- Azure DevOps: https://dev.azure.com

**Símbolos en Power Automate**

- **fx** - Icono expresión para escribir funciones
- **</>** - Icono expresión alternativa
- **@** - Símbolo para referencias dinámicas en JSON
- **{}** - Llaves para objetos/placeholders
- **[]** - Corchetes para arrays

---

**Documento: Glosario Completo - Curso Power Automate**  
**Versión**: 1.0  
**Fecha**: Junio 2026  
**Total de Términos**: 400+  
**Categorías**: 23  
**Cliente**: GESSOF Ltda.
