/**
 * GESSOF Academy - Progress Manager
 * Módulo para gestionar el progreso del usuario y sincronizar checkboxes en tres niveles
 */

const ProgressManager = {
    watchedVideos: [],
    userId: 'Invitado',

    init() {
        this.loadFromStorage();
        this.updateUserDisplay();
        this.updateProgressBar();
    },

    loadFromStorage() {
        this.watchedVideos = JSON.parse(
            localStorage.getItem(CONFIG.STORAGE_KEYS.PROGRESS) || '[]'
        );
        this.userId = localStorage.getItem(CONFIG.STORAGE_KEYS.USER) || 'Invitado';
    },

    saveToStorage() {
        localStorage.setItem(CONFIG.STORAGE_KEYS.PROGRESS, JSON.stringify(this.watchedVideos));
        localStorage.setItem(CONFIG.STORAGE_KEYS.USER, this.userId);
        // Notificar al portal principal para que actualice la barra de progreso en vivo
        if (window.parent !== window) {
            window.parent.postMessage({ type: 'VIDEO_WATCHED' }, '*');
        }
    },

    /**
     * Sincroniza el estado visual de los checkboxes (Videos, Secciones y Curso Global)
     */
    syncVideoStates() {
        // 1. Sincronizar checkboxes en tarjetas individuales de video
        const cards = document.querySelectorAll('.video-card');
        cards.forEach(card => {
            const videoId = card.dataset.videoId;
            if (!videoId || card.classList.contains('material-card')) return;

            // Inyectar el checkbox en la miniatura si no existe
            if (!card.querySelector('.video-checkbox')) {
                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.className = 'video-checkbox';
                checkbox.title = 'Marcar como visto';
                checkbox.onclick = (e) => {
                    e.stopPropagation(); // Evita abrir el modal al hacer clic en el checkbox
                    this.toggleWatched(videoId, checkbox.checked);
                };
                const thumb = card.querySelector('.item-thumbnail');
                if (thumb) thumb.appendChild(checkbox);
            }

            const checkbox = card.querySelector('.video-checkbox');
            if (checkbox) {
                if (this.watchedVideos.includes(videoId)) {
                    checkbox.checked = true;
                    card.classList.add('watched');
                } else {
                    checkbox.checked = false;
                    card.classList.remove('watched');
                }
            }
        });

        // 2. Sincronizar checkboxes de las cabeceras de sección
        const sections = DataLoader.getSections();
        sections.forEach(sec => {
            const secVideos = sec.items.filter(i => i.type === 'video');
            const secVideoIds = secVideos.map(v => v.idVideo);
            const sectionCheck = document.getElementById(`section-watched-${sec.numero}`);
            
            if (sectionCheck && secVideoIds.length > 0) {
                // Se marca la sección como completada sólo si TODOS los videos de la sección están en la lista
                const allWatched = secVideoIds.every(id => this.watchedVideos.includes(id));
                sectionCheck.checked = allWatched;
                
                // Efecto visual en la cabecera
                const secHeader = document.getElementById(`seccion-${sec.numero}`);
                if (secHeader) {
                    secHeader.classList.toggle('section-completed', allWatched);
                }
            } else if (sectionCheck) {
                // Si la sección no tiene videos (sólo materiales), se queda marcada
                sectionCheck.checked = true;
            }
        });

        // 3. Sincronizar checkbox global del curso
        const courseCheck = document.getElementById('course-watched-checkbox');
        const allVideos = DataLoader.getAllVideos();
        const allVideoIds = allVideos.map(v => v.idVideo);
        
        if (courseCheck && allVideoIds.length > 0) {
            // Se marca el curso sólo si TODOS los videos de todas las secciones están en la lista
            const allWatched = allVideoIds.every(id => this.watchedVideos.includes(id));
            courseCheck.checked = allWatched;
        }
    },

    /**
     * Alterna el estado de visto de un video individual
     */
    toggleWatched(videoId, isWatched) {
        if (isWatched) {
            if (!this.watchedVideos.includes(videoId)) {
                this.watchedVideos.push(videoId);
            }
        } else {
            this.watchedVideos = this.watchedVideos.filter(id => id !== videoId);
        }

        this.saveToStorage();
        this.updateProgressBar();
        this.syncVideoStates();
    },

    /**
     * Alterna el estado de visto de todos los videos de una sección completa
     */
    toggleSectionWatched(seccionNum, isChecked) {
        const section = DataLoader.getSection(seccionNum);
        if (!section) return;

        const secVideoIds = section.items.filter(i => i.type === 'video').map(v => v.idVideo);
        
        if (isChecked) {
            // Añade todos los videos de la sección a la lista
            secVideoIds.forEach(id => {
                if (!this.watchedVideos.includes(id)) {
                    this.watchedVideos.push(id);
                }
            });
        } else {
            // Remueve todos los videos de la sección de la lista
            this.watchedVideos = this.watchedVideos.filter(id => !secVideoIds.includes(id));
        }

        this.saveToStorage();
        this.updateProgressBar();
        this.syncVideoStates();
    },

    /**
     * Alterna el estado de visto de todo el curso
     */
    toggleCourseWatched(isChecked) {
        const allVideoIds = DataLoader.getAllVideos().map(v => v.idVideo);

        if (isChecked) {
            // Añade absolutamente todos los videos a la lista
            allVideoIds.forEach(id => {
                if (!this.watchedVideos.includes(id)) {
                    this.watchedVideos.push(id);
                }
            });
        } else {
            // Vacía completamente la lista de videos vistos del curso
            this.watchedVideos = this.watchedVideos.filter(id => !allVideoIds.includes(id));
        }

        this.saveToStorage();
        this.updateProgressBar();
        this.syncVideoStates();
    },

    /**
     * Actualiza la barra de progreso lineal (solo en base a videos, ignorando materiales complementarios)
     */
    updateProgressBar() {
        const totalVideos = DataLoader.getAllVideos().length;
        // Total dinámico para la barra de progreso del portal principal
        if (totalVideos > 0) {
            localStorage.setItem('powerautomate_total_videos', totalVideos);
        }
        const watchedCount = this.watchedVideos.length;
        const percent = totalVideos > 0 ? Math.round((watchedCount / totalVideos) * 100) : 0;

        const fill = document.getElementById('progressFill');
        const text = document.getElementById('progressText');
        if (fill) fill.style.width = percent + '%';
        if (text) text.textContent = percent + '%';
    },

    updateUserDisplay() {
        const el = document.getElementById('userNameDisplay');
        if (el) el.textContent = this.userId;
    },

    changeUser() {
        const newName = prompt('Ingresa tu nombre:', this.userId);
        if (newName && newName.trim()) {
            this.userId = newName.trim();
            this.saveToStorage();
            this.updateUserDisplay();
        }
    },

    resetProgress() {
        if (confirm('¿Estás seguro de que deseas reiniciar todo tu progreso en este curso?')) {
            this.watchedVideos = [];
            this.saveToStorage();
            this.updateProgressBar();
            this.syncVideoStates();
            alert('Progreso del curso reiniciado correctamente');
        }
    }
};

function changeUser() { ProgressManager.changeUser(); }
