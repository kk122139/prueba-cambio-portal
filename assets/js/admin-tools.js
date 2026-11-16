/* Informes y editores de foto. No realiza solicitudes de guardado por su cuenta. */
(() => {
    'use strict';
    const editors = {};
    const value = id => document.getElementById(id).value.trim();
    const esc = text => String(text ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const initials = name => String(name || 'Usuario').trim().split(/\s+/).slice(0, 2).map(s => s[0]).join('').toUpperCase();
    const validPhotoUrl = url => { try { return ['https:', 'http:'].includes(new URL(url).protocol); } catch { return false; } };
    function fallback(name) {
        return 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"><rect width="96" height="96" rx="48" fill="#075985"/><text x="48" y="59" text-anchor="middle" font-family="Arial" font-size="32" fill="white">${esc(initials(name))}</text></svg>`);
    }
    function setAvatarImage(img, url, name) {
        const placeholder = fallback(name);
        img.alt = `Foto de ${name || 'usuario'}`;
        img.onerror = () => { img.onerror = null; img.src = placeholder; };
        const inlineRaster = /^data:image\/(?:png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(url || '');
        const src = url && (validPhotoUrl(url) || inlineRaster) ? url : placeholder;
        if (img.getAttribute('src') !== src) img.src = src;
    }
    function paint(editor) {
        if (editor.blob) URL.revokeObjectURL(editor.blob);
        editor.blob = null;
        const file = editor.input.files[0];
        const url = editor.url?.value.trim();
        let source = editor.removed ? null : (url || editor.saved);
        if (file) { editor.blob = URL.createObjectURL(file); source = editor.blob; }
        const img = editor.root.querySelector('img');
        if (editor.blob) { img.onerror = () => setAvatarImage(img, null, editor.name); img.src = editor.blob; }
        else setAvatarImage(img, source, editor.name);
        editor.root.querySelector('[data-avatar-status]').textContent = editor.removed ? 'Foto eliminada al guardar.' : file ? `Nueva foto: ${file.name}` : source ? 'Foto actual. Elige una imagen para reemplazarla.' : 'Sin foto: se mostrarán tus iniciales.';
        editor.root.querySelector('[data-avatar-remove]').disabled = !source && !file;
    }
    function resetAvatar(kind, avatar, name) {
        const e = editors[kind];
        if (!e) return;
        e.saved = avatar || null; e.name = name; e.removed = false; e.input.value = '';
        if (e.url) e.url.value = '';
        paint(e);
    }
    function setup(kind, inputId, urlId) {
        const root = document.querySelector(`[data-avatar-editor="${kind}"]`);
        const input = document.getElementById(inputId);
        root.className = 'avatar-editor';
        root.innerHTML = '<img width="80" height="80" alt="Vista previa de foto"><div><p data-avatar-status role="status"></p><p class="avatar-help">JPG, PNG, WebP o GIF · Máximo 5 MB. Los cambios se aplican al guardar.</p><button type="button" class="btn-outline-custom" data-avatar-remove>Borrar foto</button></div>';
        const e = editors[kind] = { root, input, url: document.getElementById(urlId), removed: false, saved: null, name: 'Usuario' };
        input.addEventListener('change', () => {
            const file = input.files[0];
            if (file && (!['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.type) || file.size > 5 * 1024 * 1024)) {
                input.value = ''; showToast('Elige una imagen JPG, PNG, WebP o GIF de hasta 5 MB.', 'warning');
            } else if (file) { e.removed = false; if (e.url) e.url.value = ''; }
            paint(e);
        });
        e.url?.addEventListener('input', () => { e.removed = false; input.value = ''; paint(e); });
        root.querySelector('[data-avatar-remove]').addEventListener('click', () => {
            if (currentUser?.systemRole !== 'admin') return;
            e.removed = true; input.value = ''; if (e.url) e.url.value = ''; paint(e);
        });
        resetAvatar(kind, null, 'Usuario');
    }
    function generateReport({ projects, tasks }) {
        const author = value('reportAuthor'), period = value('reportPeriod');
        const ids = new Set([...document.querySelectorAll('#reportProjectsSelect input:checked')].map(node => node.value));
        const selected = projects.filter(p => ids.has(String(p.id)));
        if (!author || !period || !selected.length) return showToast('Completa colaborador, período y al menos un proyecto.', 'warning');
        const related = tasks.filter(t => selected.some(p => String(p.id) === String(t.project)));
        const completed = related.filter(t => t.status === 'completed' || t.completed).length;
        const progress = p => Math.min(100, Math.max(0, Number(p.progress) || 0));
        const average = Math.round(selected.reduce((sum, p) => sum + progress(p), 0) / selected.length);
        const section = (title, text, empty) => `<section><h3>${title}</h3><p class="report-paragraph">${esc(text || empty)}</p></section>`;
        document.getElementById('reportPreview').innerHTML = `<article id="actualReportContent" class="report-document">
            <header><p class="report-brand">ACADEMIA TI · INFORME DE AVANCE</p><h2>Informe de proyectos y actividades</h2><dl><div><dt>Colaborador</dt><dd>${esc(author)}</dd></div><div><dt>Período informado</dt><dd>${esc(period)}</dd></div><div><dt>Generado</dt><dd>${esc(new Date().toLocaleDateString('es-CL'))}</dd></div></dl></header>
            <section><h3>1. Resumen general</h3><div class="report-metrics"><p><strong>${selected.length}</strong>Proyectos</p><p><strong>${average}%</strong>Avance promedio</p><p><strong>${completed}/${related.length}</strong>Tareas completadas</p></div><p class="report-note">Estado actual de los proyectos seleccionados. El período es una referencia ingresada por el autor; las métricas no representan un historial filtrado por fechas.</p></section>
            <section><h3>2. Detalle de proyectos</h3><div class="report-table-scroll"><table><thead><tr><th>Proyecto / Cliente</th><th>Estado</th><th>Avance</th><th>Responsable</th></tr></thead><tbody>${selected.map(p => `<tr><td><strong>${esc(p.name)}</strong><br>${esc(p.client || 'Sin cliente')}</td><td>${esc(getStatusLabel(p.status))}</td><td>${progress(p)}%</td><td>${esc(p.manager || 'Sin asignar')}</td></tr>`).join('')}</tbody></table></div></section>
            ${section('3. Actividades realizadas', value('reportActivities'), 'Sin actividades detalladas.')}
            ${section('4. Bloqueos y riesgos', value('reportBlockers'), 'Sin bloqueos informados.')}
            ${section('5. Próximos pasos', value('reportNext'), 'Sin próximos pasos definidos.')}
            <footer>Academia TI · Documento generado desde el portal</footer></article>`;
        showToast('Informe generado', 'success');
    }
    function printReport() {
        const report = document.getElementById('actualReportContent');
        if (!report) return showToast('Primero genera un informe', 'warning');
        const target = window.open('', '_blank');
        if (!target) return showToast('Permite las ventanas emergentes para imprimir el informe.', 'warning');
        target.opener = null;
        const css = new URL('assets/css/admin-tools.css', location.href).href;
        target.document.write(`<!doctype html><html lang="es"><head><meta charset="UTF-8"><title>Informe de avance</title><link rel="stylesheet" href="${esc(css)}"></head><body>${report.outerHTML}</body></html>`);
        target.addEventListener('load', () => target.print(), { once: true });
        target.document.close();
    }
    window.PortalAdmin = { generateReport, printReport, resetAvatar, validPhotoUrl, setAvatarImage,
        avatarState: kind => ({ removed: !!editors[kind]?.removed }),
        syncSettingsAvatar(user) { const e = editors.settings; if (e && e.userId !== user.id) { e.userId = user.id; resetAvatar('settings', user.avatar, user.name); } }
    };
    setup('settings', 'settingAvatar');
    setup('member', 'newMemberPhoto', 'newMemberPhotoUrl');
})();
