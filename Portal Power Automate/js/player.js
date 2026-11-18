/**
 * Academia TI - Video Player & Markdown Renderer
 * Módulo para gestionar la reproducción de videos y renderizado de resúmenes
 */

const VideoPlayer = {
    modal: null,
    videoFrame: null,
    htmlPreview: null,
    modalContent: null,

    // Registro para mapear identificadores únicos a objetos de material
    materialRegistry: {
        map: new Map(),
        register(material) {
            const id = `mat_${Math.random().toString(36).substring(2, 11)}`;
            this.map.set(id, material);
            return id;
        },
        get(id) {
            return this.map.get(id);
        }
    },

    init() {
        this.modal = document.getElementById('courseModal');
        this.videoFrame = document.getElementById('videoFrame');
        this.modalContent = document.getElementById('modalContent');
        
        // Registrar cierre del modal al hacer clic fuera del contenido
        window.onclick = (event) => {
            if (event.target === this.modal) {
                this.closeVideo();
            }
        };

        // Soporte para cerrar con tecla ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal && this.modal.style.display === 'block') {
                this.closeVideo();
            }
        });
    },

    /**
     * Abre el modal y reproduce el video de Drive
     */
    openVideo(videoId, seccionNum, index) {
        if (!this.modal) this.init();

        const section = DataLoader.getSection(seccionNum);
        if (!section) return;

        const video = section.items.find(i => i.type === 'video' && i.idVideo === videoId);
        if (!video) return;

        // Título del modal
        const modalTitle = document.getElementById('modalTitle');
        modalTitle.innerHTML = `
            <div style="display:flex; align-items:center; gap:12px;">
                <i class="fas fa-play-circle" style="color:var(--primary); font-size:1.5rem;"></i>
                <div style="text-align:left;">
                    <div style="font-size:0.75rem; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Sección ${seccionNum} • Clase ${video.numero}</div>
                    <div style="font-size:1.1rem; font-weight:800; color:var(--text-primary); line-height:1.2;">${video.titulo}</div>
                </div>
            </div>
        `;

        // Mostrar reproductor de video
        this.videoFrame.style.display = 'block';
        if (this.htmlPreview) this.htmlPreview.style.display = 'none';

        // Cargar el video público de YouTube asociado a la lección
        const embedUrl = YouTubeVideos.embedUrl('powerautomate', videoId);
        this.videoFrame.src = embedUrl;

        // Mostrar modal
        this.modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Evitar scroll del fondo

        // Cargar y mostrar resumen didáctico
        this.loadAndDisplaySummary(video);
    },

    /**
     * Cierra el modal y detiene la reproducción
     */
    closeVideo() {
        if (!this.modal) return;
        this.modal.style.display = 'none';
        this.videoFrame.src = ''; // Detiene el video en segundo plano
        document.body.style.overflow = 'auto'; // Restaura el scroll

        if (this.htmlPreview) {
            this.htmlPreview.style.display = 'none';
            this.htmlPreview.innerHTML = '';
        }
    },

    /**
     * Carga y muestra el resumen del video (Markdown)
     */
    async loadAndDisplaySummary(video) {
        this.modalContent.innerHTML = `
            <div style="padding:3rem; text-align:center;">
                <div class="loading-spinner" style="margin: 0 auto; width:40px; height:40px; border:4px solid var(--border); border-top-color:var(--primary); border-radius:50%; animation:spin 1s linear infinite;"></div>
                <p style="margin-top:1rem; color:var(--text-muted); font-size:0.9rem;">Cargando resumen didáctico...</p>
            </div>
        `;

        try {
            const summaryMd = await DataLoader.loadSummary(video);
            
            if (summaryMd) {
                this.modalContent.innerHTML = this.renderMarkdown(summaryMd);
            } else {
                this.modalContent.innerHTML = this.renderFallbackInfo(video);
            }

            // Si el video tiene materiales asociados, los listamos abajo
            if (video.materiales && video.materiales.length > 0) {
                this.modalContent.innerHTML += this.renderMaterials(video.materiales);
            }
        } catch (error) {
            console.error('[PLAYER] Error al cargar resumen:', error);
            this.modalContent.innerHTML = `
                <div class="md-block-error" style="padding:2rem; background:rgba(220,38,38,0.05); border-radius:12px; border:1px solid rgba(220,38,38,0.2); text-align:center; margin-top:2rem;">
                    <i class="fas fa-exclamation-circle" style="font-size:2rem; color:#dc2626; margin-bottom:1rem;"></i>
                    <p style="margin:0; font-weight:600; color:var(--text-primary);">No se pudo cargar el resumen de esta clase.</p>
                </div>
            `;
        }
    },

    /**
     * Gestiona el clic en recursos de material (abre descargas o visualiza en modal)
     */
    async handleMaterialClick(materialOrId, element) {
        let material = null;
        if (typeof materialOrId === 'string') {
            material = this.materialRegistry.get(materialOrId);
        } else {
            material = materialOrId;
        }

        if (!material) return;
        
        const btn = element.querySelector('.card-action-btn') || element;
        const oldHTML = btn.innerHTML;
        
        try {
            btn.style.pointerEvents = 'none';
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Cargando...';
            
            // Si no es un archivo HTML, se abre directo en Google Drive (evita problemas de proxy)
            if (!material.isLink && !material.tipo?.includes('html') && !material.nombre?.endsWith('.html')) {
                window.open(`https://drive.google.com/file/d/${material.id}/view`, '_blank');
                return;
            }

            // Para archivos HTML interactivos de apoyo (ej: cuestionarios o guías) intentamos embeberlos
            const proxyUrl = 'https://api.codetabs.com/v1/proxy?quest=' + encodeURIComponent(`https://drive.google.com/uc?id=${material.id}&export=download`);
            const response = await fetch(proxyUrl);
            
            let content = '';
            if (response.ok) {
                content = await response.text();
            } else {
                throw new Error('Proxy HTTP error');
            }
            
            // Comprobar si es un archivo de redirección a enlace externo
            const urlMatch = content.match(/(?:window\.location\.href|URL|url|location)\s*=\s*(?:["']|&quot;)?(https?:\/\/[^"'; >]+)(?:["']|&quot;)?/i);
            
            if (urlMatch && urlMatch[1]) {
                const opened = window.open(urlMatch[1], '_blank');
                if (!opened) {
                    alert('El navegador bloqueó la redirección automática. Por favor permite las ventanas emergentes o haz clic nuevamente.');
                }
            } else if (content.includes('<') && (content.includes('body') || content.includes('div') || content.length > 50)) {
                // Si es HTML real con estructura, lo visualizamos en el modal
                this.openHtmlContent(material, content);
            } else {
                // Fallback directo a Drive
                window.open(`https://drive.google.com/file/d/${material.id}/view`, '_blank');
            }
        } catch (error) {
            console.warn('[PLAYER] Error al resolver el material interactivo:', error);
            window.open(`https://drive.google.com/file/d/${material.id}/view`, '_blank');
        } finally {
            btn.innerHTML = oldHTML;
            btn.style.pointerEvents = 'auto';
        }
    },

    /**
     * Muestra el contenido HTML del recurso complementario en lugar del reproductor
     */
    openHtmlContent(material, htmlContent) {
        if (!this.modal) this.init();
        
        const modalTitle = document.getElementById('modalTitle');
        modalTitle.innerHTML = `
            <div style="display:flex; align-items:center; gap:12px;">
                <i class="fas fa-file-code" style="color:var(--primary); font-size:1.5rem;"></i>
                <div style="text-align:left;">
                    <div style="font-size:0.75rem; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Recurso Interactivo</div>
                    <div style="font-size:1.1rem; font-weight:800; color:var(--text-primary); line-height:1.2;">${material.titulo}</div>
                </div>
            </div>
        `;

        this.videoFrame.style.display = 'none';
        
        if (!this.htmlPreview) {
            this.htmlPreview = document.createElement('div');
            this.htmlPreview.id = 'htmlPreview';
            this.videoFrame.parentNode.insertBefore(this.htmlPreview, this.videoFrame.nextSibling);
        }
        
        this.htmlPreview.style.cssText = `
            display: block;
            width: 100%;
            height: 500px;
            background: var(--bg-card);
            border-bottom: 1px solid var(--border);
            overflow: auto;
            padding: 2rem;
            color: var(--text-primary);
            font-family: inherit;
        `;
        
        // Sanitizar y inyectar contenido con estilos básicos respetuosos
        this.htmlPreview.innerHTML = `
            <div class="html-content-wrapper">
                ${htmlContent}
            </div>
            <style>
                .html-content-wrapper img { max-width: 100%; height: auto; border-radius: 8px; margin: 1rem 0; }
                .html-content-wrapper p { line-height: 1.6; margin-bottom: 1rem; }
                .html-content-wrapper a { color: var(--primary); text-decoration: underline; font-weight:600; }
            </style>
        `;

        this.modal.style.display = 'block';
        document.body.style.overflow = 'hidden';

        // Modificar el contenedor de texto de abajo
        this.modalContent.innerHTML = `
            <div style="padding:2rem; text-align:center; border-top:1px solid var(--border); margin-top:2rem;">
                <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:1rem;">Estás viendo un recurso complementario del curso de Power Automate.</p>
                <button class="main-nav-tab" onclick="VideoPlayer.closeVideo()" style="padding:10px 24px; border:1px solid var(--primary); background:transparent; color:var(--primary); border-radius:10px; cursor:pointer; font-weight:700; transition:0.2s; margin:0 auto;">
                    <i class="fas fa-arrow-left"></i> Volver al Portal
                </button>
            </div>
        `;
    },

    /**
     * Renderizador estilizado de Markdown a bloques didácticos
     */
    renderMarkdown(md) {
        if (!md) return '';

        // Separar secciones por subtítulos (##)
        const sections = md.replace(/\r\n/g, '\n').split(/^##\s+/gm);
        let html = '<div class="summary-container" style="padding-top:1rem;">';

        // Título del resumen (#)
        const intro = sections.shift() || '';
        const h1Match = intro.match(/^#\s+(.+)$/m);
        if (h1Match) {
            html += `<h2 style="font-size:1.4rem; font-weight:800; color:var(--text-primary); border-bottom:2px solid var(--border); padding-bottom:0.75rem; margin-bottom:2rem;">${h1Match[1]}</h2>`;
        }

        // Mapa de iconos y colores por palabras clave en los encabezados
        const designMap = [
            { keys: ['aprende', 'objetivo', 'que se'], icon: 'fa-graduation-cap', color: 'var(--primary)', title: '¿Qué se aprende en esta lección?' },
            { keys: ['punto', 'clave', 'explicado'], icon: 'fa-star', color: '#f59e0b', title: 'Puntos Clave Explicados' },
            { keys: ['codigo', 'ejemplo', 'sencillo', 'implementacion'], icon: 'fa-code', color: '#7c3aed', title: 'Ejemplo Práctico' },
            { keys: ['glosario', 'termino', 'definicion', 'funcion', 'palabra', 'elemento'], icon: 'fa-book', color: '#10b981', title: 'Términos Clave y Funciones' },
            { keys: ['resumen', 'final', 'conclusion'], icon: 'fa-flag-checkered', color: '#3b82f6', title: 'Resumen de la Clase' }
        ];

        sections.forEach(raw => {
            const lines = raw.trim().split('\n');
            const rawTitle = lines.shift() || 'Información';
            const body = lines.join('\n').trim();
            if (!body) return;

            const style = designMap.find(d => d.keys.some(k => rawTitle.toLowerCase().includes(k))) || 
                          { icon: 'fa-info-circle', color: 'var(--text-secondary)', title: rawTitle };

            html += `
                <div class="md-block" style="margin-bottom:1.5rem; animation: slideUp 0.4s ease-out;">
                    <div style="display:flex; align-items:center; gap:0.75rem; margin-bottom:0.75rem;">
                        <div style="width:36px; height:36px; background:${style.color}15; color:${style.color}; border-radius:10px; display:flex; align-items:center; justify-content:center;">
                            <i class="fas ${style.icon}"></i>
                        </div>
                        <h3 style="font-size:1.1rem; font-weight:700; color:var(--text-primary); margin:0;">${style.title}</h3>
                    </div>
                    <div class="md-body" style="padding-left:1.25rem; border-left:2px solid ${style.color}30;">
                        ${this.simpleMdParser(body)}
                    </div>
                </div>
            `;
        });

        html += '</div>';
        return html;
    },

    /**
     * Parser simplificado y robusto para procesar marcas en el Markdown de los resúmenes
     */
    simpleMdParser(text) {
        let html = text.replace(/\r\n/g, '\n');

        // Colapsar líneas vacías entre elementos de lista para evitar que se dividan en párrafos separados
        html = html.replace(/\n\s*\n([ \t]*[*\-\+])/g, '\n$1');
        html = html.replace(/\n\s*\n([ \t]*\d+\.)/g, '\n$1');
        // 1. Renderizar sub-elementos de lista (sangrías con asterisco o guion: "  - " o "  * ")
        html = html.replace(/^(\s+)[*\-]\s+(.+)$/gm, (match, spaces, content) => {
            return `<li style="margin-left: 1.5rem; margin-bottom: 0.25rem; list-style: none; position: relative; padding-left: 1rem; font-size: 0.9em; color: var(--text-secondary);"><i class="fas fa-circle" style="position: absolute; left: 0; top: 7px; font-size: 0.4rem; color: var(--text-muted); opacity: 0.7;"></i>${content}</li>`;
        });

        // 2. Renderizar elementos de lista principales (al inicio de la línea: "* " o "- ")
        html = html.replace(/^[*\-]\s+(.+)$/gm, (match, content) => {
            return `<li style="margin-bottom: 0.4rem; list-style: none; position: relative; padding-left: 1.5rem;"><i class="fas fa-check" style="position: absolute; left: 0; top: 4px; font-size: 0.75rem; color: var(--primary); opacity: 0.8;"></i>${content}</li>`;
        });

        // 3. Envolver bloques contiguos de listas (li) en etiquetas ul
        html = html.replace(/(<li.+<\/li>\n*)+/g, '<ul style="padding:0; margin:0 0 0.75rem 0;">$&</ul>');

        // 4. Negritas (**texto**)
        html = html.replace(/\*\*(.+?)\*\*/g, '<strong style="color:var(--text-primary); font-weight:700;">$1</strong>');

        // 5. Cadenas de código corto (`codigo`)
        html = html.replace(/`([^`]+)`/g, '<code style="background:var(--bg-main); border:1px solid var(--border); padding:2px 6px; border-radius:4px; font-family:\'JetBrains Mono\',monospace; font-size:0.85em; color:var(--primary);">$1</code>');

        // 6. Tablas Markdown (| Celda | Celda |)
        if (html.includes('|')) {
            const rows = html.trim().split('\n').filter(r => r.includes('|'));
            if (rows.length >= 3) {
                let table = '<div style="overflow-x:auto; margin:1rem 0 1.5rem;"><table style="width:100%; border-collapse:collapse; font-size:0.9rem;"><thead>';
                const headers = rows[0].split('|').filter(c => c.trim()).map(c => c.trim());
                table += `<tr style="background:var(--bg-main);">${headers.map(h => `<th style="padding:12px; border:1px solid var(--border); text-align:left; font-weight:700;">${h}</th>`).join('')}</tr></thead><tbody>`;
                for (let i = 2; i < rows.length; i++) {
                    const cells = rows[i].split('|').filter(c => c.trim()).map(c => c.trim());
                    table += `<tr>${cells.map(c => `<td style="padding:10px; border:1px solid var(--border); color:var(--text-secondary);">${c}</td>`).join('')}</tr>`;
                }
                table += '</tbody></table></div>';
                return table;
            }
        }

        // 7. Párrafos (separa por doble salto de línea, excluyendo listas, tablas o contenedores)
        return html.split('\n\n').map(p => {
            const trimmed = p.trim();
            if (!trimmed) return '';
            if (trimmed.startsWith('<ul') || trimmed.startsWith('<div') || trimmed.startsWith('<table')) return trimmed;
            return `<p style="line-height:1.6; color:var(--text-secondary); margin-bottom:0.75rem;">${trimmed.replace(/\n/g, '<br>')}</p>`;
        }).join('');
    },

    renderFallbackInfo(video) {
        return `
            <div style="padding:3rem; text-align:center; background:var(--bg-main); border-radius:20px; border:1px solid var(--border); margin-top:1rem;">
                <i class="fas fa-file-alt" style="font-size:3rem; color:var(--text-muted); margin-bottom:1.5rem; opacity:0.3;"></i>
                <h3 style="color:var(--text-primary); margin-bottom:0.5rem; font-weight:800;">Resumen no disponible</h3>
                <p style="color:var(--text-muted); max-width:400px; margin:0 auto; font-size:0.9rem;">Estamos estructurando el mejor material didáctico para esta lección. Por favor, vuelve a ingresar más tarde.</p>
            </div>
        `;
    },

    /**
     * Renderiza los materiales complementarios del video en forma de botones estilizados
     */
    renderMaterials(materiales) {
        let html = '<div class="summary-section" style="margin-top:2.5rem; border-top:1px solid var(--border); padding-top:2rem;">';
        html += '<h3 style="font-size:1.2rem; font-weight:800; color:var(--text-primary); margin-bottom:1rem; display:flex; align-items:center; gap:8px;"><i class="fas fa-paperclip" style="color:var(--primary);"></i> Material de Apoyo</h3>';
        html += '<div style="display:grid; gap:0.75rem;">';

        materiales.forEach((material) => {
            const icon = this.getMaterialIcon(material.tipo || material.formato);
            const regId = this.materialRegistry.register(material);

            html += `
                <div class="material-download-row" style="display:flex; justify-content:between; align-items:center; background:var(--bg-main); border:1px solid var(--border); border-radius:12px; padding:12px 20px; transition:0.2s;">
                    <div style="display:flex; align-items:center; gap:12px; flex:1;">
                        <div style="width:36px; height:36px; border-radius:50%; background:var(--bg-card); border:1px solid var(--border); display:flex; align-items:center; justify-content:center; color:var(--primary);">
                            <i class="fas ${icon}"></i>
                        </div>
                        <div style="text-align:left;">
                            <span style="font-size:0.7rem; font-weight:800; color:var(--text-muted); text-transform:uppercase; display:block; margin-bottom:2px;">Recurso Complementario</span>
                            <span style="font-size:0.9rem; font-weight:700; color:var(--text-primary); display:block; line-height:1.2;">${material.titulo}</span>
                        </div>
                    </div>
                    <button onclick="VideoPlayer.handleMaterialClick('${regId}', this)" class="card-action-btn" style="padding:8px 16px; border:1px solid var(--primary); background:var(--bg-card); color:var(--primary); border-radius:8px; font-weight:700; font-size:0.8rem; cursor:pointer; transition:0.2s; display:flex; align-items:center; gap:6px;">
                        <i class="fas fa-external-link-alt"></i> Acceder
                    </button>
                </div>
            `;
        });

        html += '</div></div>';
        return html;
    },

    /**
     * Mapea tipos de archivo a iconos representativos de FontAwesome
     */
    getMaterialIcon(tipo) {
        const t = String(tipo).toLowerCase();
        if (t.includes('pdf')) return 'fa-file-pdf';
        if (t.includes('word') || t.includes('doc')) return 'fa-file-word';
        if (t.includes('excel') || t.includes('spreadsheet') || t.includes('xlsx')) return 'fa-file-excel';
        if (t.includes('zip') || t.includes('rar') || t.includes('compressed')) return 'fa-file-archive';
        if (t.includes('image') || t.includes('png') || t.includes('jpg')) return 'fa-file-image';
        if (t.includes('html') || t.includes('web') || t.includes('link')) return 'fa-file-code';
        return 'fa-file-alt';
    }
};
