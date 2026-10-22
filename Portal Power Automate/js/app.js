/**
 * GESSOF Academy - Aplicación Principal
 * Portal: Power Automate de Cero a Experto
 * 
 * Orquestador principal que coordina el arranque y la interacción entre módulos.
 */

const App = {

    async init() {
        console.log('[APP] Iniciando GESSOF Academy - Portal Power Automate...');

        try {
            // 1. Inicializar Tema Claro / Oscuro
            ThemeManager.init();

            // 2. Inicializar Gestor de Progreso
            ProgressManager.init();

            // 3. Inicializar Reproductor de Video
            VideoPlayer.init();

            // 4. Inicializar Navegación de Pestañas
            this.initTabNavigation();

            // Mostrar spinner de carga interactivo
            const container = document.getElementById('section-clases');
            if (container) UIBuilder.showLoading(container);

            // 5. Cargar datos desde Drive.txt
            const success = await DataLoader.init();
            if (!success) throw new Error('No se pudieron parsear los datos del archivo Drive.txt');

            // 6. Generar dinámicamente las lecciones y carruseles
            const sections = DataLoader.getSections();
            UIBuilder.renderCourseSections(sections);

            // 7. Cargar el Glosario desde Glosario_Power_Automate.md
            this.loadGlossary();

            // 8. Sincronizar checkboxes de progreso y actualizar barra
            ProgressManager.syncVideoStates();
            ProgressManager.updateProgressBar();

            console.log('[APP] Portal cargado exitosamente.');
            console.log(`[APP] ${sections.length} secciones disponibles.`);
            console.log(`[APP] ${DataLoader.getAllVideos().length} videos en total.`);

        } catch (error) {
            console.error('[APP] Error crítico al inicializar la aplicación:', error);
            const container = document.getElementById('section-clases');
            if (container) {
                UIBuilder.showError(container, CONFIG.MESSAGES.ERROR_CSV + ' (Detalle técnico: ' + error.message + ')');
            }
        }
    },

    /**
     * Carga y renderiza los datos del glosario
     */
    async loadGlossary() {
        try {
            const data = await DataLoader.loadGlossary();
            if (data && data.length > 0) {
                UIBuilder.renderGlossary(data);
            } else {
                console.warn('[APP] Glosario vacío o con formato no reconocido.');
                const container = document.getElementById('glossaryContainer');
                if (container) {
                    container.innerHTML = `<div style="text-align:center; padding:3rem; color:var(--text-muted);"><p>No se encontraron términos en el glosario.</p></div>`;
                }
            }
        } catch (error) {
            console.error('[APP] Error al inicializar el Glosario:', error);
        }
    },

    /**
     * Inicializa la navegación por pestañas de la barra superior
     */
    initTabNavigation() {
        window.switchMainTab = (event, sectionId) => {
            // Desactivar todas las secciones
            document.querySelectorAll('.main-content-section').forEach(s => s.classList.remove('active'));
            // Desactivar todas las pestañas de navegación
            document.querySelectorAll('.main-nav-tab').forEach(t => t.classList.remove('active'));

            // Activar la seleccionada
            const sectionEl = document.getElementById(sectionId);
            if (sectionEl) sectionEl.classList.add('active');
            
            event.currentTarget.classList.add('active');

            // Volver automáticamente arriba suavemente
            window.scrollTo({ top: 0, behavior: 'smooth' });
        };
    }
};

/**
 * Theme Manager - Gestión del almacenamiento y conmutación de tema claro/oscuro
 */
const ThemeManager = {
    init() {
        const currentTheme = localStorage.getItem(CONFIG.STORAGE_KEYS.THEME);
        const iconEl = document.querySelector('button[onclick="toggleTheme()"] i');
        
        if (currentTheme === 'dark') {
            document.body.classList.add('dark');
            if (iconEl) {
                iconEl.className = 'fas fa-sun';
                iconEl.style.color = 'var(--accent-orange)';
            }
        }

        window.toggleTheme = () => {
            document.body.classList.toggle('dark');
            const isDark = document.body.classList.contains('dark');
            localStorage.setItem(CONFIG.STORAGE_KEYS.THEME, isDark ? 'dark' : 'light');
            
            // Actualizar icono del botón de forma fluida
            const icon = document.querySelector('button[onclick="toggleTheme()"] i');
            if (icon) {
                if (isDark) {
                    icon.className = 'fas fa-sun';
                    icon.style.color = 'var(--accent-orange)';
                } else {
                    icon.className = 'fas fa-moon';
                    icon.style.color = 'var(--text-muted)';
                }
            }
        };
    }
};

// Arrancar cuando el DOM esté completamente listo
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
