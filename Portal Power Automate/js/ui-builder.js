/**
 * GESSOF Academy - UI Builder
 * Módulo para generar e inyectar de forma dinámica componentes de la interfaz de usuario
 */

const UIBuilder = {
    /**
     * Renderiza las secciones del curso en la pestaña Curso
     */
    renderCourseSections(sections) {
        const container = document.getElementById('section-clases');
        if (!container) return;

        container.innerHTML = '';
        
        // Bloque introductorio del curso
        container.appendChild(this.createCourseIntroBlock());

        // Generar cada sección
        sections.forEach(section => {
            container.appendChild(this.createSectionElement(section));
        });
    },

    /**
     * Crea la tarjeta de presentación de la pestaña Curso
     */
    createCourseIntroBlock() {
        const intro = document.createElement('div');
        intro.className = 'section-block';
        intro.style.cssText = 'border-left: 6px solid var(--primary); background: var(--bg-card); padding: 2.5rem; border-radius: 20px; box-shadow: var(--shadow-md); margin-bottom: 3rem;';
        
        intro.innerHTML = `
            <div style="display:flex; align-items:center; gap:1.5rem; margin-bottom:1.5rem; flex-wrap:wrap;">
                <div style="width:60px; height:60px; background:rgba(0,120,212,0.1); border-radius:50%; display:flex; align-items:center; justify-content:center; flex-shrink:0;">
                    <i class="fas fa-graduation-cap" style="font-size:2rem; color:var(--primary);"></i>
                </div>
                <div>
                    <h3 style="margin:0; font-size:1.5rem; font-weight:800; color:var(--text-primary);">Power Automate de Cero a Experto</h3>
                    <p style="margin:0; color:var(--text-muted); font-size:0.95rem;">Ruta de aprendizaje enfocada en Automatización de Procesos y DevOps.</p>
                </div>
            </div>
            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.25rem; margin-top: 1.5rem;">
                <div style="background:var(--bg-main); padding: 1.25rem; border-radius: 12px; border: 1px solid var(--border);">
                    <strong style="display:block; margin-bottom: 0.4rem; color: var(--primary); font-size:0.95rem;"><i class="fas fa-crosshairs"></i> Enfoque del Curso</strong>
                    <span style="font-size:0.85rem; color: var(--text-secondary); line-height:1.4; display:block;">Automatización en la nube (Cloud Flows), RPA local (Desktop Flows) e integración DevOps (ALM).</span>
                </div>
                <div style="background:var(--bg-main); padding: 1.25rem; border-radius: 12px; border: 1px solid var(--border);">
                    <strong style="display:block; margin-bottom: 0.4rem; color: var(--accent-orange); font-size:0.95rem;"><i class="fas fa-exclamation-triangle"></i> Nivel de Prioridad</strong>
                    <span style="font-size:0.85rem; color: var(--text-secondary); line-height:1.4; display:block;">Las secciones 3 (Flujos de Nube), 4 (Aprobaciones) y 7 (DevOps) son imprescindibles para certificación.</span>
                </div>
            </div>
        `;
        return intro;
    },

    /**
     * Crea el contenedor de una sección, incluyendo su cabecera y el carrusel
     */
    createSectionElement(section) {
        const sectionDiv = document.createElement('div');
        sectionDiv.className = 'course-section';
        sectionDiv.id = `seccion-${section.numero}`;

        const vCount = section.items.filter(i => i.type === 'video').length;
        const mCount = section.items.filter(i => i.type === 'material').length;

        // Cabecera de la sección
        const header = document.createElement('div');
        header.className = 'section-header-block';
        header.style.cssText = 'margin: 3.5rem 0 1.5rem; display: flex; align-items: center; justify-content: space-between; gap: 1.25rem; border-bottom: 1px solid var(--border); padding-bottom: 1rem; flex-wrap:wrap;';
        
        header.innerHTML = `
            <div style="display:flex; align-items:center; gap:1.25rem;">
                <div class="section-number" style="width:50px; height:50px; background:linear-gradient(135deg, var(--primary), var(--primary-dark)); border-radius:14px; display:flex; align-items:center; justify-content:center; color:white; font-weight:800; font-size:1.2rem; flex-shrink:0; box-shadow:var(--shadow-sm);">
                    ${section.numero}
                </div>
                <div>
                    <h2 style="font-size:1.4rem; font-weight:800; color:var(--text-primary); margin:0; line-height:1.2;">${section.nombre}</h2>
                    <p style="color:var(--text-muted); font-size:0.85rem; margin:0.25rem 0 0; font-weight:500;">
                        ${vCount} clases ${mCount > 0 ? `+ ${mCount} recursos independientes` : ''}
                    </p>
                </div>
            </div>
            
            <!-- Checkbox de Sección Watched (Sincronizado) -->
            <div class="section-watched-container" style="display:flex; align-items:center; gap:8px; background:var(--bg-card); border:1px solid var(--border); padding:8px 16px; border-radius:10px; box-shadow:var(--shadow-sm);">
                <input type="checkbox" class="section-watched-checkbox" id="section-watched-${section.numero}" data-section="${section.numero}" style="width:16px; height:16px; cursor:pointer; accent-color:var(--accent-green);" onclick="ProgressManager.toggleSectionWatched(${section.numero}, this.checked)">
                <label for="section-watched-${section.numero}" style="font-size:0.8rem; color:var(--text-secondary); cursor:pointer; font-weight:700; user-select:none;">Marcar Sección Completada</label>
            </div>
        `;

        sectionDiv.appendChild(header);

        if (section.items.length > 0) {
            sectionDiv.appendChild(this.createCarousel(section));
        } else {
            const noContent = document.createElement('div');
            noContent.style.cssText = 'padding: 2rem; text-align: center; color: var(--text-muted); font-size: 0.9rem; background: var(--bg-card); border-radius: 12px; border: 1px dashed var(--border);';
            noContent.textContent = 'No hay contenidos disponibles en esta sección.';
            sectionDiv.appendChild(noContent);
        }
        return sectionDiv;
    },

    /**
     * Genera un carrusel de tarjetas horizontal con controles laterales
     */
    createCarousel(section) {
        const wrapper = document.createElement('div');
        wrapper.className = 'carousel-wrapper';
        wrapper.style.position = 'relative';

        const grid = document.createElement('div');
        grid.className = 'videos-grid';
        grid.style.cssText = 'display: flex; gap: 1.5rem; overflow-x: auto; padding: 0.5rem 0.25rem 1.5rem; scroll-behavior: smooth;';

        section.items.forEach((item, index) => {
            if (item.type === 'video') {
                grid.appendChild(this.createVideoCard(item, section.numero, index));
            } else {
                grid.appendChild(this.createMaterialCard(item, section.numero, index));
            }
        });

        wrapper.appendChild(grid);

        // Botones flotantes del carrusel
        const left = document.createElement('button');
        left.className = 'carousel-btn carousel-btn-left';
        left.innerHTML = '<i class="fas fa-chevron-left"></i>';
        left.onclick = () => grid.scrollBy({ left: -CONFIG.UI.CAROUSEL_SCROLL_AMOUNT, behavior: 'smooth' });

        const right = document.createElement('button');
        right.className = 'carousel-btn carousel-btn-right';
        right.innerHTML = '<i class="fas fa-chevron-right"></i>';
        right.onclick = () => grid.scrollBy({ left: CONFIG.UI.CAROUSEL_SCROLL_AMOUNT, behavior: 'smooth' });

        wrapper.appendChild(left);
        wrapper.appendChild(right);

        return wrapper;
    },

    /**
     * Construye la tarjeta de video
     */
    createVideoCard(video, seccionNum, index) {
        const card = document.createElement('div');
        card.className = 'video-card item-card';
        card.dataset.seccion = seccionNum;
        card.dataset.index = index;
        card.dataset.videoId = video.idVideo;
        card.style.position = 'relative';

        card.innerHTML = `
            <div class="item-thumbnail" style="aspect-ratio:16/9; position:relative; overflow:hidden; border-radius:12px; background: #0f172a; display:flex; align-items:center; justify-content:center;">
                <div style="width:100%; height:100%; background: linear-gradient(45deg, var(--primary), var(--primary-dark)); display:flex; align-items:center; justify-content:center; color:white;">
                    <i class="fas fa-play" style="font-size:2.5rem; filter: drop-shadow(0 4px 8px rgba(0,0,0,0.3)); opacity:0.85;"></i>
                    <span style="position:absolute; bottom:12px; right:12px; background:rgba(15,23,42,0.85); padding:3px 8px; border-radius:4px; font-size:0.65rem; font-weight:800; color:#fff; letter-spacing:0.05em;">VIDEO</span>
                </div>
                <div class="play-overlay">
                    <div class="play-icon"><i class="fas fa-play"></i></div>
                </div>
            </div>
            <div class="item-info" style="padding: 1.25rem; flex:1; display:flex; flex-direction:column; justify-content:space-between;">
                <div>
                    <span style="font-size:0.7rem; font-weight:800; color:var(--primary); text-transform:uppercase; letter-spacing:0.05em; margin-bottom:0.4rem; display:block;">Clase ${video.numero}</span>
                    <h3 class="video-title" style="font-size:1rem; font-weight:700; color:var(--text-primary); line-height:1.4; margin:0 0 1rem; min-height:2.8rem; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">${video.titulo}</h3>
                </div>
                <button class="card-action-btn" style="width:100%; padding: 10px; border: 1px solid var(--primary); background: transparent; color: var(--primary); border-radius: 8px; font-weight:700; font-size:0.8rem; display:flex; align-items:center; justify-content:center; gap:6px; cursor:pointer; transition:0.2s;">
                    <i class="fas fa-play-circle"></i> Ver Lección
                </button>
            </div>
        `;

        // El clic en cualquier parte de la tarjeta (excepto el checkbox de progreso) abre el video
        card.onclick = (e) => {
            if (e.target.className === 'video-checkbox') return;
            VideoPlayer.openVideo(video.idVideo, seccionNum, index);
        };
        return card;
    },

    /**
     * Construye la tarjeta de material de apoyo independiente (si no hay video en la lección)
     */
    createMaterialCard(material, seccionNum, index) {
        const card = document.createElement('div');
        card.className = 'material-card item-card';
        card.dataset.seccion = seccionNum;
        card.dataset.index = index;
        card.style.position = 'relative';

        const icon = VideoPlayer.getMaterialIcon(material.tipo || material.formato);

        card.innerHTML = `
            <div class="item-thumbnail" style="aspect-ratio:16/9; position:relative; overflow:hidden; border-radius:12px; background: #1e293b; display:flex; align-items:center; justify-content:center;">
                <div style="width:100%; height:100%; background: linear-gradient(45deg, #475569, #1e293b); display:flex; align-items:center; justify-content:center; color:white;">
                    <i class="fas ${icon}" style="font-size:3rem; filter: drop-shadow(0 4px 8px rgba(0,0,0,0.3)); opacity:0.8;"></i>
                    <span style="position:absolute; bottom:12px; right:12px; background:rgba(15,23,42,0.85); padding:3px 8px; border-radius:4px; font-size:0.65rem; font-weight:800; color:#fff; letter-spacing:0.05em; text-transform:uppercase;">${material.formato}</span>
                </div>
            </div>
            <div class="item-info" style="padding: 1.25rem; flex:1; display:flex; flex-direction:column; justify-content:space-between;">
                <div>
                    <span style="font-size:0.7rem; font-weight:800; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.05em; margin-bottom:0.4rem; display:block;">Lección ${material.numero} (Recurso)</span>
                    <h3 class="material-title" style="font-size:1rem; font-weight:700; color:var(--text-primary); line-height:1.4; margin:0 0 1rem; min-height:2.8rem; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">${material.titulo}</h3>
                </div>
                <button class="card-action-btn" style="width:100%; padding: 10px; border: 1px solid var(--text-secondary); background: transparent; color: var(--text-secondary); border-radius: 8px; font-weight:700; font-size:0.8rem; display:flex; align-items:center; justify-content:center; gap:6px; cursor:pointer; transition:0.2s;">
                    <i class="fas fa-external-link-alt"></i> Acceder Recurso
                </button>
            </div>
        `;

        card.onclick = () => VideoPlayer.handleMaterialClick(material, card);
        return card;
    },

    /**
     * Renderiza el Glosario de términos completo
     */
    renderGlossary(terms) {
        const container = document.getElementById('glossaryContainer');
        if (!container) return;

        container.innerHTML = '';
        container.style.cssText = 'display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.5rem; margin-top: 1rem;';
        
        let currentCategory = '';
        
        terms.forEach(item => {
            // Separador de categoría si cambia
            if (item.categoria !== currentCategory) {
                currentCategory = item.categoria;
                const catHeader = document.createElement('div');
                catHeader.style.cssText = 'grid-column: 1 / -1; margin-top: 2.5rem; margin-bottom: 1rem; border-bottom: 2px solid var(--border); padding-bottom: 0.5rem;';
                catHeader.innerHTML = `<h3 style="font-size:1.35rem; font-weight:800; color:var(--primary); display:flex; align-items:center; gap:8px;"><i class="fas fa-bookmark" style="font-size:1.1rem;"></i> ${currentCategory}</h3>`;
                container.appendChild(catHeader);
            }

            const card = document.createElement('div');
            card.className = 'glosario-card';
            card.dataset.search = `${item.termino} ${item.descripcion} ${item.categoria}`.toLowerCase();
            card.style.cssText = 'background:var(--bg-card); border:1px solid var(--border); border-radius:14px; padding:1.5rem; transition:transform 0.25s var(--ease-out), border-color 0.25s ease, box-shadow 0.25s ease; box-shadow:var(--shadow-sm); position:relative; overflow:hidden;';
            
            card.onmouseover = () => {
                card.style.transform = 'translateY(-4px)';
                card.style.borderColor = 'var(--primary)';
                card.style.boxShadow = 'var(--shadow-md)';
            };
            card.onmouseout = () => {
                card.style.transform = 'translateY(0)';
                card.style.borderColor = 'var(--border)';
                card.style.boxShadow = 'var(--shadow-sm)';
            };

            card.innerHTML = `
                <h4 style="font-size:1.05rem; font-weight:800; color:var(--text-primary); margin:0 0 0.75rem 0; display:flex; align-items:center; gap:6px;">
                    <i class="fas fa-quote-right" style="color:var(--primary); font-size:0.75rem; opacity:0.5;"></i>
                    ${item.termino}
                </h4>
                <p style="font-size:0.88rem; color:var(--text-secondary); line-height:1.6; margin:0;">${this.parseMdLinks(item.descripcion)}</p>
            `;

            container.appendChild(card);
        });
    },

    /**
     * Parser simple de Markdown para hipervínculos y negritas dentro de las descripciones del glosario
     */
    parseMdLinks(text) {
        let html = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" style="color:var(--primary); text-decoration:none; font-weight:700;">$1 <i class="fas fa-external-link-alt" style="font-size:0.65rem;"></i></a>');
        html = html.replace(/\*\*(.*?)\*\*/g, '<strong style="color:var(--text-primary);">$1</strong>');
        return html;
    },

    /**
     * Filtra los elementos del glosario en tiempo real según el texto ingresado
     */
    filterGlossary(query) {
        const q = query.trim().toLowerCase();
        const cards = document.querySelectorAll('.glosario-card');
        
        cards.forEach(card => {
            const searchData = card.dataset.search || '';
            if (searchData.includes(q)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });

        // Ocultar cabeceras de categorías vacías si no hay términos visibles debajo
        const headers = document.querySelectorAll('#glossaryContainer > div');
        headers.forEach(header => {
            let next = header.nextElementSibling;
            let hasVisible = false;
            
            while (next && next.tagName === 'DIV' && !next.style.cssText.includes('grid-column: 1 / -1')) {
                if (next.style.display !== 'none') {
                    hasVisible = true;
                    break;
                }
                next = next.nextElementSibling;
            }
            
            if (hasVisible) {
                header.style.display = 'block';
            } else {
                header.style.display = 'none';
            }
        });
    },

    showLoading(container) {
        container.innerHTML = `
            <div style="padding:5rem 2rem; text-align:center; color:var(--text-muted);">
                <div class="loading-spinner" style="margin: 0 auto 1.5rem; width:45px; height:45px; border:4px solid var(--border); border-top-color:var(--primary); border-radius:50%; animation:spin 1s linear infinite;"></div>
                <p style="font-weight:600; font-size:0.95rem;">Cargando contenido del curso...</p>
            </div>
        `;
    },

    showError(container, message) { 
        container.innerHTML = `
            <div style="padding:4rem 2rem; text-align:center; color:#dc2626; background:rgba(220,38,38,0.03); border:1px solid rgba(220,38,38,0.15); border-radius:16px;">
                <i class="fas fa-exclamation-circle" style="font-size:3rem; margin-bottom:1.25rem;"></i>
                <h3 style="font-weight:800; font-size:1.2rem; color:var(--text-primary); margin-bottom:0.5rem;">Error de carga</h3>
                <p style="font-size:0.9rem; color:var(--text-muted); margin:0;">${message}</p>
            </div>
        `; 
    }
};
