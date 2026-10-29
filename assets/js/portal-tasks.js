/** Presentación de tareas: conserva los filtros y controladores existentes del portal. */
(() => {
    'use strict';
    const labels = { pending: 'Pendiente', in_progress: 'En curso', completed: 'Completada', blocked: 'Bloqueada' };
    const node = (tag, className, text) => {
        const element = document.createElement(tag);
        element.className = className || '';
        if (text) element.textContent = text;
        return element;
    };
    function action(text, className, callback) {
        const button = node('button', className, text);
        button.type = 'button';
        button.addEventListener('click', callback);
        return button;
    }
    function render({ tasks, team, projects, currentUser, formatDate, onCycle, onDelete }) {
        const restricted = ['dev', 'viewer'].includes(currentUser?.systemRole);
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
            for (const task of filtered) {
                const status = labels[task.status] ? task.status : task.completed ? 'completed' : 'pending';
                const card = node('article', 'portal-task-card');
                card.dataset.status = status;
                card.dataset.priority = priority;
                const header = node('div', 'portal-task-header');
                header.append(node('span', 'portal-task-status', labels[status]));
                if (!restricted) {
                    const remove = action('Eliminar', 'portal-task-delete', event => onDelete(task.id, event));
                    remove.setAttribute('aria-label', `Eliminar tarea: ${task.title}`);
                    header.append(remove);
                }
                const title = node('h4', 'portal-task-heading');
                const titleButton = action(task.title || 'Tarea sin título', 'portal-task-title', () => onCycle(task.id));
                titleButton.setAttribute('aria-label', `Cambiar estado de ${task.title}. Estado actual: ${labels[status]}`);
                title.append(titleButton);
                card.append(header, title);
                const project = projects.find(item => String(item.id) === String(task.project));
                if (project) card.append(node('p', 'portal-task-project', project.name));
                const metadata = node('div', 'portal-task-metadata');
                const date = node('span', 'portal-task-due');
                if (task.due) {
                    // Una fecha sin hora representa el día local, no medianoche UTC.
                    const displayDate = /^\d{4}-\d{2}-\d{2}$/.test(task.due) ? `${task.due}T12:00:00` : task.due;
                    const time = node('time', '', formatDate(displayDate));
                    time.dateTime = task.due;
                    date.append(node('span', 'portal-task-meta-label', 'Vencimiento'), time);
                    const today = new Date();
                    const localDay = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
                    if (status !== 'completed' && /^\d{4}-\d{2}-\d{2}/.test(task.due) && task.due.slice(0, 10) < localDay) {
                        date.classList.add('is-overdue');
                        date.append(node('span', 'portal-task-overdue', 'Vencida'));
                    }
                } else date.append(node('span', 'portal-task-meta-label', 'Sin fecha límite'));
                const assignee = node('div', 'portal-task-assignee');
                const member = team.find(item => item.name === task.assignedTo);
                if (member?.avatar) {
                    const image = node('img', 'portal-task-avatar');
                    image.src = member.avatar;
                    image.alt = '';
                    image.loading = 'lazy';
                    image.addEventListener('error', () => image.remove());
                    assignee.append(image);
                }
                assignee.append(node('span', '', task.assignedTo || 'Sin asignar'));
                metadata.append(date, assignee);
                card.append(metadata, action('Cambiar estado →', 'portal-task-cycle', () => onCycle(task.id)));
                // Se conserva el clic sobre el fondo de la tarjeta; los botones actúan una sola vez.
                card.addEventListener('click', event => {
                    if (!event.target.closest('button, a')) onCycle(task.id);
                });
                container.append(card);
            }
        }
    }
    window.GessofTasks = Object.freeze({ render });
})();
