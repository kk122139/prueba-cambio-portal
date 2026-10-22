/**
 * GESSOF Academy - Aplicación Principal
 * Portal: Git & GitHub
 */

const App = {

    async init() {
        console.log('🚀 Iniciando GESSOF Academy - Portal Git & GitHub...');

        try {
            ThemeManager.init();
            ProgressManager.init();
            VideoPlayer.init();
            this.initTabNavigation();

            const container = document.getElementById('section-clases');
            if (container) UIBuilder.showLoading(container);

            const success = await DataLoader.init();
            if (!success) throw new Error('No se pudieron cargar los datos del curso');

            const sections = DataLoader.getSections();
            UIBuilder.renderCourseSections(sections);

            this.loadGlossary();
            this.loadEvaluation();

            if (typeof Evaluation !== 'undefined') {
                Evaluation.init();
            }

            ProgressManager.syncVideoStates();
            ProgressManager.updateProgressBar();

            console.log('✅ Portal Git & GitHub cargado exitosamente');
            console.log(`📚 ${sections.length} secciones disponibles`);
            console.log(`🎥 ${DataLoader.getAllVideos().length} videos en total`);

        } catch (error) {
            console.error('❌ Error al inicializar la aplicación:', error);
            const container = document.getElementById('section-clases');
            if (container) {
                UIBuilder.showError(container, CONFIG.MESSAGES.ERROR_CSV + ' (Detalle: ' + error.message + ')');
            }
        }
    },

    async loadGlossary() {
        try {
            const data = await DataLoader.loadGlossary();
            if (data && data.length > 0) {
                UIBuilder.renderGlossary(data);
                UIBuilder.setupGlossarySearch(data);
            } else {
                console.warn('Glosario vacío o no parseado.');
            }
        } catch (error) {
            console.error('Error al iniciar el Glosario:', error);
        }
    },

    async loadEvaluation() {
        try {
            await DataLoader.loadEvaluation();
        } catch (error) {
            console.error('Error al cargar la Evaluación:', error);
        }
    },

    initTabNavigation() {
        window.switchMainTab = (event, sectionId) => {
            document.querySelectorAll('.main-content-section').forEach(s => s.classList.remove('active'));
            document.querySelectorAll('.main-nav-tab').forEach(t => t.classList.remove('active'));

            document.getElementById(sectionId).classList.add('active');
            event.currentTarget.classList.add('active');

            window.scrollTo({ top: 0, behavior: 'smooth' });
        };

        window.switchEvalTab = (event, tabId) => {
            document.querySelectorAll('.eval-tab-content').forEach(c => c.style.display = 'none');
            document.querySelectorAll('.eval-tab').forEach(t => t.classList.remove('active'));

            document.getElementById(tabId).style.display = 'block';
            event.currentTarget.classList.add('active');
        };
    }
};

const ThemeManager = {
    init() {
        if (localStorage.getItem(CONFIG.STORAGE_KEYS.THEME) === 'dark') {
            document.body.classList.add('dark');
        }

        window.toggleTheme = () => {
            document.body.classList.toggle('dark');
            const isDark = document.body.classList.contains('dark');
            localStorage.setItem(CONFIG.STORAGE_KEYS.THEME, isDark ? 'dark' : 'light');
        };
    }
};

document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
