
import React from 'react';
import { Video, Student, User, VideoText } from '../types';
import { Icon } from './UI';
import { playInPortal } from '../services/youtube';

interface VideoCardProps {
    video: Video;
    phase: 'n8n' | 'vibe';
    isCompleted: boolean;
    index: number;
    url?: string;
    texts: VideoText[];
    user: User | null;
    onEditUrl: (videoId: string) => void;
    onManageTexts: (videoId: string) => void;
    onGenerateQuiz: (videoId: string) => void;
    onToggleProgress: (videoId: string) => void;
}

export const VideoCard: React.FC<VideoCardProps> = ({
    video, phase, isCompleted, index, url, texts, user, onEditUrl, onManageTexts, onGenerateQuiz, onToggleProgress
}) => {
    const hasUrl   = url && url.trim() !== '';
    const hasTexts = texts && texts.length > 0;

    const thumbFrom = phase === 'n8n' ? '#EA4B71' : '#10b981';
    const thumbTo   = phase === 'n8n' ? '#c9325a' : '#047857';

    return (
        <div className={`group rounded-3xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1.5 ${
            isCompleted
                ? 'shadow-[0_0_0_2px_#6ee7b7,0_8px_30px_-4px_rgba(16,185,129,0.25)] bg-white'
                : 'shadow-[0_2px_12px_rgba(0,0,0,0.07)] hover:shadow-[0_8px_30px_rgba(0,153,216,0.18)] bg-white border border-slate-100'
        }`}>

            {/* Thumbnail */}
            <div
                className="aspect-video relative select-none overflow-hidden flex items-center justify-center"
                style={{ background: `linear-gradient(135deg, ${thumbFrom}, ${thumbTo})` }}
            >
                {/* Logo n8n centrado */}
                <svg viewBox="0 0 220 170" xmlns="http://www.w3.org/2000/svg" className="w-24 h-16 opacity-90 drop-shadow-md">
                    <circle cx="32" cy="80" r="22" fill="none" stroke="white" strokeWidth="10" strokeLinecap="round"/>
                    <line x1="54" y1="80" x2="76" y2="80" stroke="white" strokeWidth="10" strokeLinecap="round"/>
                    <circle cx="98" cy="80" r="22" fill="none" stroke="white" strokeWidth="10"/>
                    <path d="M120 80 C148 80 148 38 168 38" fill="none" stroke="white" strokeWidth="10" strokeLinecap="round"/>
                    <path d="M120 80 C148 80 148 122 168 122" fill="none" stroke="white" strokeWidth="10" strokeLinecap="round"/>
                    <circle cx="190" cy="38" r="22" fill="none" stroke="white" strokeWidth="10"/>
                    <circle cx="190" cy="122" r="22" fill="none" stroke="white" strokeWidth="10"/>
                </svg>

                {/* Badge número */}
                <div
                    className="absolute top-3 left-3 text-white text-[11px] font-black px-2.5 py-1 rounded-full shadow-md"
                    style={{ background: `linear-gradient(135deg, ${thumbFrom}, ${thumbTo})` }}
                >
                    Clase {index}
                </div>

                {/* Badge duración */}
                <div className="absolute top-3 right-3 bg-white/85 backdrop-blur-sm text-slate-600 text-[11px] font-semibold px-2.5 py-1 rounded-full border border-white/60 shadow-sm">
                    <i className="fas fa-clock mr-1 opacity-60"></i>{video.duration}
                </div>

                {/* Check completado */}
                {isCompleted && (
                    <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg ring-2 ring-white">
                        <i className="fas fa-check text-xs"></i>
                    </div>
                )}

                {/* Edit URL (admin) */}
                {user?.role === 'Administrador' && (
                    <button
                        onClick={() => onEditUrl(video.id)}
                        className="absolute bottom-3 left-3 bg-white/85 hover:bg-[#EA4B71] hover:text-white text-slate-500 text-[11px] font-semibold px-2.5 py-1 rounded-full border border-white/60 backdrop-blur-sm transition-all shadow-sm"
                    >
                        <i className="fas fa-edit mr-1"></i>URL
                    </button>
                )}
            </div>

            {/* Línea de acento */}
            <div
                className="h-[3px] w-full"
                style={{ background: isCompleted ? 'linear-gradient(90deg,#34d399,#10b981)' : `linear-gradient(90deg,${thumbFrom},${thumbTo})`, opacity: isCompleted ? 1 : 0.5 }}
            />

            {/* Contenido */}
            <div className="p-5 flex flex-col flex-1">
                <h4 className="font-bold text-slate-800 text-[15px] mb-1 leading-snug tracking-tight">{video.title}</h4>
                <p className="text-[13px] text-slate-400 mb-4 flex-1 leading-relaxed">{video.description}</p>

                {/* Botón Ver clase */}
                <a
                    href={hasUrl ? url : undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => (hasUrl ? playInPortal(e, url, video.title) : e.preventDefault())}
                    aria-disabled={!hasUrl}
                    className={`w-full text-[13px] font-bold py-2.5 px-3 rounded-2xl flex items-center justify-center gap-2 transition-all mb-2 ${
                        hasUrl
                            ? 'text-white shadow-md hover:shadow-lg hover:brightness-110 active:scale-95'
                            : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                    }`}
                    style={hasUrl ? { background: `linear-gradient(135deg, ${thumbFrom}, ${thumbTo})` } : {}}
                >
                    <i className="fas fa-play text-[10px]"></i> Ver clase
                </a>

                {/* Botón Material */}
                <div className="flex gap-2 mb-3">
                    {video.materials && video.materials.length > 0 ? (
                        <a
                            href={video.materials[0].url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 text-[13px] font-semibold py-2 px-2 rounded-2xl bg-slate-50 hover:bg-[#EA4B71]/10 text-slate-500 hover:text-[#EA4B71] border border-slate-200 hover:border-[#EA4B71]/40 transition-all active:scale-95 flex items-center justify-center gap-1.5"
                        >
                            <i className="fas fa-desktop text-[11px]"></i> Material
                        </a>
                    ) : (
                        <span className="flex-1 text-[13px] font-semibold py-2 px-2 rounded-2xl bg-slate-50 text-slate-300 border border-slate-200 flex items-center justify-center gap-1.5 cursor-not-allowed">
                            <i className="fas fa-desktop text-[11px]"></i> Material
                        </span>
                    )}
                </div>

                {/* Estado */}
                <button
                    onClick={() => onToggleProgress(video.id)}
                    className={`w-full flex items-center gap-2.5 p-3 rounded-2xl border-2 transition-all cursor-pointer active:scale-95 ${
                        isCompleted
                            ? 'bg-emerald-50 border-emerald-200 hover:bg-emerald-100'
                            : 'bg-slate-50 border-dashed border-slate-200 hover:border-[#EA4B71]/50 hover:bg-[#EA4B71]/5'
                    }`}
                >
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                        isCompleted ? 'bg-emerald-500 border-emerald-500' : 'border-slate-300'
                    }`}>
                        {isCompleted && <i className="fas fa-check text-white" style={{ fontSize: '9px' }}></i>}
                    </div>
                    <span className={`text-[13px] font-semibold ${isCompleted ? 'text-emerald-600' : 'text-slate-400'}`}>
                        {isCompleted ? 'Clase completada' : 'Marcar como completada'}
                    </span>
                </button>
            </div>
        </div>
    );
};


interface StudentCardProps {
    student: Student;
    onGeneratePdf: (studentId: string) => void;
}

export const StudentCard: React.FC<StudentCardProps> = ({ student, onGeneratePdf }) => (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center transition-all duration-300 hover:shadow-xl hover:border-[#EA4B71]/40 hover:-translate-y-1">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#EA4B71] to-[#c9325a] mx-auto mb-4 flex items-center justify-center text-4xl border-4 border-slate-100 shadow-md">
            {student.icon || '👨‍🎓'}
        </div>
        <h3 className="text-xl font-bold text-slate-900">{student.name}</h3>
        <p className="text-slate-400 text-sm mb-4">{student.role}</p>
        {student.skills && student.skills.length > 0 && (
            <div className="flex flex-wrap justify-center gap-2 mb-4">
                {student.skills.map(skill => (
                    <span key={skill} className="bg-[#EA4B71]/10 text-[#EA4B71] text-xs font-semibold px-2.5 py-1 rounded-full border border-[#EA4B71]/20">
                        {skill}
                    </span>
                ))}
            </div>
        )}
        <div className="space-y-2 text-left mb-4">
            <div className="flex justify-between text-sm">
                <span className="text-slate-500 font-medium">Progreso General:</span>
                <span className="font-bold text-[#EA4B71]">{student.progress}%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
                <div
                    className="bg-gradient-to-r from-[#EA4B71] to-[#c9325a] h-2 rounded-full transition-all duration-500"
                    style={{ width: `${student.progress}%` }}
                />
            </div>
        </div>
        <button
            onClick={() => onGeneratePdf(student.id)}
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2.5 px-4 rounded-xl transition-colors text-sm flex items-center justify-center gap-2"
        >
            <Icon name="fas fa-file-pdf" /> Generar Reporte
        </button>
    </div>
);


interface ResourceCardProps {
    icon: string;
    title: string;
    description: string;
    href?: string;
}

export const ResourceCard: React.FC<ResourceCardProps> = ({ icon, title, description, href }) => {
    const content = (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center transition-all duration-300 hover:shadow-xl hover:border-[#EA4B71]/40 hover:-translate-y-1 h-full flex flex-col items-center justify-center gap-3">
            <div className="w-14 h-14 bg-gradient-to-br from-[#EA4B71]/10 to-[#EA4B71]/10 rounded-2xl flex items-center justify-center border border-[#EA4B71]/20">
                <i className={`${icon} text-2xl text-[#EA4B71]`}></i>
            </div>
            <h3 className="text-lg font-bold text-slate-900">{title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
        </div>
    );
    return href
        ? <a href={href} target="_blank" rel="noopener noreferrer">{content}</a>
        : <div>{content}</div>;
};



