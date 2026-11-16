/**
 * Progreso por sección para los nueve cursos del portal.
 * Capa de presentación: solo lee el progreso existente; nunca escribe ni sincroniza datos.
 * Los adaptadores describen las tarjetas y cabeceras reales de cada curso.
 */
(() => {
    'use strict';
    const script = document.currentScript;
    const course = script.dataset.courseProgress;
    const standard = {
        sections: '.course-section', heading: 'h2',
        cards: '.video-card[data-video-id]:not(.material-card):not(.video-card--pending)',
        id: card => card.dataset.videoId
    };
    const adapters = {
        java_basico: { sections: '.seccion-curso', heading: 'h2', cards: '.video-card[data-video]', id: card => card.dataset.video, storage: 'java_basico_videos_vistos' },
        apigee: { sections: '.seccion-curso', heading: 'h2', cards: '.video-card[data-video]', id: card => card.dataset.video, storage: 'apigee_videos_vistos' },
        springboot: { ...standard, storage: 'javaspring_progress_v1' },
        angular: { ...standard, storage: 'angular_progress_v1' },
        github: { ...standard, storage: 'github_progress_v1' },
        powerautomate: { ...standard, storage: 'powerautomate_progress_v1' },
        powerbi: { sections: '.course-section', heading: 'h2', cards: '.video-card[data-id]:not([data-optional="true"])', id: card => card.dataset.id, storage: 'powerbi_progress_v3' },
        powerapps: { sections: '.pa-section', heading: 'h2', cards: '.pa-video-card[id^="vc-"]', id: card => card.id.slice(3), storage: 'powerapps_progress_v1', legacyStorage: 'academy-watched' },
        n8n: { cards: 'button[title="Marcar como vista"], button[title="Desmarcar como vista"]' }
    };
    const adapter = adapters[course];
    if (!adapter) return;

    const stylesheet = document.createElement('link');
    stylesheet.rel = 'stylesheet';
    stylesheet.href = new URL('../css/course-section-progress.css', script.src).href;
    document.head.appendChild(stylesheet);

    function readWatched() {
        if (!adapter.storage) return null;
        try {
            const raw = localStorage.getItem(adapter.storage) ??
                (adapter.legacyStorage ? localStorage.getItem(adapter.legacyStorage) : null);
            if (raw === null) return null;
            const data = JSON.parse(raw);
            return Array.isArray(data) ? new Set(data) : null;
        } catch {
            // Si el almacenamiento no está disponible, usar el estado visual del curso.
            return null;
        }
    }

    function getSections() {
        if (course !== 'n8n') {
            return Array.from(document.querySelectorAll(adapter.sections), section => ({
                section, heading: section.querySelector(adapter.heading)
            }));
        }
        // N8N renderiza sus secciones con React. Se decoran sin mover sus nodos.
        return Array.from(document.querySelectorAll('#root h3'))
            .filter(heading => /^Sección\s+\d+:/.test(heading.textContent.trim()))
            .map(heading => ({ heading, section: heading.parentElement.parentElement.parentElement }));
    }

    function createIndicator(heading) {
        const indicator = document.createElement('span');
        indicator.className = 'academy-section-progress';
        indicator.innerHTML = `
            <span class="academy-section-progress-label">Progreso:</span>
            <span class="academy-section-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100">
                <span class="academy-section-progress-fill"></span>
            </span>
            <span class="academy-section-progress-percent" aria-hidden="true">0%</span>`;
        heading.classList.add('academy-progress-heading');
        heading.parentElement.classList.add('academy-progress-heading-row');
        heading.insertAdjacentElement('afterend', indicator);
        return indicator;
    }

    // Catálogo de solo lectura para retomar clases desde el portal principal.
    function getLessons() {
        const watched = readWatched();
        const lessons = new Map();
        let n8nIndex = 0;
        for (const { section, heading } of getSections()) {
            for (const control of section.querySelectorAll(adapter.cards)) {
                const element = course === 'n8n' ? control.parentElement.parentElement : control;
                const id = adapter.id ? adapter.id(control) : `n8n-${String(++n8nIndex).padStart(2, '0')}`;
                if (!id || lessons.has(id)) continue;
                const title = element.querySelector('.video-title, .titulo, h4, h3')?.textContent.trim() || `Video ${lessons.size + 1}`;
                const completed = course === 'n8n' ? control.title === 'Desmarcar como vista'
                    : watched ? watched.has(id) : control.classList.contains('watched');
                lessons.set(id, { id, title, completed, element, sectionTitle: heading?.textContent.trim() || '',
                    openElement: course === 'powerapps' ? element.querySelector('.btn-ver')
                        : course === 'n8n' ? element.querySelector('a') : element,
                    external: course === 'n8n' });
            }
        }
        return Array.from(lessons.values());
    }

    window.PortalCourseProgress = Object.freeze({ getLessons });

    const completionScript = document.createElement('script');
    completionScript.src = new URL('course-completion.js', script.src).href;
    completionScript.dataset.course = course;
    document.head.appendChild(completionScript);

    function refresh() {
        const watched = readWatched();
        for (const { section, heading } of getSections()) {
            if (!heading) continue;
            const cards = Array.from(section.querySelectorAll(adapter.cards));
            // Las secciones de documentos no tienen videos cuyo avance pueda registrarse.
            if (cards.length === 0) continue;
            const videos = new Map();
            for (const [index, card] of cards.entries()) {
                const id = adapter.id ? adapter.id(card) : String(index);
                if (!id) continue;
                const completed = course === 'n8n'
                    ? card.title === 'Desmarcar como vista'
                    : watched ? watched.has(id) : card.classList.contains('watched');
                videos.set(id, completed);
            }
            const total = videos.size;
            const completed = Array.from(videos.values()).filter(Boolean).length;
            const percent = total ? Math.round(completed * 100 / total) : 0;
            const label = heading.textContent.trim();
            let indicator = heading.nextElementSibling;
            if (!indicator?.classList.contains('academy-section-progress')) {
                indicator = createIndicator(heading);
            }
            const value = `${completed}/${total}/${label}`;
            if (indicator.dataset.value === value) continue;
            indicator.dataset.value = value;
            indicator.dataset.completed = String(completed);
            indicator.dataset.total = String(total);
            indicator.classList.toggle('is-complete', total > 0 && completed === total);
            indicator.title = `${completed} de ${total} videos vistos`;
            indicator.querySelector('.academy-section-progress-percent').textContent = `${percent}%`;
            indicator.querySelector('.academy-section-progress-fill').style.width = `${percent}%`;
            const track = indicator.querySelector('[role="progressbar"]');
            track.setAttribute('aria-label', `Progreso de ${label}`);
            track.setAttribute('aria-valuenow', String(percent));
            track.setAttribute('aria-valuetext', indicator.title);

            if (course === 'n8n') {
                indicator.classList.add('academy-section-progress-n8n');
                // La barra anterior queda en su sitio para React, pero se presenta en el encabezado.
                const previous = section.querySelector(':scope > .mt-1.h-1');
                if (previous) previous.classList.add('academy-section-progress-replaced');
            }
        }
    }

    let scheduled = false;
    function scheduleRefresh() {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(() => {
            scheduled = false;
            refresh();
        });
    }

    function start() {
        refresh();
        // Incluye renderizados asíncronos, cambios de pestaña, modales y acciones de completar sección.
        const observer = new MutationObserver(records => {
            if (records.some(record => !record.target.closest?.('.academy-section-progress'))) {
                scheduleRefresh();
            }
        });
        observer.observe(document.body, { subtree: true, childList: true, attributes: true,
            attributeFilter: ['class', 'title', 'data-video-id', 'data-video', 'data-id'] });
        // Captura antes de stopPropagation; el cálculo se ejecuta después del guardado del curso.
        document.addEventListener('click', scheduleRefresh, true);
        document.addEventListener('change', scheduleRefresh, true);
        window.addEventListener('storage', scheduleRefresh);
        window.addEventListener('pageshow', scheduleRefresh);
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
    else start();
})();
