import React from 'react';

interface Tool {
    name: string;
    description: string;
    url: string;
    linkLabel: string;
    icon: string;      // emoji
    iconBg: string;    // tailwind bg class
    featured?: boolean;
}

const TOOLS: Tool[] = [
    {
        name: 'n8n',
        description: 'Plataforma principal del curso. Automatización de flujos low-code con interfaz visual, nodos de IA y cientos de integraciones.',
        url: 'https://n8n.io',
        linkLabel: 'Sitio oficial —',
        icon: '⚡',
        iconBg: 'bg-[#ea4b71]',
        featured: true,
    },
    {
        name: 'n8n Cloud',
        description: 'Versión hospedada de n8n sin necesidad de servidor. Ideal para comenzar sin configuraciones técnicas.',
        url: 'https://app.n8n.cloud/register',
        linkLabel: 'Registrarse gratis —',
        icon: '☁️',
        iconBg: 'bg-sky-500',
    },
    {
        name: 'n8n Docs',
        description: 'Documentación oficial: referencia de nodos, expresiones, guías de integración y ejemplos de workflows.',
        url: 'https://docs.n8n.io',
        linkLabel: 'Documentación —',
        icon: '📖',
        iconBg: 'bg-violet-500',
    },
    {
        name: 'OpenAI',
        description: 'API de GPT-4o y más. Requerida para los nodos de IA en n8n: generación de texto, clasificación y embeddings.',
        url: 'https://platform.openai.com',
        linkLabel: 'Plataforma —',
        icon: '🧠',
        iconBg: 'bg-slate-700',
    },
    {
        name: 'Google AI Studio',
        description: 'Acceso a Gemini de Google. Obtén tu API Key gratuita para usar modelos de Google directamente en n8n.',
        url: 'https://aistudio.google.com',
        linkLabel: 'Obtener API Key —',
        icon: '✨',
        iconBg: 'bg-blue-500',
    },
    {
        name: 'Google Workspace',
        description: 'Gmail, Google Sheets y Drive. Usados como CRM, base de datos, notificaciones y almacenamiento en el curso.',
        url: 'https://workspace.google.com',
        linkLabel: 'Google Workspace —',
        icon: '📊',
        iconBg: 'bg-emerald-500',
    },
    {
        name: 'BotFather (Telegram)',
        description: 'Bot oficial de Telegram para crear y administrar bots. Necesario para obtener el token API de tu bot.',
        url: 'https://t.me/BotFather',
        linkLabel: 'Abrir en Telegram —',
        icon: '🤖',
        iconBg: 'bg-[#229ED9]',
    },
    {
        name: 'Evolution API',
        description: 'API open-source para automatizar WhatsApp Business desde n8n. Envía y recibe mensajes automáticamente.',
        url: 'https://github.com/EvolutionAPI/evolution-api',
        linkLabel: 'Ver en GitHub —',
        icon: '📱',
        iconBg: 'bg-green-500',
    },
    {
        name: 'Webhook.site',
        description: 'Genera URLs temporales para inspeccionar peticiones HTTP entrantes. Ideal para depurar webhooks en n8n.',
        url: 'https://webhook.site',
        linkLabel: 'Abrir Webhook.site —',
        icon: '🪝',
        iconBg: 'bg-orange-500',
    },
    {
        name: 'Hoppscotch',
        description: 'Alternativa gratuita y open-source a Postman. Prueba APIs REST directamente desde el navegador.',
        url: 'https://hoppscotch.io',
        linkLabel: 'Abrir Hoppscotch —',
        icon: '🪁',
        iconBg: 'bg-teal-500',
    },
    {
        name: 'Railway',
        description: 'La forma más sencilla de desplegar n8n sin configurar servidores. Un clic para tu instancia en producción.',
        url: 'https://railway.app',
        linkLabel: 'Desplegar en Railway —',
        icon: '🚂',
        iconBg: 'bg-slate-800',
    },
    {
        name: 'Google Drive',
        description: 'Plataforma de almacenamiento donde se alojan todos los videos y materiales del curso.',
        url: 'https://drive.google.com',
        linkLabel: 'Abrir Drive —',
        icon: '📁',
        iconBg: 'bg-yellow-500',
    },
];

export const ToolsPanel: React.FC = () => {
    return (
        <div className="animate-fadeIn">
            {/* Hero header */}
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm px-8 py-8 mb-8">
                <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#EA4B71] to-[#c9325a] text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-5">
                    <i className="fas fa-wrench"></i> HERRAMIENTAS DEL ECOSISTEMA N8N
                </span>
                <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-2">Herramientas y Tecnologías</h2>
                <p className="text-slate-600 text-base leading-relaxed">
                    Todo el stack tecnológico utilizado en el curso, con acceso directo a la documentación oficial.
                </p>
            </div>

            {/* Grid de tarjetas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {TOOLS.map(tool => (
                    <div
                        key={tool.name}
                        className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col gap-3 shadow-sm hover:shadow-md hover:border-slate-300 transition-all"
                    >
                        {/* Icono */}
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ${tool.iconBg}`}>
                            {tool.icon}
                        </div>

                        {/* Nombre */}
                        <h4 className="font-bold text-slate-900 text-sm leading-tight">{tool.name}</h4>

                        {/* Descripción */}
                        <p className="text-slate-500 text-xs leading-relaxed flex-1">{tool.description}</p>

                        {/* Enlace */}
                        <a
                            href={tool.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#EA4B71] text-xs font-bold hover:text-[#EA4B71] transition-colors"
                        >
                            {tool.linkLabel}
                        </a>
                    </div>
                ))}
            </div>
        </div>
    );
};
