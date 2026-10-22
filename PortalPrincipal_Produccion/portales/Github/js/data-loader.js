/**
 * GESSOF Academy - Data Loader
 * Módulo para cargar y procesar los datos del curso Git & GitHub
 */

const DataLoader = {
    sections: [],
    allVideos: [],
    summaryCache: {},

    /**
     * Inicializa el DataLoader
     */
    async init() {
        try {
            const response = await fetch(CONFIG.PATHS.DRIVE_CSV + '?v=' + Date.now());
            if (!response.ok) throw new Error(`HTTP error ${response.status}`);
            
            const text = await response.text();
            this.parseCSV(text);
            console.log(`✅ [LOADER] ${this.sections.length} secciones procesadas`);
            return true;
        } catch (error) {
            console.error('❌ [LOADER] Error crítico:', error);
            return false;
        }
    },

    /**
     * Parsea Dirve.txt y construye la estructura unificada de items
     */
    parseCSV(text) {
        const lines = text.trim().split('\n');
        const dataLines = lines.slice(1); // Saltar cabecera
        const sectionMap = {};

        dataLines.forEach(line => {
            const raw = line.replace(/\r/g, '').trim();
            if (!raw) return;
            const parts = raw.split(';');
            if (parts.length < 5) return;

            const [seccionNum, nombreSeccion, nombreArchivo, idArchivo, tipoArchivo] = parts;
            const secNum = parseInt(seccionNum, 10);
            if (isNaN(secNum)) return;

            // Filtrar Sección 8 (Requerimiento del usuario: Solo 7 secciones)
            if (secNum === 8) return;

            if (!sectionMap[secNum]) {
                sectionMap[secNum] = {
                    numero: secNum,
                    nombre: nombreSeccion.trim(),
                    items: []
                };
            }

            const nombre = nombreArchivo.trim();
            const tipo = tipoArchivo.trim().toLowerCase();
            const id = idArchivo.trim();

            const matchNum = nombre.match(/^(\d+)/);
            const numLeccionBase = matchNum ? matchNum[1] : '';
            const matchNumExacto = nombre.match(/^(\d+[\.\d]*)\s*/);
            const numLeccionExacto = matchNumExacto ? matchNumExacto[1] : numLeccionBase;

            const tituloLimpio = nombre.replace(/^[\d.]+\s*/, '').replace(/\.[^/.]+$/, '').trim();

            if (tipo.includes('video') || nombre.endsWith('.mp4')) {
                sectionMap[secNum].items.push({
                    type: 'video',
                    idVideo: id,
                    numero: numLeccionBase,
                    titulo: tituloLimpio,
                    nombre: nombre,
                    numSeccion: secNum,
                    subtitulo: null
                });
            } else if (nombre.endsWith('.srt') || (tipo.includes('octet-stream') && nombre.endsWith('.srt'))) {
                const lastVideo = [...sectionMap[secNum].items].reverse().find(i => i.type === 'video');
                if (lastVideo && (lastVideo.numero === numLeccionBase || lastVideo.titulo === tituloLimpio)) {
                    lastVideo.subtitulo = id;
                }
            } else {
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

                let associatedVideo = null;
                if (numLeccionBase !== '') {
                    associatedVideo = sectionMap[secNum].items.find(i => i.type === 'video' && i.numero === numLeccionBase);
                } else {
                    associatedVideo = [...sectionMap[secNum].items].reverse().find(i => i.type === 'video');
                }

                if (associatedVideo) {
                    if (!associatedVideo.materiales) associatedVideo.materiales = [];
                    associatedVideo.materiales.push(materialItem);
                    console.log(`📎 [LOADER] Material adjuntado a Clase ${associatedVideo.numero} (S${secNum}): ${tituloLimpio}`);
                } else {
                    materialItem.type = 'material';
                    sectionMap[secNum].items.push(materialItem);
                    console.log(`📎 [LOADER] Material standalone en carrusel (S${secNum}): ${tituloLimpio}`);
                }
            }
        });

        this.sections = Object.values(sectionMap).sort((a, b) => a.numero - b.numero);
        this.allVideos = this.sections.flatMap(s => s.items.filter(i => i.type === 'video'));
    },

    getSections() {
        // Asegurar que solo devolvemos las secciones 1 a 7 y en orden
        return Object.values(this.sections)
            .filter(s => s.numero >= 1 && s.numero <= 7)
            .sort((a, b) => a.numero - b.numero);
    },
    getSection(numero) { return this.sections.find(s => s.numero === parseInt(numero, 10)); },
    getAllVideos() { return this.allVideos; },

    sectionIndexCache: {},
    _fullIndexCache: null,

    async fetchSectionIndex(folder) {
        if (this.sectionIndexCache[folder]) return this.sectionIndexCache[folder];
        
        // 1. Intentar cargar el índice JSON unificado (ideal para producción)
        if (!this._fullIndexCache) {
            try {
                const idxRes = await fetch(`${CONFIG.PATHS.SUMMARIES}index.json?v=${Date.now()}`);
                if (idxRes.ok) {
                    this._fullIndexCache = await idxRes.json();
                } else {
                    this._fullIndexCache = { _failed: true };
                }
            } catch(e) {
                this._fullIndexCache = { _failed: true };
            }
        }
        
        if (this._fullIndexCache && this._fullIndexCache[folder]) {
            this.sectionIndexCache[folder] = this._fullIndexCache[folder];
            return this.sectionIndexCache[folder];
        }

        // 2. Fallback a listado de directorio
        try {
            const response = await fetch(`${CONFIG.PATHS.SUMMARIES}${folder}/?v=${Date.now()}`);
            if (!response.ok) return [];
            
            const html = await response.text();
            const regex = / href="([^"]+\.md)"/g;
            const files = [];
            let match;
            while ((match = regex.exec(html)) !== null) {
                files.push(decodeURIComponent(match[1]));
            }
            
            this.sectionIndexCache[folder] = files;
            return files;
        } catch (e) {
            console.warn(`⚠️ [SUMMARY] Error al parsear el índice del directorio de ${folder}:`, e);
            return [];
        }
    },

    /**
     * Carga el resumen MD buscando el archivo en Resumenes/Seccion_X/
     */
    async loadSummary(video) {
        if (!video || !video.numSeccion) return null;
        if (this.summaryCache[video.idVideo]) return this.summaryCache[video.idVideo];

        const folder = `Seccion_${video.numSeccion}`;
        const baseUrl = `${CONFIG.PATHS.SUMMARIES}${folder}/`;
        
        // El número de lección puede ser "01", "1", "01.1", etc.
        const numClean = String(video.numero).padStart(2, '0');
        
        console.log(`🔍 [SUMMARY] Buscando para Clase ${video.numero} en ${folder}...`);

        try {
            // Intentar obtener el índice del directorio para buscar el archivo más probable
            const dirFiles = await this.fetchSectionIndex(folder);
            
            // Buscar archivo que empiece por el número de lección (ej: "01_...")
            const matchingFile = dirFiles.find(f => {
                const name = f.toLowerCase();
                return name.startsWith(numClean + '_') || name.startsWith(video.numero + '_');
            });

            if (matchingFile) {
                const response = await fetch(baseUrl + matchingFile);
                if (response.ok) {
                    console.log(`✅ [SUMMARY] Encontrado: ${matchingFile}`);
                    const text = await response.text();
                    this.summaryCache[video.idVideo] = text;
                    return text;
                }
            }

            // Fallback: Si no hay índice o no hay match, intentar con el título limpio
            const titleSlug = video.titulo.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9]/g, '_');
            const fallbackName = `${numClean}_${titleSlug}.md`;
            
            const responseFallback = await fetch(baseUrl + fallbackName);
            if (responseFallback.ok) {
                const text = await responseFallback.text();
                this.summaryCache[video.idVideo] = text;
                return text;
            }
        } catch (e) {
            console.warn(`⚠️ [SUMMARY] Error al cargar resumen para S${video.numSeccion} C${video.numero}:`, e);
        }
        
        return null;
    },

    glossary: [],

    /**
     * Carga y parsea el Glosario desde Resumenes/Glosario_Git_GitHub.md
     */
    async loadGlossary() {
        if (this.glossary.length > 0) return this.glossary;

        try {
            const url = `${CONFIG.PATHS.SUMMARIES}Glosario_Git_GitHub.md?v=${Date.now()}`;
            const response = await fetch(url);
            if (!response.ok) throw new Error(`HTTP error ${response.status}`);
            
            const md = await response.text();
            this.glossary = this.parseGlossaryMarkdown(md);
            console.log(`✅ [LOADER] Glosario cargado con ${this.glossary.length} términos.`);
            return this.glossary;
        } catch (error) {
            console.error('❌ [LOADER] Error al cargar el Glosario:', error);
            return [];
        }
    },

    parseGlossaryMarkdown(md) {
        const terms = [];
        let currentCategory = 'General';
        let currentTerm = null;

        const lines = md.split('\n');

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();
            if (!line) continue;
            
            // Detección de Categoría
            if (line.startsWith('## ')) {
                currentCategory = line.replace(/^##\s*(?:\d+\.\s*)?/, '').trim();
                continue;
            }

            // Detección de Término
            if (line.startsWith('### ')) {
                const termName = line.replace(/^###\s*/, '').trim();
                currentTerm = {
                    categoria: currentCategory,
                    termino: termName,
                    descripcion: '',
                    ejemplo: ''
                };
                terms.push(currentTerm);
                continue;
            }

            // Detección de Definición y Ejemplo dentro del término actual
            if (currentTerm) {
                if (line.includes('**Definición:**') || line.includes('**Definicion:**') || line.includes('**Descripcion:**') || line.includes('**Descripción:**')) {
                    currentTerm.descripcion = line.replace(/^\*\*.*?\*\*\s*/, '').trim();
                } else if (line.includes('**Ejemplo:**') || line.includes('**Caracteristicas:**') || line.includes('**Uso:**')) {
                    currentTerm.ejemplo = line.replace(/^\*\*.*?\*\*\s*/, '').trim();
                } else if (!line.startsWith('#') && !line.startsWith('---')) {
                    // Si es texto plano después de la descripción, añadirlo
                    if (currentTerm.descripcion && !currentTerm.ejemplo) {
                        currentTerm.descripcion += ' ' + line;
                    }
                }
            }
        }
        
        return terms;
    },

    /**
     * Carga y parsea la Evaluación desde Resumenes/Evaluacion_Git_GitHub.md
     */
    async loadEvaluation() {
        try {
            const url = `${CONFIG.PATHS.SUMMARIES}Evaluacion_Git_GitHub.md?v=${Date.now()}`;
            const response = await fetch(url);
            if (!response.ok) throw new Error(`HTTP error ${response.status}`);
            
            const md = await response.text();
            const questions = this.parseEvaluationMarkdown(md);
            
            if (typeof EVAL_DATA !== 'undefined') {
                EVAL_DATA.preguntas = questions;
                EVAL_DATA.totalPreguntas = questions.length;
                console.log(`✅ [LOADER] Evaluación cargada con ${questions.length} preguntas.`);
            }
            return questions;
        } catch (error) {
            console.error('❌ [LOADER] Error al cargar la Evaluación:', error);
            return [];
        }
    },

    parseEvaluationMarkdown(md) {
        const questions = [];
        const blocks = md.split('---');
        
        let currentLevel = 'Básico';
        
        blocks.forEach(block => {
            const lines = block.trim().split('\n');
            if (lines.some(l => l.includes('NIVEL 1'))) currentLevel = '🟢 Básico';
            if (lines.some(l => l.includes('NIVEL 2'))) currentLevel = '🟡 Intermedio';
            if (lines.some(l => l.includes('NIVEL 3'))) currentLevel = '🔴 Avanzado';

            if (block.includes('Pregunta')) {
                const qTextMatch = block.match(/\*\*¿(.*?)\?\*\*/s) || block.match(/\*\*(.*?)\*\*/s);
                const qText = qTextMatch ? qTextMatch[0].replace(/\*\*/g, '').trim() : '';
                
                const options = [];
                const optionRegex = /-\s*([A-D])\)\s*(.*)/g;
                let match;
                while ((match = optionRegex.exec(block)) !== null) {
                    options.push({ letra: match[1], texto: match[2].trim() });
                }

                const correctMatch = block.match(/Respuesta correcta:\s*([A-D])/i);
                const correct = correctMatch ? correctMatch[1].toUpperCase() : '';

                // Búsqueda más robusta de Justificación (considerando negritas y falta de acento)
                const justifMatch = block.match(/\*\*Justificaci[oó]n:\*\*\s*([\s\S]*?)(?=Referencia:|$)/i) || 
                                   block.match(/Justificaci[oó]n:\s*([\s\S]*?)(?=Referencia:|$)/i);
                
                const justification = justifMatch ? justifMatch[1].trim() : '';

                const refMatch = block.match(/Referencia:\s*(.*)/);
                const reference = refMatch ? refMatch[1].trim() : '';

                if (qText && options.length > 0 && correct) {
                    questions.push({
                        id: questions.length + 1,
                        nivel: currentLevel,
                        seccion: reference,
                        texto: qText,
                        opciones: options,
                        correcta: correct,
                        justificacion: justification
                    });
                }
            }
        });
        
        return questions;
    }
};
