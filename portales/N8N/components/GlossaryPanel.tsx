import React from 'react';

interface GlossaryEntry {
    term: string;
    definition: string;
    purpose: string;
    category: string;
}

interface GlossarySection {
    title: string;
    entries: GlossaryEntry[];
}

const GLOSSARY_SECTIONS: GlossarySection[] = [
    {
        title: 'CONCEPTOS FUNDAMENTALES',
        entries: [
            { term: 'N8N', definition: 'Plataforma de automatización de flujos de trabajo low-code y open-source.', purpose: 'Conectar apps, APIs y servicios para crear workflows automáticos sin necesidad de programar.', category: 'fundamental' },
            { term: 'Workflow', definition: 'Flujo de trabajo visual compuesto por nodos conectados en secuencia.', purpose: 'Definir una automatización completa: qué dispara el flujo, qué procesa y qué hace con los datos.', category: 'fundamental' },
            { term: 'Trigger', definition: 'Nodo inicial que dispara la ejecución del workflow ante un evento.', purpose: 'Iniciar el flujo de forma manual, por tiempo (cron), por evento externo (webhook) o por formulario.', category: 'fundamental' },
            { term: 'Canvas / Lienzo', definition: 'Espacio visual de trabajo donde se construyen y conectan los nodos.', purpose: 'Diseñar workflows arrastrando nodos, conectándolos con flechas y configurando cada paso.', category: 'fundamental' },
            { term: 'Credentials', definition: 'Almacén seguro de claves API, tokens OAuth y contraseñas dentro de n8n.', purpose: 'Guardar una vez las credenciales de cada servicio y reutilizarlas en todos los nodos sin exponerlas.', category: 'fundamental' },
            { term: 'Item', definition: 'Unidad de datos JSON que viaja entre nodos del workflow.', purpose: 'Representar cada registro procesado. Un nodo puede recibir y emitir múltiples items en paralelo.', category: 'fundamental' },
            { term: 'JSON', definition: 'Formato de datos clave-valor usado internamente en n8n para todos los items.', purpose: 'Estructurar los datos que fluyen entre nodos. Todo input y output en n8n es JSON.', category: 'fundamental' },
            { term: 'Expression {{ }}', definition: 'Sintaxis especial para insertar datos dinámicos en campos de nodos.', purpose: 'Referenciar campos de nodos anteriores. Ej: {{ $json["email"] }} trae el email del item actual.', category: 'fundamental' },
            { term: 'API Key', definition: 'Clave secreta que identifica tu aplicación ante un servicio externo.', purpose: 'Autenticar llamadas a servicios como OpenAI, Firecrawl, etc. Se guarda en Credentials.', category: 'fundamental' },
        ],
    },
    {
        title: 'NODOS DE TRIGGERS',
        entries: [
            { term: 'Manual Trigger', definition: 'Nodo que inicia el workflow al hacer clic en "Execute".', purpose: 'Pruebas y ejecuciones únicas sin necesidad de una fuente externa.', category: 'trigger' },
            { term: 'On Form Submission', definition: 'Trigger que activa el workflow cuando alguien envía un formulario web generado por n8n.', purpose: 'Capturar datos de usuarios sin necesidad de un formulario externo. Genera URL pública automáticamente.', category: 'trigger' },
            { term: 'Chat Trigger', definition: 'Nodo que activa el workflow desde un chat embebido o público.', purpose: 'Crear interfaces conversacionales en websites sin backend propio. Admite modo público y embebido.', category: 'trigger' },
            { term: 'Webhook', definition: 'Nodo que expone una URL HTTP pública para recibir datos de servicios externos en tiempo real.', purpose: 'Integrar n8n con cualquier servicio que soporte notificaciones HTTP: pagos, CRMs, apps externas.', category: 'trigger' },
            { term: 'Cal.com Trigger', definition: 'Nodo que escucha eventos de la plataforma de reservas Cal.com.', purpose: 'Disparar workflows automáticamente cuando se crea, cancela o reprograma una cita.', category: 'trigger' },
            { term: 'Telegram Trigger', definition: 'Nodo que recibe mensajes enviados a un bot de Telegram.', purpose: 'Construir chatbots en Telegram que procesan mensajes y responden automáticamente.', category: 'trigger' },
        ],
    },
    {
        title: 'NODOS DE ACCIÓN',
        entries: [
            { term: 'Gmail', definition: 'Nodo para enviar, leer y gestionar correos de Gmail via OAuth 2.0.', purpose: 'Enviar confirmaciones, notificaciones o alertas automáticas desde una cuenta Google.', category: 'accion' },
            { term: 'Google Sheets', definition: 'Nodo para leer, escribir, actualizar y eliminar filas en hojas de cálculo de Google.', purpose: 'Usar Google Sheets como base de datos ligera o CRM, almacenando y leyendo registros en tiempo real.', category: 'accion' },
            { term: 'HTTP Request', definition: 'Nodo que realiza peticiones a cualquier API REST externa.', purpose: 'Conectar n8n con cualquier servicio que tenga API: Firecrawl, servicios propios, APIs de terceros.', category: 'accion' },
            { term: 'OpenAI', definition: 'Nodo oficial para llamar a los modelos de OpenAI (GPT-4o, DALL-E, etc.).', purpose: 'Generar texto, responder preguntas, clasificar contenido o crear imágenes con IA directamente en el flujo.', category: 'accion' },
            { term: 'Evolution API Node', definition: 'Nodo comunitario para integrar WhatsApp via Evolution API (instalación desde Community Nodes).', purpose: 'Enviar y recibir mensajes de WhatsApp, listas y medios desde n8n de forma automatizada.', category: 'accion' },
        ],
    },
    {
        title: 'NODOS DE LÓGICA Y DATOS',
        entries: [
            { term: 'Edit Fields (Set)', definition: 'Nodo para agregar, modificar o eliminar campos del item JSON que fluye por el workflow.', purpose: 'Preparar y transformar datos antes de enviarlos a otro nodo: renombrar campos, calcular valores, limpiar datos.', category: 'logica' },
            { term: 'Filter', definition: 'Nodo que filtra items según condiciones definidas.', purpose: 'Dejar pasar solo los items que cumplan criterios (igual, mayor que, contiene, etc.), descartando el resto.', category: 'logica' },
            { term: 'IF', definition: 'Nodo de lógica condicional con dos salidas: TRUE y FALSE.', purpose: 'Bifurcar el flujo según una condición: procesar de forma diferente según el valor de un campo.', category: 'logica' },
            { term: 'Switch', definition: 'Nodo condicional con múltiples salidas según el valor de un campo.', purpose: 'Enrutar el flujo hacia diferentes ramas según múltiples posibles valores (más de dos opciones).', category: 'logica' },
            { term: 'Split Out', definition: 'Nodo que divide un array en items individuales.', purpose: 'Procesar cada elemento de una lista por separado. Convierte una lista [A, B, C] en 3 items distintos.', category: 'logica' },
            { term: 'Aggregate', definition: 'Nodo que combina múltiples items en uno solo, agrupándolos en un array.', purpose: 'Reunir los resultados de procesamiento paralelo en un solo item. Inverso de Split Out.', category: 'logica' },
            { term: 'Summarize', definition: 'Nodo que agrupa datos por un campo común y aplica operaciones.', purpose: 'Contar, sumar, promediar o concatenar valores agrupados. Ej: total de ventas por producto.', category: 'logica' },
            { term: 'Remove Duplicates', definition: 'Nodo que elimina items duplicados según un campo clave definido.', purpose: 'Limpiar listas de datos evitando procesar el mismo registro más de una vez.', category: 'logica' },
        ],
    },
    {
        title: 'NODOS DE INTELIGENCIA ARTIFICIAL',
        entries: [
            { term: 'AI Agent', definition: 'Nodo inteligente que toma decisiones autónomas usando un LLM y herramientas.', purpose: 'Crear agentes que razonan, buscan información, usan herramientas y ejecutan acciones encadenadas.', category: 'ia' },
            { term: 'Text Classifier', definition: 'Nodo que clasifica texto en categorías definidas usando IA.', purpose: 'Enrutar mensajes según intención del usuario: soporte, ventas, consulta, etc.', category: 'ia' },
            { term: 'AI Transform', definition: 'Nodo que transforma datos con instrucciones en lenguaje natural usando IA.', purpose: 'Formatear, limpiar o enriquecer datos sin escribir código. Ej: "extrae solo el nombre de este texto".', category: 'ia' },
            { term: 'LLM', definition: 'Large Language Model. Modelo de lenguaje de gran escala como GPT-4o o Claude.', purpose: 'Generar texto, responder preguntas y razonar sobre datos dentro de flujos de n8n.', category: 'ia' },
            { term: 'RAG', definition: 'Retrieval-Augmented Generation. Técnica que conecta el LLM con documentos externos.', purpose: 'Reducir alucinaciones y responder preguntas sobre documentos propios buscando contexto relevante antes de generar.', category: 'ia' },
            { term: 'Embedding', definition: 'Representación vectorial numérica de un texto que captura su significado semántico.', purpose: 'Permitir búsqueda semántica: encontrar textos similares aunque usen palabras distintas.', category: 'ia' },
            { term: 'Vector Database', definition: 'Base de datos especializada en almacenar y buscar embeddings vectoriales.', purpose: 'Guardar documentos vectorizados y recuperar los más relevantes ante una consulta en sistemas RAG.', category: 'ia' },
            { term: 'Chunking', definition: 'Proceso de dividir documentos largos en fragmentos más pequeños.', purpose: 'Mejorar la precisión de búsqueda en RAG y evitar superar el límite de context window del LLM.', category: 'ia' },
            { term: 'Prompting', definition: 'Arte de escribir instrucciones claras y efectivas para un modelo de IA.', purpose: 'Obtener respuestas precisas y útiles. Un buen prompt define rol, contexto, tarea y formato esperado.', category: 'ia' },
            { term: 'System Role', definition: 'Instrucciones fijas que definen el comportamiento del LLM en toda la conversación.', purpose: 'Darle personalidad, restricciones y contexto permanente al agente. Se configura una sola vez.', category: 'ia' },
            { term: 'Temperature', definition: 'Parámetro del LLM (0-2) que controla la aleatoriedad de las respuestas.', purpose: 'Valores bajos (0.1) para respuestas precisas y predecibles. Valores altos (1+) para creatividad.', category: 'ia' },
            { term: 'Tokens', definition: 'Unidad de medida del consumo de un LLM. Aprox. 1 token = 4 caracteres.', purpose: 'Calcular costos de API. Los precios de OpenAI se cobran por tokens de entrada y salida procesados.', category: 'ia' },
            { term: 'Context Window', definition: 'Límite máximo de tokens que un LLM puede procesar en una sola llamada.', purpose: 'Controlar el tamaño del historial y documentos enviados al modelo para no superar su límite.', category: 'ia' },
            { term: 'Alucinación', definition: 'Error donde el LLM genera información falsa presentada con total confianza.', purpose: 'Identificar limitaciones del modelo. RAG, temperatura baja y prompts con hechos verificables las reducen.', category: 'ia' },
        ],
    },
    {
        title: 'INTEGRACIONES Y SERVICIOS',
        entries: [
            { term: 'Cal.com', definition: 'Plataforma open-source de reserva de citas con API y webhooks.', purpose: 'Automatizar confirmaciones, recordatorios y gestión de agenda cuando se agenda o cancela una cita.', category: 'integracion' },
            { term: 'Telegram Bot', definition: 'App de mensajería con API de bots potente y gratuita.', purpose: 'Crear chatbots conversacionales que reciben comandos y envían respuestas automáticas a usuarios.', category: 'integracion' },
            { term: 'Evolution API', definition: 'Solución no oficial para automatizar WhatsApp Business mediante API REST.', purpose: 'Enviar y recibir mensajes de WhatsApp, botones, listas y archivos desde n8n de forma programática.', category: 'integracion' },
            { term: 'Firecrawl', definition: 'Servicio de web scraping que convierte páginas web en texto limpio y estructurado.', purpose: 'Extraer contenido de cualquier web para procesarlo con IA dentro de n8n via HTTP Request.', category: 'integracion' },
            { term: 'OAuth 2.0', definition: 'Protocolo de autenticación seguro usado por Google, GitHub y otros servicios.', purpose: 'Conectar servicios como Gmail, Sheets o Drive sin compartir contraseñas. n8n gestiona todo el flujo.', category: 'integracion' },
        ],
    },
    {
        title: 'FUNCIONES Y CÓDIGO',
        entries: [
            { term: '$json["campo"]', definition: 'Expresión para acceder al campo de un item en el nodo actual.', purpose: 'Obtener el valor de un campo. Ej: {{ $json["email"] }} devuelve el email del item que llega al nodo.', category: 'funcion' },
            { term: "$('Nodo').item.json.campo", definition: 'Expresión para referenciar datos de un nodo específico anterior por su nombre.', purpose: 'Acceder a datos de cualquier nodo previo, no solo el inmediatamente anterior al nodo actual.', category: 'funcion' },
            { term: 'Nodo Code', definition: 'Nodo que permite ejecutar JavaScript o Python personalizado dentro del workflow.', purpose: 'Realizar transformaciones complejas, cálculos o lógica no cubierta por nodos estándar de n8n.', category: 'funcion' },
            { term: 'Luxon (fechas)', definition: 'Librería de manejo de fechas integrada en n8n, accesible con $now y $today.', purpose: 'Formatear, calcular diferencias y comparar fechas en expresiones. Ej: $now.plus({days: 7}).toISO().', category: 'funcion' },
            { term: '$now / $today', definition: 'Variables predefinidas que retornan la fecha y hora actual en formato Luxon.', purpose: 'Trabajar con tiempo en expresiones sin imports adicionales. $now incluye hora, $today solo fecha.', category: 'funcion' },
            { term: '.split(separador)', definition: 'Método JavaScript que divide un string en un array usando un separador.', purpose: 'Separar datos compuestos. Ej: "Juan,Pedro,Ana".split(",") crea ["Juan","Pedro","Ana"].', category: 'funcion' },
            { term: '.includes(valor)', definition: 'Método JavaScript que verifica si un string o array contiene un valor. Retorna true/false.', purpose: 'Filtrar o condicionar según si un texto contiene una palabra. Usado en nodos IF y Filter.', category: 'funcion' },
            { term: 'Static vs Dynamic', definition: 'Modos de configurar campos en nodos: valor fijo (static) o calculado por expresión (dynamic).', purpose: 'Elegir entre un valor que nunca cambia y uno que se calcula en tiempo de ejecución desde los datos del flujo.', category: 'funcion' },
        ],
    },
    {
        title: 'HERRAMIENTAS Y DESPLIEGUE',
        entries: [
            { term: 'Dashboard n8n', definition: 'Pantalla principal de n8n con todos los workflows, ejecuciones y configuración.', purpose: 'Gestionar y monitorear todos tus flujos desde un solo lugar, ver su estado y últimas ejecuciones.', category: 'herramienta' },
            { term: 'Templates Gallery', definition: 'Galería de workflows pre-construidos disponible dentro de n8n.', purpose: 'Importar y adaptar flujos comunes sin empezar desde cero. Ahorra tiempo en casos de uso frecuentes.', category: 'herramienta' },
            { term: 'Executions Tab', definition: 'Pestaña que muestra el historial completo de ejecuciones del workflow.', purpose: 'Depurar errores viendo exactamente qué datos procesó cada nodo en cada ejecución pasada.', category: 'herramienta' },
            { term: 'Test URL vs Production URL', definition: 'Los triggers generan dos URLs: Test (solo al ejecutar manualmente) y Production (activa con workflow encendido).', purpose: 'Probar flujos sin afectar producción. Test URL solo funciona mientras tienes el workflow abierto en el editor.', category: 'herramienta' },
            { term: 'Expression Editor', definition: 'Editor integrado en n8n para escribir y previsualizar expresiones {{ }}.', purpose: 'Escribir expresiones con autocompletado, ver los campos disponibles del item actual y validar el resultado.', category: 'herramienta' },
            { term: 'Community Nodes', definition: 'Nodos creados por la comunidad y publicados en npm, no incluidos por defecto en n8n.', purpose: 'Instalar integraciones no oficiales como Evolution API. Se activan desde Settings → Community Nodes.', category: 'herramienta' },
            { term: 'Self-Hosting (VPS)', definition: 'Instalación de n8n en un servidor propio (DigitalOcean, Hetzner, Vultr).', purpose: 'Tener control total sobre datos, eliminar límites del plan cloud y habilitar webhooks con IP pública propia.', category: 'herramienta' },
            { term: 'BotFather (Telegram)', definition: 'Bot oficial de Telegram para crear y gestionar bots de forma gratuita.', purpose: 'Generar el token API necesario para conectar un bot de Telegram con n8n.', category: 'herramienta' },
            { term: 'Evolution Manager', definition: 'Panel web de administración de Evolution API para gestionar instancias de WhatsApp.', purpose: 'Crear instancias, vincular el número escaneando el QR y configurar webhooks hacia n8n.', category: 'herramienta' },
            { term: 'Polling vs Webhook', definition: 'Polling: n8n consulta periódicamente si hay cambios. Webhook: el servicio avisa a n8n en tiempo real.', purpose: 'Elegir el método correcto según el servicio. Webhooks son más eficientes; polling funciona cuando no hay webhook.', category: 'herramienta' },
        ],
    },
];

export const GlossaryPanel: React.FC = () => {
    const [search, setSearch] = React.useState('');

    const allEntries = GLOSSARY_SECTIONS.flatMap(s => s.entries);
    const isSearching = search.trim().length > 0;
    const q = search.toLowerCase();

    const filteredEntries = isSearching
        ? allEntries.filter(e =>
            e.term.toLowerCase().includes(q) ||
            e.definition.toLowerCase().includes(q) ||
            e.purpose.toLowerCase().includes(q)
          )
        : [];

    const totalTerms = allEntries.length;

    return (
        <div className="animate-fadeIn space-y-8">
            {/* Header + búsqueda */}
            <div>
                <div className="flex items-center gap-3 mb-5">
                    <div className="w-1 h-10 bg-gradient-to-b from-[#EA4B71] to-[#c9325a] rounded-full flex-shrink-0" />
                    <div>
                        <h2 className="text-2xl md:text-3xl font-black text-slate-900">Glosario de n8n</h2>
                        <p className="text-slate-600 text-sm mt-0.5">{totalTerms} términos extraídos de las 10 clases del curso</p>
                    </div>
                </div>
                <div className="relative">
                    <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"></i>
                    <input
                        type="text"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Buscar término, definición o propósito..."
                        className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#EA4B71]/30 focus:border-[#EA4B71] shadow-sm"
                    />
                    {search && (
                        <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                            <i className="fas fa-times text-sm"></i>
                        </button>
                    )}
                </div>
            </div>

            {/* Resultados de búsqueda */}
            {isSearching && (
                filteredEntries.length === 0 ? (
                    <div className="text-center py-16 text-slate-400">
                        <i className="fas fa-search text-3xl mb-3 block opacity-40"></i>
                        <p className="font-semibold">Sin resultados para "{search}"</p>
                    </div>
                ) : (
                    <div>
                        <p className="text-sm text-slate-400 mb-4">{filteredEntries.length} resultado{filteredEntries.length !== 1 ? 's' : ''}</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {filteredEntries.map(entry => (
                                <GlossaryCard key={entry.term} entry={entry} />
                            ))}
                        </div>
                    </div>
                )
            )}

            {/* Secciones completas */}
            {!isSearching && GLOSSARY_SECTIONS.map(section => (
                <div key={section.title}>
                    <h3 className="text-sm font-black text-[#EA4B71] tracking-widest uppercase mb-4 pb-2 border-b border-slate-200">
                        {section.title}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {section.entries.map(entry => (
                            <GlossaryCard key={entry.term} entry={entry} />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

const GlossaryCard: React.FC<{ entry: GlossaryEntry }> = ({ entry }) => (
    <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-3 shadow-sm hover:border-[#EA4B71]/50 hover:shadow-md transition-all">
        <h4 className="font-black text-slate-900 text-sm uppercase tracking-wide leading-tight border-b border-slate-100 pb-2">
            {entry.term}
        </h4>
        <div className="flex flex-col gap-2 flex-1">
            <p className="text-slate-700 text-xs leading-relaxed">
                <span className="font-bold">Definición:</span> {entry.definition}
            </p>
            <p className="text-slate-500 text-xs leading-relaxed italic">
                <span className="font-bold not-italic">Propósito:</span> {entry.purpose}
            </p>
        </div>
    </div>
);
