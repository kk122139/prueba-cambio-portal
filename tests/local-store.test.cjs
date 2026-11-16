// Pruebas unitarias del almacén local (js/local-store.js) con un localStorage en memoria.
const { test, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

class MemoryStorage {
    constructor() { this.map = new Map(); }
    getItem(k) { return this.map.has(k) ? this.map.get(k) : null; }
    setItem(k, v) { this.map.set(k, String(v)); }
    removeItem(k) { this.map.delete(k); }
    clear() { this.map.clear(); }
}
globalThis.localStorage = new MemoryStorage();
const load = () => import(pathToFileURL(path.resolve(__dirname, '../js/local-store.js')).href);

beforeEach(() => localStorage.clear());

test('El primer ingreso crea al administrador y la contraseña no queda en texto plano', async () => {
    const store = await load();
    assert.equal(store.isFirstRun(), true);
    const { user, profile } = await store.login('  Admin@Example.test ', 'clave-segura');
    assert.equal(user.email, 'admin@example.test');
    assert.equal(profile.system_role, 'admin');
    assert.equal(store.isFirstRun(), false);
    const raw = localStorage.getItem('academy_store_v1');
    assert.equal(raw.includes('clave-segura'), false);
    assert.match(JSON.parse(raw).users[0].hash, /^[0-9a-f]{64}$/);
    const session = await store.getCurrentSession();
    assert.equal(session.profile.id, profile.id);
});

test('Rechaza contraseña incorrecta, correos desconocidos y entradas inválidas', async () => {
    const store = await load();
    await store.login('admin@example.test', 'clave-segura');
    await store.logout();
    assert.equal(await store.getCurrentSession(), null);
    await assert.rejects(store.login('admin@example.test', 'otra-clave'), /Credenciales incorrectas/);
    await assert.rejects(store.login('nadie@example.test', 'clave-segura'), /Credenciales incorrectas/);
    await assert.rejects(store.login('no-es-correo', 'clave-segura'), /correo electrónico válido/);
    await assert.rejects(store.login('admin@example.test', '123'), /al menos 6/);
    const ok = await store.login('admin@example.test', 'clave-segura');
    assert.equal(ok.profile.system_role, 'admin');
});

test('Un integrante creado por el admin define su contraseña en su primer ingreso y conserva su rol', async () => {
    const store = await load();
    await store.login('admin@example.test', 'clave-segura');
    await store.createTeamMember({ id: 'm1', name: 'Ana', role: 'Dev', systemRole: 'viewer', email: 'ana@example.test', skills: ['Java', ' '] });
    await assert.rejects(store.createTeamMember({ id: 'm2', name: 'Copia', email: 'ANA@example.test' }), /Ya existe/);
    await store.logout();
    const { profile } = await store.login('ana@example.test', 'clave-de-ana');
    assert.equal(profile.id, 'm1');
    assert.equal(profile.system_role, 'viewer');
    assert.deepEqual(profile.skills, ['Java']);
    await store.logout();
    await assert.rejects(store.login('ana@example.test', 'otra-clave'), /Credenciales incorrectas/);
});

test('Cambiar la contraseña invalida la anterior', async () => {
    const store = await load();
    await store.login('admin@example.test', 'clave-segura');
    await store.updateProfileAndAuth(null, 'clave-nueva');
    await store.logout();
    await assert.rejects(store.login('admin@example.test', 'clave-segura'), /Credenciales incorrectas/);
    await store.login('admin@example.test', 'clave-nueva');
});

test('Proyectos, tareas, equipo y progreso se guardan, ordenan y eliminan', async () => {
    const store = await load();
    const { profile } = await store.login('admin@example.test', 'clave-segura');
    await store.saveProject({ id: 'p1', name: 'Viejo', start: '2026-01-01', progress: 150 });
    await store.saveProject({ id: 'p2', name: 'Nuevo', start: '2026-06-01' });
    const projects = await store.getProjects();
    assert.deepEqual(projects.map(p => p.id), ['p2', 'p1']);
    assert.equal(projects[1].progress, 100);

    const t1 = await store.saveTask({ title: 'B', project: 'p1', due: '2026-12-01', status: 'pending' });
    const t2 = await store.saveTask({ title: 'A', project: 'p1', due: '2026-11-01', status: 'pending' });
    assert.equal(t2.id, t1.id + 1);
    await store.updateTaskStatus(t1.id, 'completed', true);
    let tasks = await store.getTasks();
    assert.deepEqual(tasks.map(t => t.title), ['A', 'B']);
    assert.equal(tasks[1].completed, true);
    await store.saveTask({ ...tasks[1], title: 'B editada' });
    tasks = await store.getTasks();
    assert.equal(tasks.length, 2);
    assert.equal(tasks[1].title, 'B editada');
    await store.deleteTask(t2.id);
    assert.equal((await store.getTasks()).length, 1);

    await store.saveCourseProgress(profile.id, 'java-basico', ['1-1', '1-2'], 39);
    await store.saveCourseProgress(profile.id, 'java-basico', ['1-1'], 39);
    const progress = await store.getAllProgressForAdmin();
    assert.equal(progress.length, 1);
    assert.deepEqual(progress[0].watched_videos, ['1-1']);
    assert.equal(progress[0].profiles.email, 'admin@example.test');
    assert.equal(await store.deleteObsoleteCourseProgress(), false);

    await store.saveTeamMember({ id: profile.id, name: 'Admin Renombrado', systemRole: 'admin' });
    assert.equal((await store.getTeamMembers())[0].name, 'Admin Renombrado');
    await store.deleteProject('p1');
    assert.deepEqual((await store.getProjects()).map(p => p.id), ['p2']);
    assert.equal(await store.getTeamSize(), 1);
});

test('Un almacén dañado no rompe el portal', async () => {
    const store = await load();
    localStorage.setItem('academy_store_v1', '{no es json');
    assert.deepEqual(await store.getProjects(), []);
    assert.equal(store.isFirstRun(), true);
});

test('La foto de perfil valida tipo y tamaño', async () => {
    const store = await load();
    await assert.rejects(store.uploadAvatar({ type: 'application/pdf', size: 10 }), /Formato/);
    await assert.rejects(store.uploadAvatar({ type: 'image/png', size: 2 * 1024 * 1024 }), /1 MB/);
    assert.equal(await store.uploadAvatar(null), null);
});
