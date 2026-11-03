/* Solo se usa cuando servidor_demo_admin.py sustituye el cliente real. Estado en memoria. */
const profile = { id: 'demo-admin', name: 'Administrador Demo', email: 'admin@example.test', role: 'Administrador', system_role: 'admin', avatar: null, skills: ['Java', 'Gestión'] };
const user = { id: profile.id, email: profile.email, user_metadata: {} };
let loggedIn = true;
let people = [profile, { id: 'demo-member', name: 'Ana Demo', email: 'ana@example.test', role: 'Desarrolladora', system_role: 'dev', avatar: null, skills: ['Java'] }];
let projects = [{ id: 'demo-project', name: 'Portal de capacitación', client: 'Empresa de ejemplo', status: 'active', progress: 50, manager: profile.name, teamMembers: [profile.name, 'Ana Demo'], description: 'Proyecto ficticio para pruebas locales.', startDate: '2026-10-01', endDate: '2026-11-30', priority: 'medium' }];
let tasks = [{ id: 'demo-task-1', title: 'Revisar materiales de Java', project: 'demo-project', assignedTo: 'Ana Demo', priority: 'high', status: 'pending', completed: false, due: '2026-11-10' }, { id: 'demo-task-2', title: 'Preparar informe de avance', project: 'demo-project', assignedTo: profile.name, priority: 'medium', status: 'completed', completed: true, due: '2026-10-28' }];
let progress = [];
const copy = value => structuredClone(value);
const upsert = (list, item) => { const index = list.findIndex(row => String(row.id) === String(item.id)); if (index === -1) list.push(copy(item)); else list[index] = copy(item); return copy(item); };
export async function getCurrentSession() { return loggedIn ? copy({ user, profile, session: { user } }) : null; }
export async function loginWithSupabase() { loggedIn = true; return copy({ user, profile }); }
export async function logoutFromSupabase() { loggedIn = false; }
export async function getProjects() { return copy(projects); }
export async function saveProject(item) { return upsert(projects, item); }
export async function deleteProject(id) { projects = projects.filter(row => String(row.id) !== String(id)); return true; }
export async function getTasks() { return copy(tasks); }
export async function saveTask(item) { return upsert(tasks, item); }
export async function updateTask(id, item) { const task = tasks.find(row => String(row.id) === String(id)); if (!task) throw new Error('La tarea no existe'); Object.assign(task, copy(item), { id: task.id }); return copy(task); }
export async function updateTaskStatus(id, status, completed) { const task = tasks.find(row => String(row.id) === String(id)); if (task) Object.assign(task, { status, completed }); return true; }
export async function deleteTask(id) { tasks = tasks.filter(row => String(row.id) !== String(id)); return true; }
export async function getTeamMembers() { return copy(people); }
export async function getTeamSize() { return people.length; }
export async function saveTeamMember(item) { const row = { ...item, system_role: item.systemRole || item.system_role }; if (item.id === profile.id) Object.assign(profile, row); return upsert(people, row); }
export async function createTeamMember(item) { return saveTeamMember(item); }
export async function deleteTeamMember(id) { people = people.filter(row => String(row.id) !== String(id)); return true; }
export async function updateProfileAndAuth(updates) { Object.assign(profile, updates); upsert(people, profile); return copy(profile); }
export async function uploadAvatar(file) { return new Promise((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.onerror = reject; reader.readAsDataURL(file); }); }
export async function getAllProgressForAdmin() { return copy(progress); }
export async function getCourseProgress(userId, courseId) { return copy(progress.find(row => row.user_id === userId && row.course_id === courseId) || null); }
export async function saveCourseProgress(userId, courseId, watched, total) { const row = { user_id: userId, course_id: courseId, watched_videos: copy(watched), total_videos: total }; progress = progress.filter(item => item.user_id !== userId || item.course_id !== courseId); progress.push(row); return copy(row); }
export async function deleteObsoleteCourseProgress() { return true; }
