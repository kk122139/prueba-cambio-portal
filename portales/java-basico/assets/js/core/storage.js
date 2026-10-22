/**
 * GESTIÓN DE ALMACENAMIENTO LOCAL - PORTAL JAVA BÁSICO
 * ==================================================
 * Manejo de localStorage para persistencia de datos
 */

const Storage = {
    // null indica datos ilegibles: se muestran sin bloquear el curso, pero no se sobrescriben.
    leerLista(clave) {
        try {
            const raw = localStorage.getItem(clave);
            if (raw === null) return [];
            const lista = JSON.parse(raw);
            if (!Array.isArray(lista) || !lista.every(id => typeof id === 'string' && id.length > 0)) {
                throw new Error('Se esperaba una lista de identificadores de videos.');
            }
            return [...new Set(lista)];
        } catch (error) {
            console.warn('No se pudo leer el almacenamiento de Java Básico:', clave, error);
            return null;
        }
    },

    guardarLista(clave, lista) {
        try {
            localStorage.setItem(clave, JSON.stringify(lista));
            return true;
        } catch (error) {
            console.warn('No se pudo guardar el almacenamiento de Java Básico:', clave, error);
            this.avisarErrorGuardado();
            return false;
        }
    },

    avisarErrorGuardado() {
        alert('No se pudo guardar el cambio. Tus datos anteriores se conservaron. Revisa el almacenamiento del navegador antes de continuar.');
    },

    /**
     * Obtiene lista de videos vistos
     * @returns {Array} Array de IDs de videos vistos
     */
    getVideosVistos() {
        return this.leerLista(CONFIG.STORAGE_KEYS.VIDEOS_VISTOS) || [];
    },

    /**
     * Marca un video como visto
     * @param {string} videoId - ID único del video (seccion-numero)
     */
    marcarVideoVisto(videoId) {
        return this.establecerVideoVisto(videoId, true);
    },

    /**
     * Desmarca un video como visto
     * @param {string} videoId - ID único del video
     */
    desmarcarVideoVisto(videoId) {
        return this.establecerVideoVisto(videoId, false);
    },

    establecerVideoVisto(videoId, visto) {
        const vistos = this.leerLista(CONFIG.STORAGE_KEYS.VIDEOS_VISTOS);
        if (vistos === null) {
            this.avisarErrorGuardado();
            return false;
        }
        if (vistos.includes(videoId) === visto) return true;

        const nuevos = visto ? [...vistos, videoId] : vistos.filter(id => id !== videoId);
        if (!this.guardarLista(CONFIG.STORAGE_KEYS.VIDEOS_VISTOS, nuevos)) return false;

        if (typeof ProgressBar !== 'undefined') {
            ProgressBar.actualizar();
        }
        // Una sola notificación por cambio, tanto desde tarjetas como desde el modal.
        if (window.parent !== window && window.location.origin !== 'null') {
            window.parent.postMessage({
                type: 'VIDEO_WATCHED',
                courseId: 'java_basico',
                videoId,
                watched: visto
            }, window.location.origin);
        }
        return true;
    },

    /**
     * Verifica si un video está marcado como visto
     * @param {string} videoId - ID único del video
     * @returns {boolean}
     */
    esVideoVisto(videoId) {
        const vistos = this.getVideosVistos();
        return vistos.includes(videoId);
    },

    /**
     * Obtiene el número total de videos vistos
     * @returns {number}
     */
    getTotalVideosVistos() {
        return this.getVideosVistos().length;
    },

    /**
     * Calcula el porcentaje de progreso
     * @returns {number} Porcentaje (0-100)
     */
    getPorcentajeProgreso() {
        const vistos = this.getTotalVideosVistos();
        const total = TOTAL_VIDEOS || 60; // Fallback a 60 si no está definido
        return Utils.calcularPorcentaje(vistos, total);
    },

    /**
     * Obtiene el nombre del usuario actual
     * @returns {string}
     */
    getUsuario() {
        return localStorage.getItem(CONFIG.STORAGE_KEYS.USUARIO_ACTUAL) || 'Usuario';
    },

    /**
     * Establece el nombre del usuario
     * @param {string} nombre - Nombre del usuario
     */
    setUsuario(nombre) {
        localStorage.setItem(CONFIG.STORAGE_KEYS.USUARIO_ACTUAL, nombre);
    },

    /**
     * Obtiene el tema actual (dark/light)
     * @returns {string}
     */
    getTema() {
        return localStorage.getItem(CONFIG.STORAGE_KEYS.TEMA_ACTUAL) || 'light';
    },

    /**
     * Establece el tema
     * @param {string} tema - 'dark' o 'light'
     */
    setTema(tema) {
        localStorage.setItem(CONFIG.STORAGE_KEYS.TEMA_ACTUAL, tema);
    },

    // ========== FAVORITOS ==========

    /**
     * Obtiene la lista de videos favoritos
     * @returns {Array<string>} Array de IDs de videos favoritos
     */
    getFavoritos() {
        return this.leerLista(CONFIG.STORAGE_KEYS.FAVORITOS) || [];
    },

    /**
     * Verifica si un video está marcado como favorito
     * @param {string} videoId - ID del video (formato: "seccion-numero")
     * @returns {boolean} True si está en favoritos
     */
    esVideoFavorito(videoId) {
        const favoritos = this.getFavoritos();
        return favoritos.includes(videoId);
    },

    /**
     * Marca un video como favorito
     * @param {string} videoId - ID del video
     */
    marcarFavorito(videoId) {
        const favoritos = this.leerLista(CONFIG.STORAGE_KEYS.FAVORITOS);
        if (favoritos === null) {
            this.avisarErrorGuardado();
            return false;
        }
        if (!favoritos.includes(videoId)) {
            favoritos.push(videoId);
            return this.guardarLista(CONFIG.STORAGE_KEYS.FAVORITOS, favoritos);
        }
        return true;
    },

    /**
     * Desmarca un video como favorito
     * @param {string} videoId - ID del video
     */
    desmarcarFavorito(videoId) {
        const favoritos = this.leerLista(CONFIG.STORAGE_KEYS.FAVORITOS);
        if (favoritos === null) {
            this.avisarErrorGuardado();
            return false;
        }
        return this.guardarLista(CONFIG.STORAGE_KEYS.FAVORITOS, favoritos.filter(id => id !== videoId));
    },

    /**
     * Toggle del estado de favorito
     * @param {string} videoId - ID del video
     * @returns {boolean} Nuevo estado (true = favorito, false = no favorito)
     */
    toggleFavorito(videoId) {
        if (this.esVideoFavorito(videoId)) {
            this.desmarcarFavorito(videoId);
        } else {
            this.marcarFavorito(videoId);
        }
        return this.esVideoFavorito(videoId);
    },

    /**
     * Obtiene el total de videos favoritos
     * @returns {number} Cantidad de favoritos
     */
    getTotalFavoritos() {
        return this.getFavoritos().length;
    },

    /**
     * Resetea todo el progreso (útil para testing)
     */
    resetearProgreso() {
        if (confirm('¿Estás seguro de que quieres resetear todo tu progreso?')) {
            localStorage.removeItem(CONFIG.STORAGE_KEYS.VIDEOS_VISTOS);
            localStorage.removeItem(CONFIG.STORAGE_KEYS.FAVORITOS);
            location.reload();
        }
    }
};

// Exportar para uso en otros módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Storage };
}
