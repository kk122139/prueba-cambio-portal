
import React from 'react';

export const EvaluationPanel: React.FC = () => {
    return (
        <div className="animate-fadeIn flex flex-col items-center justify-center py-20 text-center gap-6">
            <div className="w-20 h-20 rounded-full bg-[#EA4B71]/10 flex items-center justify-center text-4xl text-[#EA4B71]">
                <i className="fas fa-clipboard-check"></i>
            </div>
            <div>
                <h2 className="text-2xl font-black text-slate-900 mb-2">Evaluación</h2>
                <p className="text-slate-500 text-base max-w-md">
                    Próximamente podrás evaluar tu progreso y conocimientos del curso de N8N.
                </p>
            </div>
        </div>
    );
};
