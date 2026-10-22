/**
 * GESSOF Academy - Progress Extensions
 * Portal: Angular de Cero a Experto
 *
 * Módulo ADICIONAL para acciones masivas con comportamiento TOGGLE.
 * Garantiza consistencia: el estado de los botones se deriva de los videos vistos.
 */

const ProgressExtensions = {

    /**
     * Alterna el estado de una sección (Marca todo / Desmarca todo)
     */
    toggleSection(seccionNum) {
        const isComplete = this.isSectionComplete(seccionNum);
        
        // Seleccionamos solo video-cards de esta sección que tengan videoId (excluimos materiales)
        const cards = document.querySelectorAll(`.video-card[data-seccion="${seccionNum}"]:not(.material-card)`);
        
        cards.forEach(card => {
            const videoId = card.dataset.videoId;
            if (!videoId) return;

            if (isComplete) {
                // Desmarcar todo
                ProgressManager.watchedVideos = ProgressManager.watchedVideos.filter(id => id !== videoId);
            } else {
                // Marcar todo
                if (!ProgressManager.watchedVideos.includes(videoId)) {
                    ProgressManager.watchedVideos.push(videoId);
                }
            }
        });

        this.finalizeUpdate();
    },

    /**
     * Alterna el estado de todo el curso
     */
    toggleCourse() {
        const isComplete = this.isCourseComplete();
        const msg = isComplete ? '¿Deseas desmarcar todo el curso?' : '¿Marcar todo el curso como completado?';
        if (!confirm(msg)) return;

        const videoCards = document.querySelectorAll('.video-card:not(.material-card)');
        
        videoCards.forEach(card => {
            const videoId = card.dataset.videoId;
            if (!videoId) return;

            if (isComplete) {
                ProgressManager.watchedVideos = [];
            } else {
                if (!ProgressManager.watchedVideos.includes(videoId)) {
                    ProgressManager.watchedVideos.push(videoId);
                }
            }
        });

        this.finalizeUpdate();
    },

    /**
     * Verifica si una sección está completa (todos sus videos vistos)
     */
    isSectionComplete(seccionNum) {
        const videoCards = document.querySelectorAll(`.video-card[data-seccion="${seccionNum}"]:not(.material-card)`);
        if (videoCards.length === 0) return false;

        return Array.from(videoCards).every(card => 
            ProgressManager.watchedVideos.includes(card.dataset.videoId)
        );
    },

    /**
     * Verifica si todo el curso está completo
     */
    isCourseComplete() {
        const videoCards = document.querySelectorAll('.video-card:not(.material-card)');
        if (videoCards.length === 0) return false;

        return Array.from(videoCards).every(card => 
            ProgressManager.watchedVideos.includes(card.dataset.videoId)
        );
    },

    /**
     * Sincroniza el estado visual de TODOS los botones de accion masiva
     */
    syncButtonStates() {
        // 1. Botones de Sección
        const sectionButtons = document.querySelectorAll('.btn-mark-section');
        sectionButtons.forEach(btn => {
            const seccionNum = btn.id.split('-').pop();
            const complete = this.isSectionComplete(parseInt(seccionNum));

            if (complete) {
                btn.classList.add('btn-mark-done');
                btn.innerHTML = '<i class="fas fa-check-circle"></i> Sección completada';
            } else {
                btn.classList.remove('btn-mark-done');
                btn.innerHTML = '<i class="fas fa-check-double"></i> Marcar sección como completada';
            }
        });

        // 2. Botón Global de Curso
        const globalBtn = document.getElementById('btn-mark-course');
        if (globalBtn) {
            const courseComplete = this.isCourseComplete();
            if (courseComplete) {
                globalBtn.classList.add('btn-mark-done');
                globalBtn.innerHTML = '<i class="fas fa-graduation-cap"></i> Curso completado al 100%';
            } else {
                globalBtn.classList.remove('btn-mark-done');
                globalBtn.innerHTML = '<i class="fas fa-check-double"></i> Marcar todo el curso como completado';
            }
        }
    },

    /**
     * Guarda cambios y actualiza UI global
     */
    finalizeUpdate() {
        ProgressManager.saveToStorage();
        ProgressManager.updateProgressBar();
        ProgressManager.syncVideoStates(); // Esto refresca carruseles y srt checkboxes
        this.syncButtonStates(); // Esto refresca los botones toggle
    },

    init() {
        // Asegurar que al inicio todos los botones reflejen el estado del localStorage
        this.syncButtonStates();
    }
};
