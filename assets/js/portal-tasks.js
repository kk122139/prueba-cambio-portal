/** Presentación de tareas: conserva los filtros y controladores existentes del portal. */
(() => {
    'use strict';
    const labels = { pending: 'Pendiente', in_progress: 'En curso', completed: 'Completada', blocked: 'Bloqueada' };
    // Mismo orden que cycleTaskStatus en index.html.
    const cycle = ['pending', 'in_progress', 'completed', 'blocked'];
    // Columnas cuyo grupo de completadas está abierto; sobrevive a los re-render (auto-refresco, cambios de estado).
    const openDone = new Set();
    const node = (tag, className, text) => {
        const element = document.createElement(tag);
        element.className = className || '';
        if (text) element.textContent = text;
        return element;
    };
    const icon = name => {
        const element = node('i', name);
        element.setAttribute('aria-hidden', 'true');
        return element;
    };
    function action(text, className, callback) {
        const button = node('button', className, text);
        button.type = 'button';
        button.addEventListener('click', callback);
        return button;
    }
    function initials(name) {
        const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
        return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
    }
    const statusOf = task => labels[task.status] ? task.status : task.completed ? 'completed' : 'pending';
    // Activas: primero las que vencen antes; sin fecha al final. Completadas: las más recientes primero.
    const byDueAsc = (a, b) => (a.due || '9999').localeCompare(b.due || '9999');
    const byDueDesc = (a, b) => (b.due || '').localeCompare(a.due || '');

    function buildCard(task, priority, { team, projects, restricted, formatDate, onCycle, onDelete, onEdit }) {
        const status = statusOf(task);
        const card = node('article', 'portal-task-card');
        card.dataset.status = status;
        card.dataset.priority = priority;
        const header = node('div', 'portal-task-header');
        header.append(node('span', 'portal-task-status', labels[status]));
        if (!restricted) {
            const tools = node('div', 'portal-task-tools');
            if (onEdit) {
                // Disponible en cualquier estado, incluso completada.
                const edit = action('', 'portal-task-edit', event => { event.stopPropagation(); onEdit(task.id); });
                edit.append(icon('fa-regular fa-pen-to-square'));
                edit.title = 'Editar tarea';
                edit.setAttribute('aria-label', `Editar tarea: ${task.title}`);
                tools.append(edit);
            }
            const remove = action('', 'portal-task-delete', event => onDelete(task.id, event));
            remove.append(icon('fa-regular fa-trash-can'));
            remove.title = 'Eliminar tarea';
            remove.setAttribute('aria-label', `Eliminar tarea: ${task.title}`);
            tools.append(remove);
            header.append(tools);
        }
        const title = node('h4', 'portal-task-heading');
        const titleButton = action('', 'portal-task-title', () => onCycle(task.id));
        titleButton.append(node('span', 'portal-task-title-text', task.title || 'Tarea sin título'));
        // El título se recorta a dos líneas; el texto completo queda en el tooltip y en el nombre accesible.
        titleButton.title = task.title || '';
        titleButton.setAttribute('aria-label', `Cambiar estado de ${task.title}. Estado actual: ${labels[status]}`);
        title.append(titleButton);
        card.append(header, title);
        const project = projects.find(item => String(item.id) === String(task.project));
        if (project) {
            const projectLine = node('p', 'portal-task-project');
            projectLine.append(icon('fa-regular fa-folder'), node('span', '', project.name));
            card.append(projectLine);
        }
        const metadata = node('div', 'portal-task-metadata');
        const date = node('span', 'portal-task-due');
        date.append(icon('fa-regular fa-calendar'));
        if (task.due) {
            // Una fecha sin hora representa el día local, no medianoche UTC.
            const displayDate = /^\d{4}-\d{2}-\d{2}$/.test(task.due) ? `${task.due}T12:00:00` : task.due;
            const time = node('time', '', formatDate(displayDate));
            time.dateTime = task.due;
            date.append(node('span', 'portal-task-meta-label', 'Vence'), time);
            const today = new Date();
            const localDay = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
            if (status !== 'completed' && /^\d{4}-\d{2}-\d{2}/.test(task.due) && task.due.slice(0, 10) < localDay) {
                date.classList.add('is-overdue');
                date.append(node('span', 'portal-task-overdue', 'Vencida'));
            }
        } else date.append(node('span', 'portal-task-meta-label', 'Sin fecha límite'));
        const assignee = node('div', 'portal-task-assignee');
        const member = team.find(item => item.name === task.assignedTo);
        const badge = node('span', 'portal-task-initials');
        badge.setAttribute('aria-hidden', 'true');
        if (task.assignedTo && task.assignedTo.trim()) badge.textContent = initials(task.assignedTo);
        else {
            badge.classList.add('is-empty');
            badge.append(icon('fa-regular fa-user'));
        }
        assignee.append(badge);
        if (member?.avatar) {
            const image = node('img', 'portal-task-avatar');
            image.src = member.avatar;
            image.alt = '';
            image.loading = 'lazy';
            image.addEventListener('load', () => badge.remove());
            image.addEventListener('error', () => image.remove());
            badge.before(image);
        }
        const name = node('span', 'portal-task-assignee-name', task.assignedTo || 'Sin asignar');
        name.title = task.assignedTo || 'Sin asignar';
        assignee.append(name);
        metadata.append(date, assignee);
        const next = cycle[(cycle.indexOf(status) + 1) % cycle.length];
        const cycleButton = action('', 'portal-task-cycle', () => onCycle(task.id));
        cycleButton.append(node('span', '', `Mover a ${labels[next]}`), icon('fa-solid fa-arrow-right'));
        card.append(metadata, cycleButton);
        // Se conserva el clic sobre el fondo de la tarjeta; los botones actúan una sola vez.
        card.addEventListener('click', event => {
            if (!event.target.closest('button, a')) onCycle(task.id);
        });
        return card;
    }

    function render({ tasks, team, projects, currentUser, formatDate, onCycle, onDelete, onEdit }) {
        const restricted = ['dev', 'viewer'].includes(currentUser?.systemRole);
        const context = { team, projects, restricted, formatDate, onCycle, onDelete, onEdit };
        for (const priority of ['high', 'medium', 'low']) {
            const container = document.getElementById('tasks' + priority[0].toUpperCase() + priority.slice(1));
            if (!container) continue;
            const filtered = tasks.filter(task => task.priority === priority && (!restricted || task.assignedTo === currentUser.name));
            const heading = container.closest('.card')?.querySelector('.card-title');
            if (heading) {
                let count = heading.querySelector('.portal-task-count');
                if (!count) { count = node('span', 'portal-task-count'); heading.append(count); }
                count.textContent = String(filtered.length);
                count.setAttribute('aria-label', `${filtered.length} tareas`);
            }
            container.replaceChildren();
            if (!filtered.length) {
                container.append(node('p', 'portal-tasks-empty', 'No hay tareas en esta prioridad.'));
                continue;
            }
            const active = filtered.filter(task => statusOf(task) !== 'completed').sort(byDueAsc);
            const done = filtered.filter(task => statusOf(task) === 'completed').sort(byDueDesc);
            if (!active.length) container.append(node('p', 'portal-tasks-empty', 'Sin tareas activas.'));
            for (const task of active) container.append(buildCard(task, priority, context));
            if (done.length) {
                // Las completadas se agrupan al final, plegadas, para que las activas queden a la vista.
                const group = node('details', 'portal-task-done');
                group.open = openDone.has(priority);
                group.addEventListener('toggle', () => group.open ? openDone.add(priority) : openDone.delete(priority));
                const summary = node('summary', 'portal-task-done-summary');
                summary.append(icon('fa-solid fa-chevron-right'), node('span', '', `Completadas (${done.length})`));
                group.append(summary);
                const list = node('div', 'portal-task-done-list');
                for (const task of done) list.append(buildCard(task, priority, context));
                group.append(list);
                container.append(group);
            }
        }
    }
    window.GessofTasks = Object.freeze({ render });
})();
