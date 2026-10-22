/**
 * BARRA DE PROGRESO - PORTAL JAVA BÁSICO
 * ====================================
 * Gestión de la barra de progreso global del curso
 */

const ProgressBar = {
    intervalo: null,
    /**
     * Inicializa la barra de progreso
     */
    init() {
        this.actualizar();
    },

    /**
     * Actualiza la barra de progreso
     */
    actualizar() {
        clearInterval(this.intervalo);
        this.intervalo = null;
        const porcentaje = Storage.getPorcentajeProgreso();
        const progressFill = document.getElementById('progressFill');
        const progressText = document.getElementById('progressText');

        if (progressFill) {
            progressFill.style.width = `${porcentaje}%`;
        }

        if (progressText) {
            progressText.textContent = `${porcentaje}%`;
        }

        // Cambiar color según progreso
        if (progressFill) {
            if (porcentaje === 100) {
                progressFill.style.background = 'var(--accent-green)';
            } else if (porcentaje >= 75) {
                progressFill.style.background = 'linear-gradient(90deg, var(--primary), var(--accent-green))';
            } else {
                progressFill.style.background = 'var(--primary)';
            }
        }
    },

    /**
     * Anima el aumento o la disminución del progreso
     * @param {number} desde - Porcentaje inicial
     * @param {number} hasta - Porcentaje final
     */
    animar(desde, hasta) {
        clearInterval(this.intervalo);
        this.intervalo = null;
        const progressFill = document.getElementById('progressFill');
        const progressText = document.getElementById('progressText');

        if (!progressFill || !progressText) return;

        let paso = 0;
        const pasos = 20;

        this.intervalo = setInterval(() => {
            paso += 1;
            const actual = paso === pasos ? hasta : desde + (hasta - desde) * paso / pasos;

            if (paso === pasos) {
                clearInterval(this.intervalo);
                this.intervalo = null;
            }

            progressFill.style.width = `${actual}%`;
            progressText.textContent = `${Math.round(actual)}%`;
        }, 30);
    }
};

// Exportar para uso en otros módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ProgressBar };
}
