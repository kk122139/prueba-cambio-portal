
import React from 'react';
import { User, TabId } from '../types';
import { ALL_VIDEOS, TABS } from '../constants';
import { Icon } from './UI';

interface HeaderProps {
    user: User | null;
    progress: { [key: string]: boolean };
    onLogout: () => void;
    activeTab: TabId;
    setActiveTab: (tabId: TabId) => void;
    isDarkMode: boolean;
    onToggleDark: () => void;
}

export const Header: React.FC<HeaderProps> = ({ user, progress, onLogout, activeTab, setActiveTab, isDarkMode, onToggleDark }) => {
    const completed = ALL_VIDEOS.filter(v => !!progress[v.id]).length;
    const total = ALL_VIDEOS.length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    const visibleTabs = user?.role === 'Administrador'
        ? TABS
        : TABS.filter(tab => tab.id !== 'students');

    return (
        <header className="px-4 sm:px-6 lg:px-8 pt-4 pb-2 max-w-7xl mx-auto w-full">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm px-5 py-2 flex items-center gap-4">

                {/* Logo n8n */}
                <div className="w-10 h-10 flex-shrink-0">
                    <svg viewBox="0 0 220 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                        {/* Nodo izquierdo 1 */}
                        <circle cx="32" cy="90" r="22" fill="none" stroke="#EA4B71" strokeWidth="10" strokeLinecap="round"/>
                        {/* Conector izq-medio */}
                        <line x1="54" y1="90" x2="76" y2="90" stroke="#EA4B71" strokeWidth="10" strokeLinecap="round"/>
                        {/* Nodo izquierdo 2 */}
                        <circle cx="98" cy="90" r="22" fill="none" stroke="#EA4B71" strokeWidth="10"/>
                        {/* Conector medio → arriba-derecha */}
                        <path d="M120 90 C148 90 148 48 168 48" fill="none" stroke="#EA4B71" strokeWidth="10" strokeLinecap="round"/>
                        {/* Conector medio → abajo-derecha */}
                        <path d="M120 90 C148 90 148 132 168 132" fill="none" stroke="#EA4B71" strokeWidth="10" strokeLinecap="round"/>
                        {/* Nodo derecho arriba */}
                        <circle cx="190" cy="48" r="22" fill="none" stroke="#EA4B71" strokeWidth="10"/>
                        {/* Nodo derecho abajo */}
                        <circle cx="190" cy="132" r="22" fill="none" stroke="#EA4B71" strokeWidth="10"/>
                        {/* Texto n8n */}
                        <text x="111" y="190" textAnchor="middle" fontSize="44" fontWeight="700" fontFamily="Arial,sans-serif" fill="#1a1a1a" letterSpacing="1">n8n</text>
                    </svg>
                </div>

                {/* Tabs de navegación */}
                <nav className="flex items-center gap-0.5 overflow-x-auto flex-1 min-w-0 scrollbar-hide">
                    {visibleTabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => {
                                setActiveTab(tab.id);
                                window.location.hash = tab.id;
                            }}
                            className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-200 whitespace-nowrap ${
                                activeTab === tab.id
                                    ? 'bg-gradient-to-r from-[#EA4B71] to-[#c9325a] text-white shadow-md'
                                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
                            }`}
                        >
                            <Icon name={tab.icon} />
                            <span>{tab.label}</span>
                        </button>
                    ))}
                </nav>

                {/* Progreso */}
                <div className="flex flex-col gap-0.5 flex-shrink-0 min-w-[110px]">
                    <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-slate-500">Tu Progreso</span>
                        <span className={`text-[11px] font-black ${percentage === 100 ? 'text-emerald-500' : 'text-[#EA4B71]'}`}>{percentage}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div
                            className={`h-full rounded-full transition-all duration-500 ${percentage === 100 ? 'bg-emerald-500' : 'bg-gradient-to-r from-[#EA4B71] to-[#c9325a]'}`}
                            style={{ width: `${percentage}%` }}
                        />
                    </div>
                </div>

                {/* Usuario */}
                {user ? (
                    <div className="flex items-center gap-2 flex-shrink-0">
                        <button
                            onClick={onLogout}
                            title="Cerrar sesión"
                            className="flex items-center gap-2 bg-slate-100 hover:bg-red-50 hover:text-red-500 text-slate-600 rounded-full py-1.5 px-3 transition-all text-sm font-semibold"
                        >
                            <div className="w-6 h-6 rounded-full bg-[#EA4B71] flex items-center justify-center flex-shrink-0">
                                <i className="fas fa-user text-white text-[10px]"></i>
                            </div>
                            <span className="hidden sm:block">{user.name}</span>
                        </button>
                    </div>
                ) : (
                    <div className="flex items-center gap-2 bg-slate-100 rounded-full py-1.5 px-3 flex-shrink-0">
                        <div className="w-6 h-6 rounded-full bg-slate-400 flex items-center justify-center flex-shrink-0">
                            <i className="fas fa-user text-white text-[10px]"></i>
                        </div>
                        <span className="font-semibold text-slate-500 text-sm">Invitado</span>
                    </div>
                )}

                {/* Dark mode toggle */}
                <button
                    onClick={onToggleDark}
                    title={isDarkMode ? 'Modo claro' : 'Modo oscuro'}
                    className="w-8 h-8 rounded-full flex items-center justify-center transition-all flex-shrink-0 text-slate-400 hover:text-[#EA4B71] hover:bg-slate-100"
                >
                    <i className={`fas ${isDarkMode ? 'fa-sun' : 'fa-moon'} text-sm`}></i>
                </button>
            </div>
        </header>
    );
};

/* Navigation se mantiene como alias vacío por compatibilidad — ya integrado en Header */
export const Navigation: React.FC<{ activeTab: TabId; setActiveTab: (id: TabId) => void; user: User | null }> = () => null;

export const Footer: React.FC = () => null;

interface FloatingActionsProps {
    onExport: () => void;
    user: User | null;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ onExport, user }) => {
    if (user?.role !== 'Administrador') return null;
    return (
        <div className="fixed bottom-6 right-6 z-40">
            <button
                onClick={onExport}
                title="Exportar progreso global"
                className="w-14 h-14 rounded-full bg-gradient-to-br from-[#EA4B71] to-[#c9325a] text-white shadow-xl flex items-center justify-center text-xl transition-transform hover:scale-110"
            >
                <Icon name="fas fa-download" />
            </button>
        </div>
    );
};
