/**
 * GESSOF Academy - Practical Evaluation Module
 * Portal: Angular de Cero a Experto
 *
 * Módulo NUEVO — No modifica lógica existente.
 * Gestiona la pestaña "Evaluación Práctica":
 *   - Lista de evaluaciones disponibles
 *   - Carga y renderiza Evaluacion_Tecnica_Proyecto_Angular.md
 */

const PracticalEvaluation = {

    evaluaciones: [
        {
            id: 1,
            titulo: 'Evaluación Práctica 1',
            subtitulo: 'Proyecto Angular — Consumo de API pública',
            descripcion: 'Desarrolla una aplicación Angular desde cero que consuma una API pública, usando Signals, HttpClient, Servicios y Mappers.',
            archivo: './Evaluacion_Tecnica_Proyecto_Angular.md',
            badge: 'Sección 1 — 7',
            disponible: true
        }
    ],

    /**
     * Inicializa la vista principal de Evaluación Práctica
     */
    init() {
        const container = document.getElementById('practicalEvalContainer');
        if (!container) return;
        this.renderList(container);
    },

    /**
     * Renderiza la lista de evaluaciones disponibles
     */
    renderList(container) {
        const evalCardsHtml = this.evaluaciones.map(ev => `
            <div class="practical-eval-card ${ev.disponible ? '' : 'practical-eval-locked'}"
                 onclick="${ev.disponible ? `PracticalEvaluation.openEvaluation(${ev.id})` : ''}">
                <div class="practical-eval-card-left">
                    <div class="practical-eval-num">${ev.id}</div>
                </div>
                <div class="practical-eval-card-body">
                    <div style="display:flex; align-items:center; gap:0.75rem; flex-wrap:wrap; margin-bottom:0.4rem;">
                        <span class="practical-eval-badge">${ev.badge}</span>
                        ${ev.disponible
                            ? '<span class="practical-eval-available"><i class="fas fa-check-circle"></i> Disponible</span>'
                            : '<span class="practical-eval-coming"><i class="fas fa-clock"></i> Próximamente</span>'}
                    </div>
                    <h3 class="practical-eval-card-title">${ev.titulo}</h3>
                    <p class="practical-eval-card-sub">${ev.subtitulo}</p>
                    <p class="practical-eval-card-desc">${ev.descripcion}</p>
                </div>
                <div class="practical-eval-card-arrow">
                    ${ev.disponible ? '<i class="fas fa-chevron-right"></i>' : '<i class="fas fa-lock"></i>'}
                </div>
            </div>
        `).join('');

        container.innerHTML = `
            <div class="practical-eval-wrapper">
                <!-- Mensaje pedagógico -->
                <div class="practical-eval-notice">
                    <i class="fas fa-info-circle"></i>
                    <span>Se recomienda realizar esta evaluación al finalizar la <strong>Sección 7</strong> del curso</span>
                </div>

                <!-- Encabezado -->
                <div style="margin-bottom: 1.5rem;">
                    <h2 style="font-size:1.5rem; font-weight:800; color:var(--text-primary); margin:0 0 0.3rem;">
                        <i class="fas fa-laptop-code" style="color:var(--primary); margin-right:0.5rem;"></i>Evaluaciones Prácticas
                    </h2>
                    <p style="color:var(--text-muted); font-size:0.9rem; margin:0;">
                        Se irán agregando evaluaciones próximamente
                    </p>
                </div>

                <!-- Lista de evaluaciones -->
                <div class="practical-eval-list">
                    ${evalCardsHtml}
                </div>
            </div>
        `;
    },

    /**
     * Abre y renderiza una evaluación específica
     */
    async openEvaluation(id) {
        const ev = this.evaluaciones.find(e => e.id === id);
        if (!ev) return;

        const container = document.getElementById('practicalEvalContainer');
        if (!container) return;

        // Loading state
        container.innerHTML = `
            <div style="padding: 4rem 2rem; text-align:center; color:var(--text-muted);">
                <div class="loading-spinner"></div>
                <p style="margin-top:1rem;">Cargando evaluación...</p>
            </div>
        `;

        try {
            const response = await fetch(ev.archivo + '?v=' + Date.now());
            if (!response.ok) throw new Error('No se pudo cargar el archivo');
            const mdText = await response.text();
            const html = this.mdToHtml(mdText);

            container.innerHTML = `
                <div class="practical-eval-wrapper">
                    <!-- Botón volver -->
                    <button class="practical-eval-back" onclick="PracticalEvaluation.init()">
                        <i class="fas fa-arrow-left"></i> Volver a Evaluaciones
                    </button>

                    <!-- Aviso pedagógico -->
                    <div class="practical-eval-notice" style="margin-bottom:1.5rem;">
                        <i class="fas fa-info-circle"></i>
                        <span>Se recomienda realizar esta evaluación al finalizar la <strong>Sección 7</strong> del curso</span>
                    </div>

                    <!-- Contenido del MD -->
                    <div class="practical-eval-content markdown-body">
                        ${html}
                    </div>
                </div>
            `;

            // Scroll suave al inicio
            container.scrollIntoView({ behavior: 'smooth', block: 'start' });

        } catch (error) {
            container.innerHTML = `
                <div style="padding:4rem 2rem; text-align:center; color:var(--primary);">
                    <i class="fas fa-exclamation-circle" style="font-size:3rem; margin-bottom:1rem;"></i>
                    <p>No se pudo cargar el contenido de la evaluación.</p>
                    <button class="practical-eval-back" onclick="PracticalEvaluation.init()" style="margin-top:1rem;">
                        <i class="fas fa-arrow-left"></i> Volver
                    </button>
                </div>
            `;
            console.error('[PracticalEvaluation]', error);
        }
    },

    /**
     * Parser Markdown → HTML (ligero, sin dependencias externas).
     * Soporta: h1-h4, bold, italic, inline-code, code blocks,
     *          blockquote, listas, separadores horizontales, párrafos.
     */
    mdToHtml(md) {
        const lines = md.split('\n');
        const out = [];
        let i = 0;

        while (i < lines.length) {
            const line = lines[i];

            // Bloque de código (```)
            if (line.startsWith('```')) {
                const lang = line.slice(3).trim();
                const codeLines = [];
                i++;
                while (i < lines.length && !lines[i].startsWith('```')) {
                    codeLines.push(this._esc(lines[i]));
                    i++;
                }
                out.push(`<pre class="md-code-block"><code class="lang-${lang || 'text'}">${codeLines.join('\n')}</code></pre>`);
                i++;
                continue;
            }

            // Encabezados
            const h4 = line.match(/^####\s+(.*)/);
            if (h4) { out.push(`<h4 class="md-h4">${this._inline(h4[1])}</h4>`); i++; continue; }
            const h3 = line.match(/^###\s+(.*)/);
            if (h3) { out.push(`<h3 class="md-h3">${this._inline(h3[1])}</h3>`); i++; continue; }
            const h2 = line.match(/^##\s+(.*)/);
            if (h2) { out.push(`<h2 class="md-h2">${this._inline(h2[1])}</h2>`); i++; continue; }
            const h1 = line.match(/^#\s+(.*)/);
            if (h1) { out.push(`<h1 class="md-h1">${this._inline(h1[1])}</h1>`); i++; continue; }

            // Separador horizontal
            if (/^[-*_]{3,}\s*$/.test(line.trim())) {
                out.push('<hr class="md-hr">');
                i++;
                continue;
            }

            // Blockquote
            if (line.startsWith('> ')) {
                const bqLines = [];
                while (i < lines.length && lines[i].startsWith('> ')) {
                    bqLines.push(this._inline(lines[i].slice(2)));
                    i++;
                }
                out.push(`<blockquote class="md-blockquote">${bqLines.join('<br>')}</blockquote>`);
                continue;
            }

            // Lista desordenada
            if (/^[-*+]\s+/.test(line)) {
                const items = [];
                while (i < lines.length && /^[-*+]\s+/.test(lines[i])) {
                    items.push(`<li>${this._inline(lines[i].replace(/^[-*+]\s+/, ''))}</li>`);
                    i++;
                }
                out.push(`<ul class="md-ul">${items.join('')}</ul>`);
                continue;
            }

            // Lista ordenada
            if (/^\d+\.\s+/.test(line)) {
                const items = [];
                while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
                    items.push(`<li>${this._inline(lines[i].replace(/^\d+\.\s+/, ''))}</li>`);
                    i++;
                }
                out.push(`<ol class="md-ol">${items.join('')}</ol>`);
                continue;
            }

            // Línea vacía
            if (line.trim() === '') {
                i++;
                continue;
            }

            // Párrafo
            const pLines = [];
            while (i < lines.length && lines[i].trim() !== '' &&
                   !lines[i].startsWith('#') && !lines[i].startsWith('```') &&
                   !lines[i].startsWith('> ') && !/^[-*+]\s+/.test(lines[i]) &&
                   !/^\d+\.\s+/.test(lines[i]) && !/^[-*_]{3,}\s*$/.test(lines[i].trim())) {
                pLines.push(this._inline(lines[i]));
                i++;
            }
            if (pLines.length > 0) {
                out.push(`<p class="md-p">${pLines.join(' ')}</p>`);
            }
        }

        return out.join('\n');
    },

    /** Escapa HTML entities */
    _esc(s) {
        return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    },

    /** Procesa inline markdown: bold, italic, inline-code, links */
    _inline(text) {
        // Escapar < > primero (salvo en links)
        let s = text.replace(/&/g, '&amp;');
        // inline-code (antes de bold/italic para proteger el contenido)
        s = s.replace(/`([^`]+)`/g, '<code class="md-inline-code">$1</code>');
        // bold
        s = s.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        s = s.replace(/__(.*?)__/g, '<strong>$1</strong>');
        // italic
        s = s.replace(/\*(.*?)\*/g, '<em>$1</em>');
        s = s.replace(/_(.*?)_/g, '<em>$1</em>');
        // links
        s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g,
            '<a href="$2" target="_blank" rel="noopener" style="color:var(--primary);font-weight:600;text-decoration:none;">$1</a>');
        return s;
    }
};
