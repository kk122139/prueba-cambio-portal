
import React, { useState, useEffect } from 'react';
import { Icon } from './UI';

interface LoginFormProps {
    onLogin: (email: string) => void;
    isLoading: boolean;
}

const LoginForm: React.FC<LoginFormProps> = ({ onLogin, isLoading }) => {
    const [email, setEmail] = useState('');
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email && !isLoading) onLogin(email);
    };
    return (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-sm mx-auto shadow-sm">
            <h3 className="text-lg font-bold mb-4 text-center text-slate-800 flex items-center justify-center gap-2">
                <i className="fas fa-user-circle text-[#EA4B71]"></i>
                Acceso de Estudiante
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-semibold text-slate-600 mb-1">Correo electrónico</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full border border-slate-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#EA4B71]/30 focus:border-[#EA4B71] text-slate-900 bg-white disabled:opacity-50 transition-all"
                        placeholder="tu@email.com"
                        required
                        disabled={isLoading}
                    />
                </div>
                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-[#EA4B71] to-[#c9325a] text-white font-bold py-3 px-4 rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed shadow-md"
                >
                    {isLoading
                        ? <><Icon name="fas fa-spinner fa-spin" /> Ingresando...</>
                        : <><Icon name="fas fa-sign-in-alt" /> Ingresar</>
                    }
                </button>
            </form>
        </div>
    );
};

interface CountdownProps {
    targetDate: Date;
    title: string;
}

const Countdown: React.FC<CountdownProps> = ({ targetDate, title }) => {
    const calculateTimeLeft = () => {
        const difference = +targetDate - +new Date();
        if (difference <= 0) return {};
        return {
            días:     Math.floor(difference / (1000 * 60 * 60 * 24)),
            horas:    Math.floor((difference / (1000 * 60 * 60)) % 24),
            minutos:  Math.floor((difference / 1000 / 60) % 60),
            segundos: Math.floor((difference / 1000) % 60),
        };
    };
    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
    useEffect(() => {
        const timer = setTimeout(() => setTimeLeft(calculateTimeLeft()), 1000);
        return () => clearTimeout(timer);
    });
    const entries = Object.entries(timeLeft);
    return (
        <div className="bg-[#EA4B71]/5 border border-[#EA4B71]/20 rounded-2xl p-6 max-w-xl mx-auto">
            <h3 className="text-sm font-semibold text-center text-slate-600 mb-4">{title}</h3>
            <div className="flex justify-center gap-6">
                {entries.length ? entries.map(([label, value]) => (
                    <div key={label} className="text-center">
                        <span className="block text-4xl font-black text-[#EA4B71]">{String(value).padStart(2, '0')}</span>
                        <span className="block text-xs uppercase text-slate-400 mt-1 font-semibold">{label}</span>
                    </div>
                )) : (
                    <span className="text-xl font-bold text-[#EA4B71]">¡El curso ha comenzado!</span>
                )}
            </div>
        </div>
    );
};

interface HeroComposition {
    LoginForm: React.FC<LoginFormProps>;
    Countdown: React.FC<CountdownProps>;
}

export const Hero: React.FC<{ children?: React.ReactNode }> & HeroComposition = () => {
    return (
        <section className="px-4 sm:px-6 lg:px-8 pt-4 pb-2 max-w-7xl mx-auto">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm px-8 py-8 md:px-12 md:py-10">

                {/* Badge */}
                <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#EA4B71] to-[#c9325a] text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-5">
                    <i className="fas fa-bolt"></i> N8N AUTOMATIZACIÓN
                </span>

                {/* Título */}
                <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight mb-3">
                    Aprende N8N
                </h1>

                {/* Descripción */}
                <p className="text-base md:text-lg text-slate-600 max-w-2xl leading-relaxed">
                    Domina la plataforma líder de automatización de flujos con inteligencia artificial.
                    Aprende a crear, integrar y escalar workflows profesionales con n8n.
                </p>

                {/* Separador */}
                <hr className="border-slate-200 my-7" />

                {/* Stats */}
                <div className="flex gap-8 md:gap-14 flex-wrap">
                    {[
                        { value: '9',   label: 'Sesiones'  },
                        { value: '9',   label: 'Videos'    },
                        { value: '~9h', label: 'Duración'  },
                        { value: '100%', label: 'Práctico'  },
                    ].map(({ value, label }) => (
                        <div key={label}>
                            <div className="text-2xl md:text-3xl font-black text-[#EA4B71]">{value}</div>
                            <div className="text-sm text-slate-400 font-medium mt-0.5">{label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

Hero.LoginForm = LoginForm;
Hero.Countdown = Countdown;
