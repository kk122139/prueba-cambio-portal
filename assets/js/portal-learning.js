/** Ruta acordada y continuación local. No guarda ni sincroniza el progreso de los cursos. */
(() => {
    'use strict';
    const stages = [
        { title: 'Java y APIs', ordered: true, courses: ['java_basico', 'springboot', 'apigee'] },
        { title: 'Angular, GitHub y Power BI', ordered: false, courses: ['angular', 'github', 'powerbi'] },
        { title: 'Automatización y Power Platform', ordered: true, courses: ['n8n', 'powerapps', 'powerautomate'] }
    ];
    // Mismos logos que las tarjetas del catálogo; el color se usa en el anillo de progreso.
    const looks = {
        java_basico: ['java.svg', '#f89820'], springboot: ['springboot.svg', '#6db33f'], apigee: ['apigee.svg', '#4285f4'],
        angular: ['angular.svg', '#dd0031'], github: ['git.svg', '#f05032'], powerbi: ['powerbi.svg', '#f2c811'],
        n8n: ['n8n.svg', '#ea4b71'], powerapps: ['powerapps.png', '#a855f7'], powerautomate: ['powerautomate.svg', '#2196f3']
    };
    const frame = document.getElementById('courseFrame');
    const route = document.getElementById('learningPath');
    const status = document.getElementById('learningStatus');
    if (!frame || !route) return;
    const memory = new Map(), catalogs = new Map();
    let activeCourse = null, activeDocument = null, activeUser = null, observer = null;
    let pendingResume = null, deadline = null, scheduled = false, signature = '', lastPointerKey = '';

    const courses = () => COURSE_PROGRESS_CONFIG;
    const courseById = id => courses().find(course => course.courseId === id);
    const userKey = () => typeof currentUser !== 'undefined' && currentUser?.id ? String(currentUser.id) : 'guest';
    const pointerKey = () => `gessof_learning_resume_v1:${encodeURIComponent(userKey())}`;

    function readPointer() {
        const key = pointerKey();
        if (memory.has(key)) return memory.get(key);
        try {
            const value = JSON.parse(localStorage.getItem(key));
            if (value && typeof value === 'object' && courseById(value.courseId)) {
                const pointer = { courseId: value.courseId,
                    lastLessonId: typeof value.lastLessonId === 'string' ? value.lastLessonId : null,
                    nextTitle: typeof value.nextTitle === 'string' ? value.nextTitle.slice(0, 500) : '',
                    sectionTitle: typeof value.sectionTitle === 'string' ? value.sectionTitle.slice(0, 500) : '' };
                memory.set(key, pointer);
                return pointer;
            }
        } catch { /* Un historial ilegible no impide abrir cursos. */ }
        return null;
    }

    function savePointer(pointer) {
        memory.set(pointerKey(), pointer);
        try { localStorage.setItem(pointerKey(), JSON.stringify(pointer)); }
        catch { setStatus('Puedes continuar en esta sesión, pero el navegador no permite guardar dónde quedaste.'); }
    }

    function stats(course) {
        const ids = catalogs.get(course.courseId);
        let watched = [], total = course.totalVideos;
        try {
            const value = JSON.parse(localStorage.getItem(course.storageKey) || '[]');
            if (Array.isArray(value)) watched = [...new Set(value.filter(id => typeof id === 'string' && id.length > 0))];
            const dynamicKey = course.totalStorageKey || (course.courseId === 'springboot' ? 'javaspring_total_videos' : null);
            const dynamic = dynamicKey ? Number(localStorage.getItem(dynamicKey)) : 0;
            if (Number.isInteger(dynamic) && dynamic > 0) total = dynamic;
        } catch { /* No modificar datos de progreso ilegibles. */ }
        if (ids?.length) { total = ids.length; watched = watched.filter(id => ids.includes(id)); }
        const completed = Math.min(total, watched.length);
        return { completed, total, percent: total > 0 ? Math.round(completed * 100 / total) : 0, done: total > 0 && completed === total };
    }

    function recommendedCourse() {
        for (const stage of stages) {
            const remaining = stage.courses.map(courseById).filter(course => !stats(course).done);
            if (remaining.length) return (!stage.ordered && remaining.find(course => stats(course).completed > 0)) || remaining[0];
        }
        return null;
    }

    function element(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text) node.textContent = text;
        return node;
    }

    function button(text, callback, className = 'learning-button') {
        const node = element('button', className, text);
        node.type = 'button';
        node.addEventListener('click', callback);
        return node;
    }

    function progress(percent, label) {
        const track = element('div', 'learning-track');
        track.setAttribute('role', 'progressbar');
        track.setAttribute('aria-label', label);
        track.setAttribute('aria-valuemin', '0');
        track.setAttribute('aria-valuemax', '100');
        track.setAttribute('aria-valuenow', String(percent));
        const fill = element('span');
        fill.style.width = `${percent}%`;
        track.append(fill);
        return track;
    }

    function setStatus(text) { if (status) status.textContent = text; }

    function render() {
        const key = pointerKey();
        if (lastPointerKey && lastPointerKey !== key) {
            // Un cambio de identidad invalida cualquier continuación todavía en carga.
            pendingResume = null;
        }
        lastPointerKey = key;
        const pointer = readPointer();
        const recommendation = recommendedCourse();
        const current = pointer && courseById(pointer.courseId);
        const target = current && !stats(current).done ? current : recommendation;
        const data = courses().map(course => [course.courseId, stats(course)]);
        const nextSignature = JSON.stringify([key, pointer, data]);
        if (nextSignature === signature) return;
        signature = nextSignature;

        for (const panel of document.querySelectorAll('[data-learning-resume]')) {
            panel.replaceChildren(element('p', 'learning-eyebrow', 'Continúa aprendiendo'), element('h2', '', 'Continuar capacitación'));
            if (!target) {
                panel.append(element('h3', '', '¡Ruta completada!'), element('p', 'learning-description', 'Ya marcaste los videos de los nueve cursos. Puedes volver a consultarlos cuando quieras.'));
            } else if (!current) {
                panel.append(element('p', 'learning-description', 'Sigue tu ruta o abre un curso. Aquí podrás retomar la siguiente clase pendiente.'));
            } else {
                panel.append(element('h3', '', target.name));
                const same = current.courseId === target.courseId;
                panel.append(element('p', 'learning-description learning-next', same && pointer.nextTitle ? pointer.nextTitle : 'Siguiente curso de tu ruta de aprendizaje.'));
                if (same && pointer.sectionTitle) panel.append(element('p', 'learning-section', pointer.sectionTitle));
                const value = stats(target);
                panel.append(progress(value.percent, `Progreso de ${target.name}`), element('p', 'learning-section', `${value.percent}% · ${value.completed} de ${value.total} videos vistos`));
            }
            const actions = element('div', 'learning-actions');
            if (target) actions.append(button(current ? 'Continuar capacitación' : 'Comenzar mi ruta', () => resume(target.courseId), 'learning-button learning-primary'));
            actions.append(button(target ? 'Ver todos los cursos' : 'Repasar cursos', () => showSection('training')));
            panel.append(actions);
        }

        // Por defecto el roadmap queda visible; se respeta si el usuario lo ocultó.
        const expanded = route.querySelector('details')?.open ?? true;
        const values = data.map(([, value]) => value);
        const done = values.filter(value => value.done).length;
        const percent = Math.round(values.reduce((sum, value) => sum + value.percent, 0) / values.length);
        const intro = element('div', 'learning-route-intro');
        intro.append(element('p', 'learning-eyebrow', 'Tu plan de capacitación'), element('h2', '', 'Ruta de aprendizaje GESSOF'),
            element('p', 'learning-description', 'Tres etapas para organizar tus cursos. Puedes abrir cualquier curso en el momento que lo necesites.'));
        const summary = element('div', 'learning-route-summary');
        summary.append(element('strong', 'learning-route-percent', `${percent}%`), element('p', 'learning-section', `Avance conjunto · ${done} de 9 cursos completados`),
            progress(percent, 'Avance conjunto de los nueve cursos'));
        const header = element('div', 'learning-route-header');
        header.append(intro, summary);
        route.replaceChildren(header);

        const details = element('details', 'learning-stages');
        details.open = expanded;
        details.append(element('summary', '', 'Etapas y cursos'));
        const roadmap = element('div', 'learning-roadmap');
        stages.forEach((stage, index) => {
            const section = element('section', 'learning-stage');
            section.dataset.ordered = String(stage.ordered);
            const heading = element('div', 'learning-stage-heading');
            heading.append(element('span', 'learning-stage-badge', `Etapa ${index + 1}`), element('h3', '', stage.title),
                element('p', 'learning-section', stage.ordered ? 'Sigue este orden recomendado' : 'Completa estos cursos en cualquier orden'));
            section.append(heading);
            const list = element(stage.ordered ? 'ol' : 'ul', 'learning-course-list');
            stage.courses.forEach((id, position) => {
                const course = courseById(id), value = stats(course);
                const [logo, color] = looks[id] || [null, 'var(--accent-primary)'];
                const item = element('li');
                const open = button('', () => resume(id), 'learning-course');
                open.dataset.courseId = id;
                open.classList.toggle('is-done', value.done);
                open.style.setProperty('--course-color', color);
                open.style.setProperty('--course-progress', `${value.percent}%`);
                const node = element('span', 'learning-node');
                node.setAttribute('aria-hidden', 'true');
                if (logo) {
                    const image = element('img', 'learning-node-logo');
                    image.src = `assets/images/logos/${logo}`;
                    image.alt = '';
                    node.append(image);
                } else node.append(element('i', 'fas fa-graduation-cap'));
                if (value.done) node.append(element('i', 'fas fa-check learning-node-done'));
                if (stage.ordered) node.append(element('span', 'learning-node-step', String(position + 1)));
                open.append(node, element('span', 'learning-course-name', course.name),
                    element('span', 'learning-course-state', value.done ? 'Completado' : value.completed > 0 ? `${value.percent}% · En curso` : 'Sin iniciar'));
                if (recommendation?.courseId === id) {
                    open.classList.add('is-recommended');
                    open.append(element('span', 'learning-recommended', 'Siguiente'));
                }
                item.append(open);
                list.append(item);
            });
            section.append(list);
            roadmap.append(section);
        });
        details.append(roadmap);
        route.append(details);
        if (recommendation) route.append(button('Continuar mi ruta', () => resume(recommendation.courseId), 'learning-button learning-primary'));
    }

    function onCourseOpen(url) {
        disconnect();
        const pathname = new URL(url, location.href).pathname;
        const course = courses().find(item => new URL(item.url, location.href).pathname === pathname);
        activeCourse = course || null;
        if (!course) { pendingResume = null; clearTimeout(deadline); return; }
        activeUser = userKey();
        if (pendingResume?.courseId !== course.courseId) pendingResume = null;
        const previous = readPointer();
        if (previous?.courseId !== course.courseId) savePointer({ courseId: course.courseId, lastLessonId: null, nextTitle: '', sectionTitle: '' });
        render();
    }

    function chooseLesson(lessons, lastId) {
        const index = lessons.findIndex(lesson => lesson.id === lastId);
        if (index >= 0 && !lessons[index].completed) return lessons[index];
        return lessons.slice(index + 1).find(lesson => !lesson.completed) || lessons.find(lesson => !lesson.completed);
    }

    function lessons() {
        try { return frame.contentWindow.GessofCourseProgress?.getLessons() || []; }
        catch { return []; }
    }

    function updateActive() {
        if (!activeCourse || !activeDocument || activeUser !== userKey()) return;
        if (pendingResume) {
            const tab = Array.from(activeDocument.querySelectorAll('button')).find(node => node.textContent.trim() === 'Curso')
                || activeDocument.querySelector('.main-nav-tab[onclick*="section-cursos"]');
            if (tab && !pendingResume.tabOpened) { pendingResume.tabOpened = true; tab.click(); }
            const videos = activeDocument.querySelector('.etapa-card--videos');
            if (videos && pendingResume.tabOpened && !pendingResume.stageOpened) { pendingResume.stageOpened = true; videos.click(); }
        }
        const items = lessons();
        if (!items.length) return;
        catalogs.set(activeCourse.courseId, items.map(lesson => lesson.id));
        const pointer = readPointer();
        if (pointer?.courseId !== activeCourse.courseId) return;
        const next = chooseLesson(items, pointer.lastLessonId);
        const updated = { ...pointer, nextTitle: next?.title || 'Todos los videos de este curso están marcados como vistos.', sectionTitle: next?.sectionTitle || '' };
        if (JSON.stringify(updated) !== JSON.stringify(pointer)) savePointer(updated);
        render();
        if (!pendingResume || !pendingResume.tabOpened) return;
        pendingResume = null;
        clearTimeout(deadline);
        if (!next) { setStatus('Curso completado. Puedes repasar sus clases o continuar con el siguiente curso de tu ruta.'); return; }
        next.element.scrollIntoView({ block: 'center', inline: 'center' });
        next.element.setAttribute('tabindex', '-1');
        next.element.focus({ preventScroll: true });
        setStatus(`Continúa con ${next.title}.`);
        if (!next.external) next.openElement?.click();
        // N8N conserva sus enlaces externos: no abrir una ventana después de una carga asíncrona.
    }

    function scheduleUpdate() {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(() => { scheduled = false; updateActive(); });
    }

    function onCourseClick(event) {
        if (activeUser !== userKey()) return;
        const target = event.target;
        if (target.closest('input, .video-checkbox, .video-important-btn, .pa-video-thumb')) return;
        const lesson = lessons().find(item => item.element.contains(target));
        if (!lesson || !lesson.openElement?.contains(target)) return;
        if (lesson.external) {
            const link = target.closest('a');
            if (!link || !link.getAttribute('href') || link.getAttribute('href') === '#') return;
        }
        savePointer({ courseId: activeCourse.courseId, lastLessonId: lesson.id, nextTitle: lesson.title, sectionTitle: lesson.sectionTitle });
        scheduleUpdate();
    }

    function disconnect() {
        observer?.disconnect();
        activeDocument?.removeEventListener('click', onCourseClick, true);
        activeDocument?.removeEventListener('change', scheduleUpdate, true);
        activeDocument = null;
    }

    function connect() {
        disconnect();
        if (!activeCourse || !frame.getAttribute('src')) return;
        try {
            if (frame.contentWindow.location.origin !== location.origin) return;
            activeDocument = frame.contentDocument;
        } catch { return; }
        if (!activeDocument?.body) return;
        activeDocument.addEventListener('click', onCourseClick, true);
        activeDocument.addEventListener('change', scheduleUpdate, true);
        observer = new MutationObserver(scheduleUpdate);
        observer.observe(activeDocument.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'title'] });
        scheduleUpdate();
    }

    function resume(id) {
        const course = courseById(id);
        if (!course) return;
        pendingResume = { courseId: id, tabOpened: false, stageOpened: false };
        setStatus('Buscando tu siguiente clase pendiente…');
        viewCourse(course.url, course.name);
        clearTimeout(deadline);
        deadline = setTimeout(() => {
            if (pendingResume) {
                pendingResume = null;
                setStatus('No se pudo localizar la clase. El curso está abierto para que puedas continuar desde su pestaña Curso.');
            }
        }, 15000);
    }

    frame.addEventListener('load', connect);
    window.addEventListener('storage', event => {
        if (event.storageArea !== localStorage) return;
        if (event.key === null) memory.clear();
        else if (event.key.startsWith('gessof_learning_resume_v1:')) memory.delete(event.key);
        render();
        scheduleUpdate();
    });
    window.addEventListener('pageshow', render);
    window.GessofLearning = Object.freeze({ refresh: render, onCourseOpen, resume });
    render();
})();
