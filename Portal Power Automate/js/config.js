/**
 * GESSOF Academy - Portal de Aprendizaje
 * Archivo de Configuración Global
 * Portal: Power Automate de Cero a Experto
 */

const CONFIG = {
    // Claves de almacenamiento local
    STORAGE_KEYS: {
        PROGRESS: 'powerautomate_progress_v1',
        THEME: 'powerautomate_theme_v1',
        USER: 'powerautomate_user_id',
        IMPORTANT_VIDEOS: 'powerautomate_important_videos_v1'
    },

    // Nombres descriptivos para las 7 secciones
    SECTION_NAMES: {
        1: 'Introducción al Curso y Automatización',
        2: 'Fundamentos de Power Platform y Entornos',
        3: 'Diseño y Creación de Flujos de Nube',
        4: 'Automatización de Procesos de Aprobación',
        5: 'Power Automate Desktop (RPA)',
        6: 'Funciones, Operaciones y Gestión de Errores',
        7: 'Gestión del Ciclo de Vida y Azure DevOps (ALM)'
    },

    PATHS: {
        DRIVE_CSV: './Drive.txt',
        SUMMARIES: './Resumenes/',
    },

    // Configuración de Google Drive
    DRIVE: {
        VIDEO_EMBED_URL: 'https://drive.google.com/file/d/{FILE_ID}/preview',
        FILE_VIEW_URL: 'https://drive.google.com/file/d/{FILE_ID}/view'
    },

    // Tipos de archivo reconocidos
    FILE_TYPES: {
        VIDEO: ['mp4', 'avi', 'mkv', 'mov'],
        SUBTITLE: ['srt', 'vtt'],
        DOCUMENT: ['pdf', 'doc', 'docx'],
        IMAGE: ['jpg', 'jpeg', 'png', 'gif', 'webp'],
        WEB: ['html', 'htm'],
        ARCHIVE: ['zip', 'rar', '7z'],
        SPREADSHEET: ['xls', 'xlsx', 'csv']
    },

    // Configuración de UI
    UI: {
        CAROUSEL_SCROLL_AMOUNT: 320,
        ANIMATION_DURATION: 300,
        SKELETON_DELAY: 500
    },

    // Mensajes del sistema
    MESSAGES: {
        LOADING: 'Cargando contenido del curso de Power Automate...',
        ERROR_CSV: 'Error al cargar los datos del curso. Por favor, recarga la página.',
        ERROR_SUMMARY: 'No se pudo cargar el resumen de esta clase.',
        NO_VIDEOS: 'No hay videos disponibles en esta sección.',
        WELCOME: '¡Bienvenido al Portal de Power Automate!',
        BYE_COURSE: '¡Felicidades por completar el curso de Power Automate!'
    }
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
