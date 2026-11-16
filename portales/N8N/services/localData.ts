/**
 * Datos del portal N8N guardados en el navegador (localStorage).
 *
 * Reemplaza la conexión anterior a Google Sheets / Apps Script: no hay base de datos
 * ni servicios externos. Los usuarios se toman del almacén local del portal principal
 * (misma origen), así que quien inicia sesión allí también puede hacerlo aquí.
 */
import { Student, User, VideoText } from '../types';
import { ALL_VIDEOS } from '../constants';

const PORTAL_STORE_KEY = 'academy_store_v1';
const VIDEO_URLS_KEY = 'n8n_video_urls_v1';
const VIDEO_TEXTS_KEY = 'n8n_video_texts_v1';
const MAX_TEXT_BYTES = 200 * 1024;
const YOUTUBE_URL = /^https:\/\/(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/)[\w-]{11}([&?#].*)?$/;

type PortalProfile = { id: string; name: string; email?: string; role?: string; system_role?: string; skills?: string[] };

const readJson = <T>(key: string, fallback: T): T => {
    try {
        const value = JSON.parse(window.localStorage.getItem(key) || 'null');
        return value ?? fallback;
    } catch {
        return fallback;
    }
};

const writeJson = (key: string, value: unknown) => {
    try {
        window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
        throw new Error('No hay espacio suficiente en el almacenamiento del navegador.');
    }
};

const portalProfiles = (): PortalProfile[] => {
    const store = readJson<{ profiles?: PortalProfile[] }>(PORTAL_STORE_KEY, {});
    return Array.isArray(store.profiles) ? store.profiles : [];
};

const toRole = (profile: PortalProfile) => (profile.system_role === 'admin' ? 'Administrador' : 'Estudiante');

const progressOf = (email: string): { [key: string]: boolean } =>
    readJson<{ [key: string]: boolean }>(`academy_progress_${email}`, {});

export const loginUser = async (email: string): Promise<{ status: string; user?: User; message?: string }> => {
    const mail = email.trim().toLowerCase();
    const profile = portalProfiles().find(p => (p.email || '').toLowerCase() === mail);
    if (!profile) return { status: 'not_found' };
    return { status: 'success', user: { name: profile.name, email: mail, role: toRole(profile) } };
};

export const getAllStudents = async (): Promise<{ status: string; students?: Student[]; message?: string }> => {
    const total = ALL_VIDEOS.length;
    const students = portalProfiles().map(profile => {
        const email = (profile.email || '').toLowerCase();
        const fase1Progress = progressOf(email);
        const completed = Object.values(fase1Progress).filter(Boolean).length;
        return {
            id: String(profile.id), name: profile.name, role: toRole(profile), email, skills: profile.skills || [],
            progress: total > 0 ? Math.round((completed / total) * 100) : 0,
            fase1Progress, fase2Progress: {}, joinDate: ''
        };
    });
    return { status: 'success', students };
};

/** El progreso ya se guarda localmente en App; se conserva la firma para no cambiar el flujo. */
export const saveProgress = async (_data: { action: string; email: string; globalProgress: string; fase1Progress: { [key: string]: boolean } }) => {};

export const getVideoUrls = async (): Promise<{ status: string; urls?: { [key: string]: string } }> =>
    ({ status: 'success', urls: readJson<{ [key: string]: string }>(VIDEO_URLS_KEY, {}) });

export const saveVideoUrl = async (videoId: string, url: string) => {
    const clean = url.trim();
    if (clean && !YOUTUBE_URL.test(clean)) throw new Error('Ingresa un enlace público de YouTube (youtube.com/watch?v=… o youtu.be/…).');
    const urls = readJson<{ [key: string]: string }>(VIDEO_URLS_KEY, {});
    if (clean) urls[videoId] = clean; else delete urls[videoId];
    writeJson(VIDEO_URLS_KEY, urls);
};

// --- TEXTOS DE ESTUDIO (para generar quizzes) ---

export const uploadTextFile = async (file: File): Promise<{ status: string; fileUrl?: string; message?: string }> => {
    if (!/\.(txt|md)$/i.test(file.name) && !file.type.startsWith('text/')) {
        return { status: 'error', message: 'Solo se admiten archivos de texto (.txt o .md).' };
    }
    if (file.size > MAX_TEXT_BYTES) return { status: 'error', message: 'El archivo supera 200 KB.' };
    const content = await file.text();
    return { status: 'success', fileUrl: `data:text/plain;charset=utf-8,${encodeURIComponent(content)}` };
};

export const getVideoTexts = async (): Promise<{ status: string; textsByVideoId?: { [key: string]: VideoText[] } }> =>
    ({ status: 'success', textsByVideoId: readJson<{ [key: string]: VideoText[] }>(VIDEO_TEXTS_KEY, {}) });

export const getFileContent = async (fileUrl: string): Promise<{ status: string; content?: string; message?: string }> => {
    const prefix = 'data:text/plain;charset=utf-8,';
    if (fileUrl.startsWith(prefix)) return { status: 'success', content: decodeURIComponent(fileUrl.slice(prefix.length)) };
    return { status: 'error', message: 'El material no es un texto guardado en este navegador.' };
};

export const addVideoText = async (videoId: string, fileName: string, fileUrl: string) => {
    const texts = readJson<{ [key: string]: VideoText[] }>(VIDEO_TEXTS_KEY, {});
    texts[videoId] = [...(texts[videoId] || []), { fileName: fileName.trim().slice(0, 120), fileUrl }];
    writeJson(VIDEO_TEXTS_KEY, texts);
};

export const deleteVideoText = async (videoId: string, fileUrl: string) => {
    const texts = readJson<{ [key: string]: VideoText[] }>(VIDEO_TEXTS_KEY, {});
    texts[videoId] = (texts[videoId] || []).filter(text => text.fileUrl !== fileUrl);
    writeJson(VIDEO_TEXTS_KEY, texts);
};
