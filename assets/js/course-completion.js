/** Acción masiva local. Conserva los IDs existentes y usa los estados nativos de cada curso. */
(() => {
    'use strict';
    const script = document.currentScript;
    const course = script.dataset.course;
    const keys = { java_basico: 'java_basico_videos_vistos', apigee: 'apigee_videos_vistos', springboot: 'javaspring_progress_v1', angular: 'angular_progress_v1', github: 'github_progress_v1', powerbi: 'powerbi_progress_v3', powerapps: 'powerapps_progress_v1', powerautomate: 'powerautomate_progress_v1', n8n: 'n8n_progress_v1' };
    if (!keys[course]) return;
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = new URL('../css/course-completion.css', script.src).href;
    document.head.appendChild(css);
    let toolbar, button, message, reset, scheduled = false, busy = false;
    const getLessons = () => window.PortalCourseProgress?.getLessons() || [];

    function readIds() {
        const raw = localStorage.getItem(keys[course]) ?? (course === 'powerapps' ? localStorage.getItem('academy-watched') : null);
        if (raw === null) return [];
        const ids = JSON.parse(raw);
        if (!Array.isArray(ids) || !ids.every(id => typeof id === 'string' && id.length > 0)) throw new Error('Progreso ilegible');
        return [...new Set(ids)];
    }

    function nativeButton() {
        if (course === 'angular') return document.getElementById('btn-mark-course');
        if (course === 'powerbi') return document.getElementById('btnToggleAll');
        if (course === 'powerautomate') return document.getElementById('course-watched-checkbox');
        if (course === 'n8n') return [...document.querySelectorAll('button')].find(node => !node.closest('.academy-completion') && /Marcar curso completo|¡Curso completado!/.test(node.textContent));
        return null;
    }

    function notifyParent() {
        if (parent !== window && location.origin !== 'null') parent.postMessage({ type: 'VIDEO_WATCHED', courseId: course }, location.origin);
        window.dispatchEvent(new Event('academy:course-progress'));
    }

    function complete() {
        const lessons = getLessons();
        if (busy) return;
        if (!lessons.length) return;
        if (lessons.every(lesson => lesson.completed)) return;
        if (!confirm(`¿Marcar como vistos todos los ${lessons.length} videos de este curso? Podrás desmarcarlos individualmente.`)) return;
        busy = true;
        button.disabled = true;
        message.textContent = '';
        try {
            const previous = readIds();
            const next = [...new Set([...previous, ...lessons.map(lesson => lesson.id)])];
            if (course === 'n8n') {
                const original = nativeButton();
                if (!original) throw new Error('Curso en carga');
                // Comprobar escritura antes de que React cambie su estado.
                const raw = localStorage.getItem(keys[course]);
                localStorage.setItem(keys[course], raw ?? '[]');
                original.click();
            } else {
                // Una escritura de avance antes de cambiar las tarjetas o estados en memoria.
                localStorage.setItem(keys[course], JSON.stringify(next));
                if (typeof ProgressManager !== 'undefined') {
                    ProgressManager.watchedVideos = next;
                    ProgressManager.syncVideoStates?.();
                    ProgressManager.updateProgressBar();
                    if (typeof ProgressExtensions !== 'undefined') ProgressExtensions.syncButtonStates();
                } else if (course === 'powerapps') {
                    watchedVideos = new Set(next);
                    renderCourse();
                    updateProgress();
                } else if (course === 'powerbi') {
                    watchedVideos = next;
                    initProgress();
                    updateProgressBar();
                } else {
                    lessons.forEach(lesson => {
                        lesson.element.classList.add('watched');
                        const checkbox = lesson.element.querySelector('.video-checkbox');
                        if (checkbox) checkbox.checked = true;
                    });
                    if (typeof ProgressBar !== 'undefined') ProgressBar.actualizar();
                }
                document.querySelectorAll('input[id^="check-sec-"], input[id^="section-watched-"]').forEach(input => { input.checked = true; });
            }
            notifyParent();
            message.textContent = 'Todos los videos del curso están marcados como vistos.';
        } catch (error) {
            message.textContent = 'No se pudo completar el curso. Revisa el almacenamiento del navegador; no se sobrescribe un progreso ilegible.';
            console.warn('No se pudo completar el curso:', error);
        } finally {
            busy = false;
            scheduleRefresh();
        }
    }

    function mount() {
        toolbar = document.createElement('div');
        toolbar.className = 'academy-completion';
        toolbar.dataset.course = course;
        toolbar.innerHTML = '<div class="academy-completion-copy"><strong>Progreso del curso</strong><p>Marca todos los videos como vistos en una sola acción.</p></div><button type="button" data-complete-course>Completar todo</button><button type="button" class="academy-completion-reset" hidden>Desmarcar todo</button><p class="academy-completion-status" role="status" aria-live="polite"></p>';
        button = toolbar.querySelector('[data-complete-course]');
        message = toolbar.querySelector('[role="status"]');
        reset = toolbar.querySelector('.academy-completion-reset');
        button.addEventListener('click', complete);
        // Se conserva el desmarcado global existente de Angular y Power Automate.
        reset.addEventListener('click', () => { message.textContent = ''; nativeButton()?.click(); notifyParent(); scheduleRefresh(); });
    }

    function refresh() {
        const lessons = getLessons();
        const anchors = {
            java_basico: '#section-clases > h2',
            springboot: '#section-clases > .section-header',
            angular: '#section-curso > .hero',
            github: '#section-curso > .hero',
            powerautomate: '#section-curso > .hero',
            powerbi: '#section-cursos > .curso-hero-banner',
            powerapps: '#screen-curso > .pa-hero',
            apigee: '#panel-etapa-2 > .modulo-hero'
        };
        const anchor = course === 'n8n'
            ? [...document.querySelectorAll('h2')].find(node => node.textContent.trim() === 'Contenido del Curso')?.parentElement
            : document.querySelector(anchors[course]);
        if (!anchor) return;
        if (!toolbar) mount();
        if (toolbar.previousElementSibling !== anchor) anchor.after(toolbar);
        const original = nativeButton();
        const originalContainer = course === 'powerautomate' ? original?.closest('.course-watched-container') : original;
        if (originalContainer && !originalContainer.hasAttribute('data-academy-completion-original')) originalContainer.setAttribute('data-academy-completion-original', '');
        const done = lessons.length > 0 && lessons.every(lesson => lesson.completed);
        const text = done ? 'Curso completado' : 'Completar todo';
        if (button.textContent !== text) button.textContent = text;
        button.disabled = done || busy;
        reset.hidden = !(['angular', 'powerautomate'].includes(course) && done && original);
    }

    function scheduleRefresh() {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(() => { scheduled = false; refresh(); });
    }

    function start() {
        const observer = new MutationObserver(records => {
            if (records.some(record => !record.target.closest?.('.academy-completion'))) scheduleRefresh();
        });
        observer.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'title'] });
        document.addEventListener('click', scheduleRefresh, true);
        document.addEventListener('change', scheduleRefresh, true);
        window.addEventListener('storage', scheduleRefresh);
        refresh();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
    else start();
})();
