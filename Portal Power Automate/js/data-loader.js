/**
 * GESSOF Academy - Data Loader
 * Módulo para cargar y procesar los datos del curso Power Automate
 */

const DataLoader = {
    sections: [],
    allVideos: [],
    summaryCache: {},
    sectionIndexCache: {},
    glossary: [],

    /**
     * Inicializa el DataLoader
     */
    async init() {
        try {
            // Cache-busting para evitar almacenar datos antiguos en caché
            const response = await fetch(CONFIG.PATHS.DRIVE_CSV + '?v=' + Date.now());
            if (!response.ok) throw new Error(`HTTP error ${response.status}`);
            
            const text = await response.text();
            this.parseCSV(text);
            console.log(`[LOADER] ${this.sections.length} secciones procesadas`);
            return true;
        } catch (error) {
            console.error('[LOADER] Error crítico al cargar datos:', error);
            return false;
        }
    },

    /**
     * Parsea Drive.txt y construye la estructura modular de ítems por sección
     */
    parseCSV(text) {
        const lines = text.trim().split('\n');
        const dataLines = lines.slice(1); // Ignorar cabecera (Seccion;Nombre Archivo;ID Archivo;Tipo)
        const sectionMap = {};

        dataLines.forEach(line => {
            const raw = line.replace(/\r/g, '').trim();
            if (!raw) return;
            const parts = raw.split(';');
            if (parts.length < 4) return;

            const [seccionNum, nombreArchivo, idArchivo, tipoArchivo] = parts;
            const secNum = parseInt(seccionNum, 10);
            if (isNaN(secNum)) return;

            if (!sectionMap[secNum]) {
                sectionMap[secNum] = {
                    numero: secNum,
                    nombre: CONFIG.SECTION_NAMES[secNum] || `Sección ${secNum}`,
                    items: [] // Almacenará videos y materiales independientes en orden
                };
            }

            const nombre = nombreArchivo.trim();
            const tipo = tipoArchivo.trim().toLowerCase();
            const id = idArchivo.trim();

            // Extraer número base (ej: '01' de '01. Presentación.mp4')
            const matchNum = nombre.match(/^(\d+)/);
            const numLeccionBase = matchNum ? matchNum[1] : '';

            // Guardar número exacto para materiales (ej: '02.1' de '02.1 Noticia en Gartner')
            const matchNumExacto = nombre.match(/^(\d+[\.\d]*)\s*/);
            const numLeccionExacto = matchNumExacto ? matchNumExacto[1] : numLeccionBase;

            const tituloLimpio = nombre.replace(/^[\d.]+\s*/, '').replace(/\.[^/.]+$/, '').trim();

            // Clasificación
            if (tipo.includes('video') || nombre.endsWith('.mp4')) {
                sectionMap[secNum].items.push({
                    type: 'video',
                    idVideo: id,
                    numero: numLeccionBase, // Usado para referenciar lecciones correlativas
                    titulo: tituloLimpio,
                    nombre: nombre,
                    numSeccion: secNum,
                    subtitulo: null,
                    materiales: []
                });
            } else if (nombre.endsWith('.srt') || (tipo.includes('octet-stream') && nombre.endsWith('.srt'))) {
                // Asociar subtítulos (SRT) al video previo de la misma lección
                const lastVideo = [...sectionMap[secNum].items].reverse().find(i => i.type === 'video');
                if (lastVideo && (lastVideo.numero === numLeccionBase || lastVideo.titulo === tituloLimpio)) {
                    lastVideo.subtitulo = id;
                }
            } else {
                // Es un material de apoyo (.html, .pdf, enlaces, etc.)
                const isHtml = tipo.includes('text/html') || nombre.toLowerCase().endsWith('.html');
                
                const materialItem = {
                    id: id,
                    numero: numLeccionExacto,
                    titulo: tituloLimpio,
                    nombre: nombre,
                    numSeccion: secNum,
                    tipo: tipo,
                    isLink: isHtml,
                    formato: nombre.split('.').pop().toLowerCase()
                };

                // Si existe un video en esta sección con la misma base numérica, lo adjuntamos como material de apoyo
                let associatedVideo = null;
                if (numLeccionBase !== '') {
                    associatedVideo = sectionMap[secNum].items.find(i => i.type === 'video' && i.numero === numLeccionBase);
                } else {
                    // Si no tiene número, se asocia al último video de la sección
                    associatedVideo = [...sectionMap[secNum].items].reverse().find(i => i.type === 'video');
                }

                if (associatedVideo) {
                    if (!associatedVideo.materiales) associatedVideo.materiales = [];
                    associatedVideo.materiales.push(materialItem);
                    console.log(`[LOADER] Material adjuntado a Clase ${associatedVideo.numero} (Sec ${secNum}): ${tituloLimpio}`);
                } else {
                    // Material independiente para el carrusel (si no hay video asociado para la lección)
                    materialItem.type = 'material';
                    sectionMap[secNum].items.push(materialItem);
                    console.log(`[LOADER] Material independiente en carrusel (Sec ${secNum}): ${tituloLimpio}`);
                }
            }
        });

        // Ordenar secciones correlativamente y estructurar la lista general de videos
        this.sections = Object.values(sectionMap).sort((a, b) => a.numero - b.numero);
        this.allVideos = this.sections.flatMap(s => s.items.filter(i => i.type === 'video'));
    },

    getSections() { return this.sections; },
    getSection(numero) { return this.sections.find(s => s.numero === parseInt(numero, 10)); },
    getAllVideos() { return this.allVideos; },

    /**
     * Obtiene y parsea el índice HTML de directorios locales (si es devuelto por el servidor Python)
     */
    async fetchSectionIndex(folder) {
        if (this.sectionIndexCache[folder]) return this.sectionIndexCache[folder];
        
        try {
            const response = await fetch(`${CONFIG.PATHS.SUMMARIES}${folder}/?v=${Date.now()}`);
            if (!response.ok) return [];
            
            const html = await response.text();
            // Parsear las etiquetas <a> que contengan archivos .md
            const regex = / href="([^"]+\.md)"/g;
            const files = [];
            let match;
            while ((match = regex.exec(html)) !== null) {
                files.push(decodeURIComponent(match[1]));
            }
            this.sectionIndexCache[folder] = files;
            return files;
        } catch (e) {
            return [];
        }
    },

    /**
     * Carga el resumen Markdown del video usando nomenclatura Leccion_XX_*.md
     */
    async loadSummary(video) {
        if (!video || !video.numSeccion) return null;
        if (this.summaryCache[video.idVideo]) return this.summaryCache[video.idVideo];

        const folder = `Seccion_${video.numSeccion}`;
        const baseUrl = `${CONFIG.PATHS.SUMMARIES}${folder}/`;
        const lessonInt = parseInt(video.numero, 10);

        // Patrones de búsqueda en el listado de archivos
        const pattern1 = `Leccion_${String(lessonInt).padStart(2, '0')}_`;
        const pattern2 = `Leccion_${lessonInt}_`;
        const pattern3 = `Leccion_${String(lessonInt).padStart(2, '0')}.md`;
        const pattern4 = `Leccion_${lessonInt}.md`;
        
        // 1. Intentar buscar mediante el listado de directorios local del servidor
        const dirFiles = await this.fetchSectionIndex(folder);
        const exactFile = dirFiles.find(f => 
            f.startsWith(pattern1) || 
            f.startsWith(pattern2) || 
            f === pattern3 || 
            f === pattern4
        );
        
        if (exactFile) {
            try {
                const response = await fetch(baseUrl + exactFile);
                if (response.ok) {
                    const text = await response.text();
                    this.summaryCache[video.idVideo] = text;
                    return text;
                }
            } catch (e) {}
        }

        // 2. Fallback heurístico: Intentar construir el nombre mediante el título limpio y hacer fetch directo
        const cleanTitle = video.titulo
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "") // Eliminar acentos
            .replace(/[^a-zA-Z0-9]/g, '_')   // Caracteres especiales a guion bajo
            .replace(/_+/g, '_')            // Colapsar guiones bajos repetidos
            .replace(/^_|_$/g, '');          // Limpiar extremos

        const candidates = [
            `Leccion_${String(lessonInt).padStart(2, '0')}_${cleanTitle}.md`,
            `Leccion_${lessonInt}_${cleanTitle}.md`,
            `Leccion_${String(lessonInt).padStart(2, '0')}_${cleanTitle.toLowerCase()}.md`,
            `Leccion_${lessonInt}_${cleanTitle.toLowerCase()}.md`,
            `Leccion_${String(lessonInt).padStart(2, '0')}.md`,
            `Leccion_${lessonInt}.md`
        ];

        for (const fileName of candidates) {
            try {
                const response = await fetch(baseUrl + fileName);
                if (response.ok) {
                    const text = await response.text();
                    this.summaryCache[video.idVideo] = text;
                    return text;
                }
            } catch (e) {}
        }
        
        console.warn(`[SUMMARY] No se encontró resumen para Sec ${video.numSeccion} Clase ${video.numero}`);
        return null;
    },

    /**
     * Carga y parsea el glosario Markdown
     */
    async loadGlossary() {
        if (this.glossary.length > 0) return this.glossary;

        try {
            const url = `${CONFIG.PATHS.SUMMARIES}Glosario_Power_Automate.md?v=${Date.now()}`;
            const response = await fetch(url);
            if (!response.ok) throw new Error(`HTTP error ${response.status}`);
            
            const md = await response.text();
            this.glossary = this.parseGlossaryMarkdown(md);
            console.log(`[LOADER] Glosario cargado con ${this.glossary.length} términos.`);
            return this.glossary;
        } catch (error) {
            console.error('[LOADER] Error al cargar el Glosario:', error);
            return [];
        }
    },

    /**
     * Parser de markdown personalizado para Glosario_Power_Automate.md (formato **Término** y categorías)
     */
    parseGlossaryMarkdown(md) {
        const terms = [];
        let currentCategory = 'General';

        // Normalizar saltos de línea y dividir por líneas
        const lines = md.replace(/\r\n/g, '\n').split('\n');

        let currentTerm = null;
        let currentDescLines = [];

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();
            if (!line) continue;

            // Detectar categorías por encabezados (##)
            if (line.startsWith('## ') || line.startsWith('### ')) {
                // Guardar término previo acumulado antes de cambiar de categoría
                if (currentTerm) {
                    terms.push({
                        categoria: currentCategory,
                        termino: currentTerm,
                        descripcion: currentDescLines.join(' ')
                    });
                    currentTerm = null;
                    currentDescLines = [];
                }
                const rawCategory = line.replace(/^#+\s*(?:\d+\.\s*)?/, '').trim();
                // Limpiar emojis si los hubiera para un diseño más limpio
                currentCategory = rawCategory.replace(/[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF]/g, '').trim();
                continue;
            }

            // Ignorar líneas divisorias y de navegación rápida
            if (line.startsWith('---') || line.startsWith('- [') || line.startsWith('|')) {
                continue;
            }

            // Detectar términos en negrita: **Término**
            if (line.startsWith('**') && line.includes('**')) {
                // Guardar término previo acumulado si existe
                if (currentTerm) {
                    terms.push({
                        categoria: currentCategory,
                        termino: currentTerm,
                        descripcion: currentDescLines.join(' ')
                    });
                    currentTerm = null;
                    currentDescLines = [];
                }

                // Extraer el texto dentro de los asteriscos **
                const termMatch = line.match(/^\*\*(.*?)\*\*(.*)/);
                if (termMatch) {
                    currentTerm = termMatch[1].trim();
                    const remainder = termMatch[2].trim();
                    if (remainder) {
                        currentDescLines.push(remainder);
                    }
                }
            } else {
                // Acumular líneas de descripción del término actual
                if (currentTerm) {
                    currentDescLines.push(line);
                }
            }
        }

        // Guardar el último término de la lista
        if (currentTerm) {
            terms.push({
                categoria: currentCategory,
                termino: currentTerm,
                descripcion: currentDescLines.join(' ')
            });
        }
        
        return terms;
    }
};
