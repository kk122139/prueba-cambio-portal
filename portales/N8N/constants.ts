
import { Video, Student } from './types';

export const CONFIG = {
  startDateFase1: new Date('2024-09-29T11:00:00'),
  githubRepo: 'https://github.com/GESSOF/IA_PORTAL_GESSOF',
  textosIA: 'https://github.com/GESSOF/IA_PORTAL_GESSOF/tree/main/TEXTOS_IA',
  quizIA: 'https://github.com/GESSOF/IA_PORTAL_GESSOF/tree/main/QUIZ_IA',
  SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbyfzc1cFHerabS1zOOAkWni3caRhMsKVwptA5DQrXBXZ78qOykqXL9OfUdKH73BwE25Yw/exec',
};

export const TABS: { id: any; icon: string; label: string }[] = [
    { id: 'overview',     icon: 'fas fa-house',              label: 'Inicio'       },
    { id: 'tools',        icon: 'fas fa-screwdriver-wrench', label: 'Herramientas' },
    { id: 'fase1',        icon: 'fas fa-circle-play',        label: 'Curso'        },
    { id: 'glossary',     icon: 'fas fa-book',               label: 'Glosario'     },
];

export const VIDEOS_FASE1_N8N: Video[] = [
    { id: 'n8n-01', title: 'Introducción y Fundamentos',            description: 'Bienvenida, Roadmap y exploración de la interfaz n8n',              duration: '60 min', date: '29 Sep', icon: '🚀', url: '', topics: ['Interfaz n8n', 'Conceptos básicos', 'Triggers', 'Primer workflow'],    materials: [{ name: 'Diapositivas Clase 1', url: 'https://drive.google.com/file/d/1rZm4wJzsnGroR883P0xPyRk2_cjGafaN/view?usp=sharing' }] },
    { id: 'n8n-02', title: 'Integraciones Esenciales',              description: 'Formularios Web, Calendarios y Email de confirmación',               duration: '60 min', date: '30 Sep', icon: '🔗', url: '', topics: ['Formularios Web', 'Cal.com', 'Email automation'],                       materials: [{ name: 'Diapositivas Clase 2', url: 'https://drive.google.com/file/d/1ukr044oDWcxDW3xJUWq-C1BnCHXW-JJ7/view?usp=sharing' }] },
    { id: 'n8n-03', title: 'CRM y Primeros Pasos con IA',           description: 'Google Sheets como CRM e introducción a nodos de IA',                duration: '60 min', date: '1 Oct',  icon: '📊', url: '', topics: ['Google Sheets CRM', 'API Keys', 'Prompting básico'],                   materials: [{ name: 'Diapositivas Clase 3', url: 'https://drive.google.com/file/d/1_6Jq5Q3D3yN41SjAtadWzyh29MV8TjB7/view?usp=sharing' }] },
    { id: 'n8n-04', title: 'Manejo de Datos para IA',               description: 'JSON, tipos de datos y manipulación para IA',                        duration: '60 min', date: '2 Oct',  icon: '🗃️', url: '', topics: ['JSON', 'Tipos de datos', 'Manipulación de datos'],                    materials: [{ name: 'Diapositivas Clase 4', url: 'https://drive.google.com/file/d/1XqGi562pVedIZ3zNW3zjSZfpW3EvL7Cr/view?usp=sharing' }] },
    { id: 'n8n-05', title: 'Creación de tu Primer Chatbot',         description: 'Nodos de chatbot y construcción para Telegram',                      duration: '60 min', date: '3 Oct',  icon: '🤖', url: '', topics: ['Nodos de chatbot', 'Telegram integration', 'Conversational AI'],      materials: [{ name: 'Diapositivas Clase 5', url: 'https://drive.google.com/file/d/1DWJqPqt3ZcYORLYYED92gH_45n58xOwX/view?usp=sharing' }] },
    { id: 'n8n-06', title: 'Chatbots Web y Web Scraping',           description: 'Implementar chatbot en web y técnicas de scraping',                  duration: '60 min', date: '6 Oct',  icon: '🌐', url: 'https://drive.google.com/file/d/1MeivcetJQWn4SjmTIEHp8Hr9_7SumbS1/view?usp=drive_link', topics: ['Chatbot web', 'Web scraping', 'Data extraction'],                      materials: [{ name: 'Diapositivas Clase 6', url: 'https://drive.google.com/file/d/1E4WWv-jcfqffT2Fzd5n_XSCSFTrE2F91/view?usp=sharing' }] },
    { id: 'n8n-07', title: 'Funcionalidad Avanzada (Código y RAG)', description: 'JavaScript en n8n y Retrieval-Augmented Generation',                 duration: '60 min', date: '7 Oct',  icon: '💻', url: '', topics: ['JavaScript functions', 'RAG implementation', 'Advanced workflows'],   materials: [{ name: 'Diapositivas Clase 7', url: 'https://drive.google.com/file/d/1cO15VQZbsNk57KaQsbm_90Iq7AggRWpZ/view?usp=sharing' }] },
    { id: 'n8n-08', title: 'Despliegue y Conexiones Pro',           description: 'Webhooks y autohospedaje en VPS',                                    duration: '60 min', date: '8 Oct',  icon: '🚀', url: 'https://drive.google.com/file/d/1w5F-7yvvKbRJTO1N5RdQGRgU_JHSDC-C/view?usp=drive_link', topics: ['Webhooks', 'VPS deployment', 'Production setup'],                      materials: [{ name: 'Diapositivas Clase 8', url: 'https://drive.google.com/file/d/1EjGlU0d-uif6okypwNfcMWbnAmaE3GE4/view?usp=sharing' }] },
    { id: 'n8n-09', title: 'Integración Profunda con WhatsApp',     description: 'API de WhatsApp con Evolution API',                                  duration: '60 min', date: '9 Oct',  icon: '💬', url: 'https://drive.google.com/file/d/1E46ldC7zqKuXU46p-p7kWRC8VtIPxSi-/view?usp=drive_link', topics: ['WhatsApp API', 'Evolution API', 'Messaging automation'],               materials: [{ name: 'Diapositivas Clase 9', url: 'https://drive.google.com/file/d/1F6I0XqR15Qdl3yvI_mBEGDrcWtcvoIOf/view?usp=sharing' }] },
];

export const ALL_VIDEOS = [...VIDEOS_FASE1_N8N];
