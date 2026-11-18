
import React from 'react';

export const Icon: React.FC<{ name: string; className?: string }> = ({ name, className }) => (
    <i className={`${name} ${className || ''}`}></i>
);

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
    wide?: boolean;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children, wide = false }) => {
    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={onClose}
        >
            <div
                className={`bg-white border border-slate-200 rounded-2xl ${wide ? 'max-w-4xl' : 'max-w-lg'} w-full relative flex flex-col max-h-[90vh] shadow-2xl`}
                onClick={e => e.stopPropagation()}
            >
                {/* Header del modal */}
                <div className="flex justify-between items-center px-6 py-4 border-b border-slate-200 flex-shrink-0">
                    <h3 className="text-lg font-bold text-slate-900">{title}</h3>
                    <button
                        onClick={onClose}
                        className="w-8 h-8 rounded-full bg-slate-100 hover:bg-red-50 hover:text-red-500 text-slate-400 flex items-center justify-center transition-colors"
                    >
                        <i className="fas fa-times text-sm"></i>
                    </button>
                </div>
                {/* Cuerpo del modal */}
                <div className="overflow-y-auto px-6 py-5">
                    {children}
                </div>
            </div>
        </div>
    );
};

interface NotificationProps {
    message: string;
    type: 'success' | 'error' | 'info' | 'warning';
}

export const Notification: React.FC<NotificationProps> = ({ message, type }) => {
    const config = {
        success: { bg: 'bg-emerald-500', icon: 'fas fa-check-circle' },
        error:   { bg: 'bg-red-500',     icon: 'fas fa-times-circle' },
        warning: { bg: 'bg-amber-500',   icon: 'fas fa-exclamation-triangle' },
        info:    { bg: 'bg-[#EA4B71]',   icon: 'fas fa-info-circle' },
    };
    const { bg, icon } = config[type];

    return (
        <div className={`fixed top-24 right-6 ${bg} text-white py-3 px-5 rounded-xl shadow-xl z-50 animate-slideInRight flex items-center gap-2.5 max-w-sm`}>
            <i className={`${icon} text-lg flex-shrink-0`}></i>
            <span className="text-sm font-semibold">{message}</span>
        </div>
    );
};
