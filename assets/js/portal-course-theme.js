/** Sincroniza el tema del portal y su curso del mismo origen usando los controles existentes. */
(() => {
    'use strict';
    const frame = document.getElementById('courseFrame');
    if (!frame) return;
    const toggleSelector = '.theme-toggle-header, .pa-theme-btn, button[onclick="toggleTheme()"], button[title="Modo claro"], button[title="Modo oscuro"]';
    let courseDocument, courseObserver, mountObserver, pending = false, applying = false;

    function scheduleSync() {
        if (pending) return;
        pending = true;
        requestAnimationFrame(() => {
            pending = false;
            syncCourse();
        });
    }

    function syncCourse() {
        if (!courseDocument?.body) return;
        const button = courseDocument.querySelector(toggleSelector);
        if (!button) return; // React puede no haber montado todavía su cabecera.
        mountObserver?.disconnect();
        const dark = !document.body.classList.contains('light-mode');
        if (courseDocument.body.classList.contains('dark') !== dark) {
            // El control nativo también actualiza el almacenamiento y el estado de React.
            applying = true;
            try { button.click(); } finally { applying = false; }
        }
        // Igual que el portal: luna representa el tema oscuro actual y sol el claro.
        // Los controles nativos de varios cursos mostraban el tema de destino, al revés.
        const icon = button.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-sun', !dark);
            icon.classList.toggle('fa-moon', dark);
            icon.style.color = 'var(--primary, #0099d8)';
        }
        button.setAttribute('aria-label', dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
        button.title = dark ? 'Modo claro' : 'Modo oscuro';
    }

    function onCourseClick(event) {
        if (applying || !event.target.closest?.(toggleSelector)) return;
        const clickedDocument = courseDocument;
        // Esperar al controlador del curso (incluidos los efectos de React).
        requestAnimationFrame(() => {
            if (clickedDocument === courseDocument && courseDocument?.body) {
                window.changeTheme(courseDocument.body.classList.contains('dark') ? 'dark' : 'light');
            }
        });
    }

    function connectCourse() {
        courseObserver?.disconnect();
        mountObserver?.disconnect();
        courseDocument?.removeEventListener('click', onCourseClick, true);
        courseDocument = null;
        if (!frame.getAttribute('src')) return;
        try {
            if (frame.contentWindow.location.origin !== location.origin) return;
            courseDocument = frame.contentDocument;
        } catch { return; }
        if (!courseDocument?.body) return;
        courseDocument.addEventListener('click', onCourseClick, true);
        courseObserver = new MutationObserver(scheduleSync);
        courseObserver.observe(courseDocument.body, { attributes: true, attributeFilter: ['class'] });
        mountObserver = new MutationObserver(scheduleSync);
        mountObserver.observe(courseDocument.body, { childList: true, subtree: true });
        scheduleSync();
    }

    frame.addEventListener('load', connectCourse);
    new MutationObserver(scheduleSync).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    window.addEventListener('storage', event => {
        if (event.storageArea === localStorage && event.key === 'theme' && ['light', 'dark'].includes(event.newValue)) {
            window.changeTheme(event.newValue);
        }
    });
    connectCourse();
})();
