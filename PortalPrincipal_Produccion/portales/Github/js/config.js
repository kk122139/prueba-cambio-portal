/**
 * GESSOF Academy - Portal de Aprendizaje
 * Archivo de Configuración Global
 * Portal: Git & GitHub
 */

const CONFIG = {
    // Claves de almacenamiento local
    STORAGE_KEYS: {
        PROGRESS: 'github_progress_v1',
        THEME: 'github_theme_v1',
        USER: 'github_user_id',
        IMPORTANT_VIDEOS: 'github_important_videos_v1',
        EVALUATION_RESULTS: 'github_evaluation_results_v1'
    },

    PATHS: {
        DRIVE_CSV: './Dirve.txt',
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
        LOADING: 'Cargando contenido del curso...',
        ERROR_CSV: 'Error al cargar los datos del curso. Por favor, recarga la página.',
        ERROR_SUMMARY: 'No se pudo cargar el resumen de esta clase.',
        NO_VIDEOS: 'No hay videos disponibles en esta sección.',
        WELCOME: '¡Bienvenido al Portal de Git & GitHub!'
    }
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
