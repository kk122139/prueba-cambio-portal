
import React from 'react';
import { Student, User, VideoText } from '../types';
import { VIDEOS_FASE1_N8N, CONFIG } from '../constants';
import { VideoCard, StudentCard, ResourceCard } from './Cards';
export { GlossaryPanel } from './GlossaryPanel';
export { ToolsPanel } from './ToolsPanel';
export { EvaluationPanel } from './EvaluationPanel';

/* ──────────────────────────────────────────────
   Componente de cabecera de sección reutilizable
   ────────────────────────────────────────────── */
const SectionHeader: React.FC<{ title: string; description: string }> = ({ title, description }) => (
    <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
            <div className="w-1 h-10 bg-gradient-to-b from-[#EA4B71] to-[#c9325a] rounded-full flex-shrink-0" />
            <h2 className="text-2xl md:text-3xl font-black text-slate-900">{title}</h2>
        </div>
        <p className="text-slate-600 text-base leading-relaxed ml-4">{description}</p>
    </div>
);

/* ──────────────────────────────────────────────
   Panel: Resumen / Overview
   ────────────────────────────────────────────── */
interface OverviewPanelProps { progress: { [key: string]: boolean }; }
export const OverviewPanel: React.FC<OverviewPanelProps> = ({ progress }) => {
    const completed = VIDEOS_FASE1_N8N.filter(v => !!progress[v.id]).length;
    const total = VIDEOS_FASE1_N8N.length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return (
    <div className="animate-fadeIn space-y-8">

        {/* 3 columnas: Lo que aprenderás / Temas Destacados / Requisitos */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Columna 1 — Lo que aprenderás */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                <h3 className="text-base font-black text-[#EA4B71] mb-4 flex items-center gap-2">
                    <i className="fas fa-graduation-cap"></i> Lo que aprenderás
                </h3>
                <ul className="space-y-2.5">
                    {[
                        'Automatización con n8n profundamente',
                        'Integraciones con APIs y webhooks',
                        'Chatbots con IA para Telegram y WhatsApp',
                        'Muchos temas más',
                    ].map(item => (
                        <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                            <i className="fas fa-check-circle text-[#EA4B71] mt-0.5 flex-shrink-0"></i>
                            {item}
                        </li>
                    ))}
                </ul>
                <p className="text-xs text-slate-400 mt-4 leading-relaxed">
                    Al finalizar el curso, estarás listo para automatizar cualquier proceso de negocio con n8n.
                </p>
            </div>

            {/* Columna 2 — Temas Destacados */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                <h3 className="text-base font-black text-[#EA4B71] mb-4 flex items-center gap-2">
                    <i className="fas fa-fire"></i> Temas Destacados
                </h3>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                    {[
                        'Interfaz y primeros Workflows',
                        'Formularios y Email',
                        'Google Sheets como CRM',
                        'Nodos de IA y LLMs',
                        'Chatbot para Telegram',
                        'Web Scraping',
                        'JavaScript y RAG',
                        'Webhooks en VPS',
                        'WhatsApp con Evolution API',
                        'Despliegue en producción',
                    ].map(topic => (
                        <span key={topic} className="text-xs text-slate-600 flex items-center gap-1.5">
                            <span className="text-[#EA4B71]">·</span> {topic}
                        </span>
                    ))}
                </div>
            </div>

            {/* Columna 3 — Requisitos de Ingreso */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-[#EA4B71] to-[#c9325a] rounded-r-2xl" />
                <h3 className="text-base font-black text-[#EA4B71] mb-4 flex items-center gap-2">
                    <i className="fas fa-list-check"></i> Requisitos de Ingreso
                </h3>
                <ul className="space-y-3">
                    {[
                        'Manejo básico de computadora',
                        'NO es necesario saber programar',
                        'NO es necesario conocimiento previo de n8n',
                    ].map(req => (
                        <li key={req} className="flex items-start gap-2 text-sm text-slate-700">
                            <i className="fas fa-arrow-right text-[#EA4B71] mt-0.5 flex-shrink-0 text-xs"></i>
                            <span dangerouslySetInnerHTML={{ __html: req.replace(/NO/g, '<strong>NO</strong>') }} />
                        </li>
                    ))}
                </ul>
                <div className="mt-5 bg-amber-50 border border-amber-200 rounded-xl p-3">
                    <p className="text-xs font-bold text-amber-700 flex items-center gap-1.5 mb-1">
                        <i className="fas fa-lightbulb"></i> ¿Sin experiencia técnica?
                    </p>
                    <p className="text-xs text-amber-600 leading-relaxed">
                        Este curso está diseñado para que cualquier persona pueda automatizar procesos desde cero.
                    </p>
                </div>
            </div>

        </div>

    </div>
    );
};

/* ──────────────────────────────────────────────
   Props compartidas para paneles de fases
   ────────────────────────────────────────────── */
interface PhasePanelProps {
    progress: { [key: string]: boolean };
    user: User | null;
    videoUrls: { [key: string]: string };
    videoTexts: { [key: string]: VideoText[] };
    onEditVideoUrl: (videoId: string) => void;
    onManageTexts: (videoId: string) => void;
    onGenerateQuiz: (videoId: string) => void;
    onToggleProgress: (videoId: string) => void;
    onCompleteAll?: () => void;
}

/* ──────────────────────────────────────────────
   Panel: Fase 1 — n8n
   ────────────────────────────────────────────── */
const COURSE_SECTIONS = [
    {
        title: 'Fundamentos de n8n',
        description: '3 clases',
        videoIds: ['n8n-01', 'n8n-02', 'n8n-03'],
        color: 'from-[#EA4B71] to-[#c9325a]',
    },
    {
        title: 'Integraciones y Chatbots',
        description: '3 clases',
        videoIds: ['n8n-04', 'n8n-05', 'n8n-06'],
        color: 'from-[#EA4B71] to-[#c9325a]',
    },
    {
        title: 'Avanzado y Producción',
        description: '3 clases',
        videoIds: ['n8n-07', 'n8n-08', 'n8n-09'],
        color: 'from-[#EA4B71] to-[#c9325a]',
    },
];

/* Tarjeta compacta de video estilo Angular */
const SectionVideoCard: React.FC<{
    video: any; index: number; isCompleted: boolean; url: string;
    materialUrl?: string; onToggleProgress: (id: string) => void;
}> = ({ video, index, isCompleted, url, materialUrl, onToggleProgress }) => {
    const grad = 'from-[#EA4B71] to-[#c9325a]';
    return (
        <div className="w-full bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
            {/* Thumbnail */}
            <div className={`relative h-[160px] bg-gradient-to-br ${grad} flex items-center justify-center`}>
                {/* Logo n8n */}
                <svg viewBox="0 0 220 170" xmlns="http://www.w3.org/2000/svg" className="w-20 h-14 opacity-90 drop-shadow-md">
                    <circle cx="32"  cy="85" r="22" fill="none" stroke="white" strokeWidth="10" strokeLinecap="round"/>
                    <line   x1="54"  y1="85" x2="76"  y2="85" stroke="white" strokeWidth="10" strokeLinecap="round"/>
                    <circle cx="98"  cy="85" r="22" fill="none" stroke="white" strokeWidth="10"/>
                    <path   d="M120 85 C148 85 148 43 168 43" fill="none" stroke="white" strokeWidth="10" strokeLinecap="round"/>
                    <path   d="M120 85 C148 85 148 127 168 127" fill="none" stroke="white" strokeWidth="10" strokeLinecap="round"/>
                    <circle cx="190" cy="43"  r="22" fill="none" stroke="white" strokeWidth="10"/>
                    <circle cx="190" cy="127" r="22" fill="none" stroke="white" strokeWidth="10"/>
                </svg>
                <span className="absolute bottom-2 right-2 bg-black/40 text-white text-[9px] font-black px-1.5 py-0.5 rounded tracking-wider">VIDEO</span>
                {/* Checkmark clickeable arriba-derecha */}
                <button
                    onClick={() => onToggleProgress(video.id)}
                    title={isCompleted ? 'Desmarcar como vista' : 'Marcar como vista'}
                    className={`absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center shadow transition-all duration-300 cursor-pointer hover:scale-110 ${isCompleted ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-black/30 hover:bg-black/50'}`}
                >
                    <i className={`fas fa-check text-white text-[11px] transition-opacity ${isCompleted ? 'opacity-100' : 'opacity-40'}`}></i>
                </button>
            </div>
            {/* Contenido */}
            <div className="p-4">
                <span className="text-[10px] font-black text-[#EA4B71] uppercase tracking-wider">Clase {index}</span>
                <h4 className="text-sm font-bold text-slate-900 mt-1 mb-4 leading-snug">{video.title}</h4>
                <a
                    href={url || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full flex items-center justify-center gap-2 text-xs font-bold py-2 rounded-lg transition-all ${url ? 'bg-white border border-[#EA4B71] text-[#EA4B71] hover:bg-[#EA4B71] hover:text-white' : 'bg-slate-100 text-slate-400 cursor-not-allowed pointer-events-none'}`}
                >
                    <i className="fas fa-circle-play"></i> Ver Clase
                </a>
                {materialUrl && (
                    <a href={materialUrl} target="_blank" rel="noopener noreferrer"
                        className="w-full flex items-center justify-center gap-2 text-xs font-bold py-2 mt-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100 transition-all">
                        <i className="fas fa-file-lines"></i> Material
                    </a>
                )}
            </div>
        </div>
    );
};

export const PhaseOnePanel: React.FC<PhasePanelProps> = ({
    progress, user, videoUrls, videoTexts, onEditVideoUrl, onManageTexts, onGenerateQuiz, onToggleProgress, onCompleteAll
}) => {
    const completed = VIDEOS_FASE1_N8N.filter(v => !!progress[v.id]).length;
    const total = VIDEOS_FASE1_N8N.length;
    const allDone = completed === total;
    return (
    <div className="animate-fadeIn space-y-10">

        {/* Header */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm px-8 py-8">
            <div className="flex items-start justify-between gap-4 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#EA4B71] to-[#c9325a] text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest">
                    <i className="fas fa-circle-play"></i> N8N DE CERO A EXPERTO
                </span>
                {/* Botón Curso Completo */}
                <button
                    onClick={onCompleteAll}
                    className={`flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-xl transition-all duration-200 flex-shrink-0 ${
                        allDone
                            ? 'bg-emerald-100 text-emerald-700 border border-emerald-300 cursor-default'
                            : 'bg-gradient-to-r from-[#EA4B71] to-[#c9325a] text-white hover:opacity-90 shadow-md hover:shadow-lg'
                    }`}
                >
                    {allDone
                        ? <><i className="fas fa-trophy"></i> ¡Curso completado!</>
                        : <><i className="fas fa-check-double"></i> Marcar curso completo</>
                    }
                </button>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-2">Contenido del Curso</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
                9 clases organizadas en 3 secciones. Haz clic en cualquier clase para ver el video y su material didáctico.
            </p>
            <div className="border border-slate-200 rounded-2xl p-5 flex items-start gap-4">
                <div className="w-12 h-12 bg-[#EA4B71]/10 rounded-xl flex items-center justify-center flex-shrink-0 text-2xl">🎓</div>
                <div className="flex-1">
                    <h3 className="font-black text-slate-900 text-base mb-1">Capacitación N8N — GESSOF Academy</h3>
                    <p className="text-slate-500 text-sm">Ruta de aprendizaje enfocada en automatización, IA y desarrollo de chatbots.</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                            <p className="text-xs font-bold text-[#EA4B71] mb-1">🎯 Foco Principal</p>
                            <p className="text-xs text-slate-600">Automatización, integraciones y chatbots con IA en producción.</p>
                        </div>
                        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3">
                            <p className="text-xs font-bold text-emerald-600 mb-1">📊 Progreso</p>
                            <p className="text-xs text-slate-600">{completed} de {total} clases completadas</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Secciones con scroll horizontal */}
        {COURSE_SECTIONS.map((section, sIdx) => {
            const sectionVideos = VIDEOS_FASE1_N8N.filter(v => section.videoIds.includes(v.id));
            const globalOffset = VIDEOS_FASE1_N8N.findIndex(v => v.id === section.videoIds[0]);
            return (
                <div key={section.title}>
                    {/* Encabezado estilo Angular */}
                    <div className="flex items-center gap-3 mb-5">
                        <div className={`w-9 h-9 bg-gradient-to-br ${section.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                            <span className="text-white font-black text-base">{sIdx + 1}</span>
                        </div>
                        <div>
                            <h3 className="font-black text-slate-900 text-base leading-tight">Sección {sIdx + 1}: {section.title}</h3>
                            <p className="text-slate-400 text-xs mt-0.5">{section.description}</p>
                        </div>
                    </div>

                    {/* Grid 3 columnas */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {sectionVideos.map((video, i) => (
                            <SectionVideoCard
                                key={video.id}
                                video={video}
                                index={globalOffset + i + 1}
                                isCompleted={!!progress[video.id]}
                                url={videoUrls[video.id] || video.url}
                                materialUrl={video.materials?.[0]?.url}
                                onToggleProgress={onToggleProgress}
                            />
                        ))}
                    </div>

                    {/* Barra de scroll indicadora */}
                    <div className="mt-1 h-1 bg-slate-100 rounded-full overflow-hidden">
                        <div
                            className={`h-full bg-gradient-to-r ${section.color} rounded-full transition-all duration-500`}
                            style={{ width: `${(sectionVideos.filter(v => !!progress[v.id]).length / sectionVideos.length) * 100}%` }}
                        />
                    </div>
                </div>
            );
        })}

    </div>
    );
};

/* ──────────────────────────────────────────────
   Panel: Aula Virtual
   ────────────────────────────────────────────── */
export const VirtualClassroomPanel: React.FC = () => (
    <div className="animate-fadeIn">
        <SectionHeader
            title="🎓 Aula Virtual GESSOF"
            description="Accede a todos los materiales de estudio, tareas, entregas de proyectos y recursos complementarios organizados por alumno e instructor."
        />
        <div className="bg-white border border-slate-200 rounded-2xl p-10 max-w-2xl mx-auto text-center shadow-sm">
            <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <i className="fab fa-github text-3xl text-slate-700"></i>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Repositorio GitHub GESSOF</h3>
            <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                Nuestro aula virtual está alojada en GitHub, proporcionando un espacio colaborativo y organizado para el aprendizaje y desarrollo de proyectos.
            </p>
            <a
                href={CONFIG.githubRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#EA4B71] to-[#c9325a] text-white font-bold py-3 px-6 rounded-xl hover:opacity-90 transition-opacity shadow-md"
            >
                <i className="fab fa-github"></i> Acceder al Aula Virtual
            </a>
        </div>
    </div>
);

/* ──────────────────────────────────────────────
   Panel: Estudiantes (admin)
   ────────────────────────────────────────────── */
interface StudentsPanelProps {
    students: Student[];
    onGeneratePdf: (studentId: string) => void;
    isLoading: boolean;
}

export const StudentsPanel: React.FC<StudentsPanelProps> = ({ students, onGeneratePdf, isLoading }) => (
    <div className="animate-fadeIn">
        <SectionHeader
            title="👥 Estudiantes GESSOF Academy"
            description="Gestión y seguimiento del progreso de cada estudiante en el programa."
        />
        {isLoading ? (
            <div className="text-center py-16">
                <div className="w-14 h-14 bg-[#EA4B71]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="fas fa-spinner fa-spin text-2xl text-[#EA4B71]"></i>
                </div>
                <p className="text-slate-400 font-medium">Cargando estudiantes...</p>
            </div>
        ) : students.length === 0 ? (
            <div className="text-center py-16 text-slate-400">
                <i className="fas fa-users text-4xl mb-3 block"></i>
                <p className="font-medium">No hay estudiantes registrados.</p>
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {students.map(student => (
                    <StudentCard key={student.id} student={student} onGeneratePdf={onGeneratePdf} />
                ))}
            </div>
        )}
    </div>
);

/* ──────────────────────────────────────────────
   Panel: Recursos
   ────────────────────────────────────────────── */
export const ResourcesPanel: React.FC = () => {
    const resources = [
        { href: 'https://meet.google.com/',     icon: 'fas fa-video',           title: 'Google Meet',    description: 'Clases virtuales en vivo' },
        { href: 'https://teams.microsoft.com/', icon: 'fas fa-users',           title: 'MS Teams',       description: 'Colaboración alternativa' },
        { href: CONFIG.githubRepo,              icon: 'fab fa-github',          title: 'GitHub GESSOF',  description: 'Repositorio de código y materiales' },
        { href: CONFIG.textosIA,                icon: 'fas fa-file-alt',        title: 'Textos IA',      description: 'Material de estudio para los quiz' },
        { href: CONFIG.quizIA,                  icon: 'fas fa-question-circle', title: 'Quiz IA',        description: 'Evaluaciones del programa' },
        { href: 'https://n8n.io/',              icon: 'fas fa-project-diagram', title: 'n8n.io',         description: 'Plataforma oficial de n8n' },
    ];

    return (
        <div className="animate-fadeIn">
            <SectionHeader
                title="📖 Recursos del Programa"
                description="Herramientas, plataformas y materiales esenciales para tu aprendizaje en n8n."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                {resources.map(r => (
                    <ResourceCard key={r.title} href={r.href} icon={r.icon} title={r.title} description={r.description} />
                ))}
            </div>
        </div>
    );
};

/* ──────────────────────────────────────────────
   Panel: Calendario
   ────────────────────────────────────────────── */
export const CalendarPanel: React.FC = () => {
    const schedule = [
        { fase: 'Sesión 1 — Introducción y Fundamentos',       dates: '29 Sep 2024', icon: 'fas fa-rocket' },
        { fase: 'Sesión 2 — Integraciones Esenciales',         dates: '30 Sep 2024', icon: 'fas fa-link' },
        { fase: 'Sesión 3 — CRM y Primeros Pasos con IA',      dates: '1 Oct 2024',  icon: 'fas fa-table' },
        { fase: 'Sesión 4 — Manejo de Datos para IA',          dates: '2 Oct 2024',  icon: 'fas fa-database' },
        { fase: 'Sesión 5 — Creación de tu Primer Chatbot',    dates: '3 Oct 2024',  icon: 'fas fa-robot' },
        { fase: 'Sesión 6 — Chatbots Web y Web Scraping',      dates: '6 Oct 2024',  icon: 'fas fa-globe' },
        { fase: 'Sesión 7 — Funcionalidad Avanzada (RAG)',     dates: '7 Oct 2024',  icon: 'fas fa-code' },
        { fase: 'Sesión 8 — Despliegue y Conexiones Pro',      dates: '8 Oct 2024',  icon: 'fas fa-server' },
        { fase: 'Sesión 9 — Integración con WhatsApp',         dates: '9 Oct 2024',  icon: 'fas fa-comment' },
        { fase: 'Sesión 10 — Estrategia de Negocio y Cierre',  dates: '10 Oct 2024', icon: 'fas fa-chart-line' },
    ];

    return (
        <div className="animate-fadeIn">
            <SectionHeader
                title="📅 Calendario del Programa"
                description="Cronograma completo de las 10 sesiones de capacitación en n8n."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {schedule.map((item, i) => (
                    <div key={item.fase} className="bg-white border border-slate-200 rounded-xl px-5 py-4 flex items-center gap-4 shadow-sm hover:border-[#EA4B71]/40 hover:shadow-md transition-all">
                        <div className="w-10 h-10 bg-gradient-to-br from-[#EA4B71] to-[#c9325a] rounded-xl flex items-center justify-center flex-shrink-0">
                            <i className={`${item.icon} text-white text-sm`}></i>
                        </div>
                        <div className="min-w-0">
                            <p className="font-semibold text-slate-800 text-sm truncate">{item.fase}</p>
                        </div>
                        <span className="ml-auto text-xs font-bold text-[#EA4B71] bg-[#EA4B71]/10 rounded-full px-2 py-0.5 flex-shrink-0">
                            #{i + 1}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};
