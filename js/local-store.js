/**
 * Almacén local del portal (sin base de datos ni servicios externos).
 *
 * Mantiene la misma API que usaba el portal con su backend anterior, pero guarda
 * todo en localStorage de este navegador:
 *   - academy_store_v1   → usuarios (hash de contraseña), perfiles, proyectos, tareas y progreso
 *   - academy_session_v1 → id del usuario con sesión iniciada
 *
 * Primer ingreso: si no existe ningún usuario, la cuenta con la que se ingresa queda
 * creada como administrador. Los integrantes que agregue un administrador definen
 * su contraseña la primera vez que ingresan con su correo.
 *
 * Las contraseñas nunca se guardan en texto plano: se derivan con PBKDF2-SHA256 y sal aleatoria.
 */

const STORE_KEY = 'academy_store_v1';
const SESSION_KEY = 'academy_session_v1';
const PBKDF2_ITERATIONS = 150000;
const MIN_PASSWORD = 6;
const MAX_TEXT = 200;
const MAX_AVATAR_BYTES = 1024 * 1024;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EMPTY_STORE = () => ({ version: 1, users: [], profiles: [], projects: [], tasks: [], progress: [] });
const copy = value => (value === undefined ? undefined : JSON.parse(JSON.stringify(value)));

function readStore() {
    try {
        const parsed = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
        if (!parsed || typeof parsed !== 'object') return EMPTY_STORE();
        const base = EMPTY_STORE();
        for (const key of Object.keys(base)) {
            if (key !== 'version' && Array.isArray(parsed[key])) base[key] = parsed[key];
        }
        return base;
    } catch (error) {
        console.error('[local-store] Datos locales dañados; se usa un almacén vacío.', error);
        return EMPTY_STORE();
    }
}

function writeStore(store) {
    try {
        localStorage.setItem(STORE_KEY, JSON.stringify(store));
    } catch (error) {
        // QuotaExceededError u otros: se informa a la UI para que muestre el error.
        throw new Error('No hay espacio suficiente en el almacenamiento del navegador.');
    }
}

function mutate(fn) {
    const store = readStore();
    const result = fn(store);
    writeStore(store);
    return copy(result);
}

function cleanText(value, max = MAX_TEXT) {
    if (value === null || value === undefined) return '';
    return String(value).trim().slice(0, max);
}

function normalizeEmail(email) {
    const value = cleanText(email, 254).toLowerCase();
    if (!EMAIL_RE.test(value)) throw new Error('Ingresa un correo electrónico válido.');
    return value;
}

function newId() {
    return crypto.randomUUID ? crypto.randomUUID() : `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function toHex(buffer) {
    return [...new Uint8Array(buffer)].map(b => b.toString(16).padStart(2, '0')).join('');
}

async function hashPassword(password, saltHex) {
    if (!crypto?.subtle) throw new Error('Abre el portal desde http://localhost o https:// para poder iniciar sesión.');
    const salt = saltHex ? Uint8Array.from(saltHex.match(/../g).map(h => parseInt(h, 16))) : crypto.getRandomValues(new Uint8Array(16));
    const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: PBKDF2_ITERATIONS, hash: 'SHA-256' }, key, 256);
    return { salt: toHex(salt), hash: toHex(bits) };
}

function validatePassword(password) {
    if (typeof password !== 'string' || password.length < MIN_PASSWORD) {
        throw new Error(`La contraseña debe tener al menos ${MIN_PASSWORD} caracteres.`);
    }
    if (password.length > 128) throw new Error('La contraseña es demasiado larga.');
}

function profileFromMember(member, previous = {}) {
    return {
        ...previous,
        id: member.id ?? previous.id ?? newId(),
        name: cleanText(member.name ?? previous.name) || 'Sin nombre',
        role: cleanText(member.role ?? previous.role) || 'Usuario',
        skills: Array.isArray(member.skills) ? member.skills.map(s => cleanText(s, 60)).filter(Boolean).slice(0, 30) : (previous.skills || []),
        system_role: ['admin', 'dev', 'viewer'].includes(member.systemRole || member.system_role) ? (member.systemRole || member.system_role) : (previous.system_role || 'dev'),
        avatar: member.avatar === undefined ? (previous.avatar ?? null) : (member.avatar || null),
        email: member.email ? cleanText(member.email, 254).toLowerCase() : (previous.email || '')
    };
}

function sessionUser(store) {
    const id = localStorage.getItem(SESSION_KEY);
    if (!id) return null;
    const profile = store.profiles.find(p => String(p.id) === String(id));
    if (!profile) return null;
    const user = { id: profile.id, email: profile.email, user_metadata: {} };
    return { session: { user }, user, profile };
}

// ==========================================
// AUTENTICACIÓN
// ==========================================

/** true si todavía no existe ningún usuario (el próximo ingreso crea al administrador). */
export function isFirstRun() {
    return readStore().users.length === 0;
}

export async function login(email, password) {
    const mail = normalizeEmail(email);
    validatePassword(password);
    const store = readStore();
    let user = store.users.find(u => u.email === mail);

    if (!user) {
        const profile = store.profiles.find(p => (p.email || '').toLowerCase() === mail);
        const firstRun = store.users.length === 0;
        if (!firstRun && !profile) throw new Error('Credenciales incorrectas.');
        // Primer ingreso del portal (admin) o activación de un integrante creado por un admin.
        const credentials = await hashPassword(password);
        const id = profile ? profile.id : newId();
        user = { id, email: mail, ...credentials };
        store.users.push(user);
        if (!profile) {
            store.profiles.push(profileFromMember({
                id, email: mail, name: mail.split('@')[0], role: 'Administrador', systemRole: 'admin', skills: []
            }));
        }
    } else {
        const { hash } = await hashPassword(password, user.salt);
        if (hash !== user.hash) throw new Error('Credenciales incorrectas.');
    }

    writeStore(store);
    localStorage.setItem(SESSION_KEY, user.id);
    const result = sessionUser(store);
    return copy({ user: result.user, profile: result.profile });
}

export async function logout() {
    localStorage.removeItem(SESSION_KEY);
}

export async function getCurrentSession() {
    return copy(sessionUser(readStore()));
}

export async function updateProfileAndAuth(updates, newPassword) {
    const store = readStore();
    if (updates && Object.keys(updates).length > 0) {
        const index = store.profiles.findIndex(p => String(p.id) === String(updates.id));
        if (index === -1) throw new Error('No se encontró el perfil a actualizar.');
        const row = profileFromMember({ ...updates, systemRole: updates.system_role }, store.profiles[index]);
        store.profiles[index] = row;
        const user = store.users.find(u => String(u.id) === String(row.id));
        if (user && row.email) user.email = row.email;
        writeStore(store);
        return copy(row);
    }
    if (newPassword) {
        validatePassword(newPassword);
        const current = sessionUser(store);
        const user = current && store.users.find(u => String(u.id) === String(current.user.id));
        if (!user) throw new Error('Inicia sesión para cambiar la contraseña.');
        Object.assign(user, await hashPassword(newPassword));
        writeStore(store);
    }
    return true;
}

/** Convierte la imagen en data URL (se guarda junto al perfil en este navegador). */
export async function uploadAvatar(file) {
    if (!file) return null;
    if (!/^image\/(png|jpe?g|gif|webp)$/.test(file.type)) throw new Error('Formato de imagen no permitido.');
    if (file.size > MAX_AVATAR_BYTES) throw new Error('La imagen supera 1 MB.');
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error('No se pudo leer la imagen.'));
        reader.readAsDataURL(file);
    });
}

// ==========================================
// PROYECTOS
// ==========================================

export async function getProjects() {
    const { projects } = readStore();
    return copy([...projects].sort((a, b) => String(b.start || '').localeCompare(String(a.start || ''))));
}

export async function saveProject(projectObj) {
    return mutate(store => {
        const row = {
            id: projectObj.id ?? newId(),
            name: cleanText(projectObj.name), client: cleanText(projectObj.client), manager: cleanText(projectObj.manager),
            status: cleanText(projectObj.status, 40) || 'active', start: projectObj.start || null, end: projectObj.end || null,
            progress: Math.max(0, Math.min(100, Number(projectObj.progress) || 0)),
            teamMembers: Array.isArray(projectObj.teamMembers) ? projectObj.teamMembers.map(m => cleanText(m)) : [],
            logs: Array.isArray(projectObj.logs) ? projectObj.logs : []
        };
        const index = store.projects.findIndex(p => String(p.id) === String(row.id));
        if (index === -1) store.projects.push(row); else store.projects[index] = row;
        return row;
    });
}

export async function deleteProject(projectId) {
    mutate(store => { store.projects = store.projects.filter(p => String(p.id) !== String(projectId)); });
    return true;
}

// ==========================================
// TAREAS
// ==========================================

export async function getTasks() {
    const { tasks } = readStore();
    return copy([...tasks].sort((a, b) => String(a.due || '').localeCompare(String(b.due || ''))));
}

export async function saveTask(taskObj) {
    return mutate(store => {
        const existing = Number.isInteger(taskObj.id) ? store.tasks.find(t => t.id === taskObj.id) : null;
        const id = existing ? existing.id : store.tasks.reduce((max, t) => Math.max(max, Number(t.id) || 0), 0) + 1;
        const row = {
            id, title: cleanText(taskObj.title), project: taskObj.project ?? null, priority: cleanText(taskObj.priority, 20) || 'medium',
            assignedTo: cleanText(taskObj.assignedTo), status: cleanText(taskObj.status, 40) || 'pending', completed: Boolean(taskObj.completed),
            due: taskObj.due || null, created_at: existing?.created_at || new Date().toISOString()
        };
        if (existing) Object.assign(existing, row); else store.tasks.push(row);
        return row;
    });
}

export async function updateTaskStatus(taskId, status, isCompleted) {
    mutate(store => {
        const task = store.tasks.find(t => String(t.id) === String(taskId));
        if (task) Object.assign(task, { status: cleanText(status, 40), completed: Boolean(isCompleted) });
    });
    return true;
}

export async function deleteTask(taskId) {
    mutate(store => { store.tasks = store.tasks.filter(t => String(t.id) !== String(taskId)); });
    return true;
}

// ==========================================
// EQUIPO
// ==========================================

export async function getTeamSize() {
    return readStore().profiles.length;
}

export async function getTeamMembers() {
    const { profiles } = readStore();
    return copy([...profiles].sort((a, b) => String(a.name).localeCompare(String(b.name), 'es')));
}

export async function saveTeamMember(memberObj) {
    mutate(store => {
        const index = store.profiles.findIndex(p => String(p.id) === String(memberObj.id));
        if (index === -1) throw new Error('No se encontró el integrante.');
        store.profiles[index] = profileFromMember(memberObj, store.profiles[index]);
        const user = store.users.find(u => String(u.id) === String(memberObj.id));
        if (user && store.profiles[index].email) user.email = store.profiles[index].email;
    });
    return true;
}

export async function createTeamMember(memberObj) {
    mutate(store => {
        const row = profileFromMember(memberObj);
        if (row.email && store.profiles.some(p => (p.email || '').toLowerCase() === row.email)) {
            throw new Error('Ya existe un integrante con ese correo.');
        }
        store.profiles.push(row);
    });
    return true;
}

export async function deleteTeamMember(id) {
    mutate(store => {
        store.profiles = store.profiles.filter(p => String(p.id) !== String(id));
        store.users = store.users.filter(u => String(u.id) !== String(id));
        store.progress = store.progress.filter(r => String(r.user_id) !== String(id));
    });
    return true;
}

// ==========================================
// PROGRESO CURSOS
// ==========================================

export async function getCourseProgress(userId, courseId) {
    const row = readStore().progress.find(r => String(r.user_id) === String(userId) && r.course_id === courseId);
    return copy(row || null);
}

export async function saveCourseProgress(userId, courseId, watchedVideosArr, totalVideos) {
    mutate(store => {
        const row = {
            user_id: userId, course_id: cleanText(courseId, 80),
            watched_videos: Array.isArray(watchedVideosArr) ? watchedVideosArr.map(String) : [],
            total_videos: Number(totalVideos) || 0, updated_at: new Date().toISOString()
        };
        const index = store.progress.findIndex(r => String(r.user_id) === String(userId) && r.course_id === row.course_id);
        if (index === -1) store.progress.push(row); else store.progress[index] = row;
    });
    return true;
}

export async function deleteObsoleteCourseProgress() {
    // Conservada por compatibilidad: ninguna pantalla borra avances al cargar.
    return false;
}

export async function getAllProgressForAdmin() {
    const store = readStore();
    return copy(store.progress.map(row => {
        const profile = store.profiles.find(p => String(p.id) === String(row.user_id));
        return { ...row, profiles: profile ? { name: profile.name, email: profile.email } : null };
    }));
}
