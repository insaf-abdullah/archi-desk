/* Archi Desk — domain logic shared by every screen. */
import * as store from './store.js';
import { today, ymd, daysBetween, parseYmd, pct, addDays } from './ui.js';

export const TASK_CATS = [
  { v: 'design', l: 'Design work' }, { v: 'drawing', l: 'Drawing' }, { v: 'research', l: 'Research' },
  { v: 'model', l: 'Model making' }, { v: 'software', l: 'Software' }, { v: 'theory', l: 'Theory' },
  { v: 'reading', l: 'Reading' }, { v: 'presentation', l: 'Presentation' }, { v: 'admin', l: 'Admin' },
  { v: 'language', l: 'Language' }, { v: 'personal', l: 'Personal' }
];
export const PRIORITIES = [{ v: 'high', l: 'High' }, { v: 'medium', l: 'Medium' }, { v: 'low', l: 'Low' }];
export const EVENT_TYPES = [
  { v: 'submission', l: 'Submission' }, { v: 'critique', l: 'Critique' }, { v: 'exam', l: 'Examination' },
  { v: 'lecture', l: 'Lecture' }, { v: 'workshop', l: 'Workshop' }, { v: 'milestone', l: 'Project milestone' },
  { v: 'personal', l: 'Personal task' }, { v: 'practice', l: 'Skill practice' }, { v: 'meeting', l: 'Academic meeting' }
];
export const DEFAULT_PHASES = ['Brief analysis', 'Research', 'Site analysis', 'Precedent studies', 'Concept development',
  'Programming', 'Zoning', 'Schematic design', 'Design development', 'Technical drawings', 'Modeling', 'Visualization',
  'Presentation', 'Final submission'];

export const PROJECT_TYPES = [
  { v: 'residential', l: 'Residential design' }, { v: 'commercial', l: 'Commercial building' },
  { v: 'cultural', l: 'Cultural centre' }, { v: 'educational', l: 'Educational building' },
  { v: 'urban', l: 'Urban design' }, { v: 'landscape', l: 'Landscape design' },
  { v: 'interior', l: 'Interior architecture' }, { v: 'research', l: 'Research project' },
  { v: 'competition', l: 'Architectural competition' }, { v: 'other', l: 'Other' }
];

export function catLabel(v) { const f = TASK_CATS.find((c) => c.v === v); return f ? f.l : (v || 'General'); }
export function prioLabel(v) { const f = PRIORITIES.find((c) => c.v === v); return f ? f.l : 'Medium'; }
export function typeLabel(v) {
  if (v === 'task') return 'Task';
  if (v === 'project') return 'Project deadline';
  const f = EVENT_TYPES.find((c) => c.v === v);
  return f ? f.l : 'Event';
}
export function projectTitle(id) { const p = id ? store.byId('projects', id) : null; return p ? p.title : ''; }

export function projectTasks(id) { return store.list('tasks').filter((t) => t.projectId === id); }
export function projectPhases(id) { return store.list('phases').filter((p) => p.projectId === id).sort((a, b) => (a.order || 0) - (b.order || 0)); }

export function projectProgress(p) {
  const tasks = projectTasks(p.id);
  const done = tasks.filter((t) => t.status === 'done').length;
  const phases = projectPhases(p.id);
  const phasesDone = phases.filter((x) => x.status === 'done').length;
  if (!tasks.length && !phases.length) return { pct: p.manualProgress || 0, basis: 'manual', tasks: 0, done: 0 };
  const taskPart = tasks.length ? done / tasks.length : 0;
  const phasePart = phases.length ? phasesDone / phases.length : 0;
  const weightTask = tasks.length ? 0.7 : 0;
  const weightPhase = phases.length ? 0.3 : 0;
  const total = weightTask + weightPhase || 1;
  const value = Math.round(((taskPart * weightTask) + (phasePart * weightPhase)) / total * 100);
  const mp = Number.isFinite(p.manualProgress) ? p.manualProgress : null;
  return { pct: mp != null && !tasks.length ? mp : value, basis: 'calculated', tasks: tasks.length, done, phases: phases.length, phasesDone };
}

export function openTasks() { return store.list('tasks').filter((t) => t.status !== 'done'); }

export function tasksForDate(date) {
  return store.list('tasks').filter((t) => t.due === date);
}
export function overdueTasks() {
  const t0 = today();
  return openTasks().filter((t) => t.due && t.due < t0);
}

/* nearest upcoming deadline from submissions, events and project dues */
export function deadlines() {
  const out = [];
  store.list('submissions').forEach((s) => {
    if (s.status === 'submitted' || !s.due) return;
    out.push({ kind: 'submission', id: s.id, title: s.title, due: s.due, projectId: s.projectId, course: s.course, route: 'submissions', pct: submissionProgress(s) });
  });
  store.list('events').forEach((e) => {
    if (!['submission', 'exam', 'critique', 'milestone'].includes(e.type) || !e.date) return;
    out.push({ kind: e.type, id: e.id, title: e.title, due: e.date, projectId: e.projectId, time: e.time, route: 'calendar', pct: null });
  });
  store.list('tasks').forEach((t) => {
    if (!t.due || t.status === 'done') return;
    out.push({ kind: 'task', id: t.id, title: t.title, due: t.due, projectId: t.projectId, route: 'tasks', pct: null });
  });
  store.list('projects').forEach((p) => {
    if (!p.due || p.status === 'archived' || p.status === 'complete') return;
    const pr = projectProgress(p);
    out.push({ kind: 'project', id: p.id, title: p.title + ' — final submission', due: p.due, projectId: p.id, course: p.course, route: 'projects', param: p.id, pct: pr.pct });
  });
  return out.filter((d) => d.due).sort((a, b) => a.due.localeCompare(b.due));
}

/* The project the student is actually working on: the active project that owns
   the nearest upcoming deadline. Home's studio line and the Projects list both
   read this, so they can never disagree. */
export function focusProject() {
  const t0 = today();
  const active = store.list('projects').filter((p) => p.status === 'active');
  if (!active.length) return null;
  const up = deadlines().filter((d) => d.due >= t0 && d.projectId);
  for (const d of up) {
    const p = active.find((x) => x.id === d.projectId);
    if (p) return p;
  }
  const dated = active.filter((p) => p.due).sort((a, b) => a.due.localeCompare(b.due));
  return dated[0] || active[0];
}

export function nextDeadline() {
  const t0 = today();
  const up = deadlines().filter((d) => d.due >= t0);
  return up.length ? up[0] : null;
}

export function submissionProgress(s) {
  const list = s.checklist || [];
  if (!list.length) return s.status === 'submitted' ? 100 : 0;
  return pct(list.filter((c) => c.done).length, list.length);
}

export function urgencyOf(dueDate) {
  const n = daysBetween(today(), dueDate);
  if (n < 0) return { level: 'hot', label: 'Overdue', days: n };
  if (n <= 3) return { level: 'hot', label: 'Critical', days: n };
  if (n <= 10) return { level: 'mid', label: 'Close', days: n };
  return { level: 'calm', label: 'Calm', days: n };
}

/* workload: honest, explainable, not a prediction */
export function workload() {
  const open = openTasks();
  const estMin = open.reduce((n, t) => n + (Number(t.estMin) || 0), 0);
  const t0 = today();
  const soon = deadlines().filter((d) => d.due >= t0 && daysBetween(t0, d.due) <= 14);
  const availableDays = Math.max(1, Math.min(14, ...(soon.length ? soon.map((d) => Math.max(1, daysBetween(t0, d.due))) : [7])));
  const hoursLeft = estMin / 60;
  const perDay = hoursLeft / availableDays;
  const s = store.state.settings;
  const workDaysPerWeek = (s.workDays || [1, 2, 3, 4, 5]).length || 5;
  const dailyCapacity = Math.max(1, workDaysPerWeek * 3);
  let level = 'Manageable', tone = 'calm', why = '';
  if (perDay > dailyCapacity * 1.4 || (open.length > 40 && soon.length > 3)) { level = 'Critical'; tone = 'hot'; }
  else if (perDay > dailyCapacity || soon.length >= 3) { level = 'Heavy'; tone = 'hot'; }
  else if (perDay > dailyCapacity * 0.55 || soon.length === 2) { level = 'Moderate'; tone = 'mid'; }
  why = hoursLeft > 0
    ? Math.round(hoursLeft * 10) / 10 + 'h of estimated work left across ' + open.length + ' open tasks, with ' +
      soon.length + ' deadline' + (soon.length === 1 ? '' : 's') + ' in the next 14 days. That is about ' +
      (Math.round(perDay * 10) / 10) + 'h a day if you work every day until the nearest one.'
    : 'No estimated hours on open tasks yet. Add time estimates and this becomes useful.';
  return { level, tone, why, hoursLeft, open: open.length, soon: soon.length, perDay };
}

/* streaks: a day counts when the habit was logged; today does not break a streak */
export function habitStreak(habitId) {
  const logs = new Set(store.list('habitLogs').filter((l) => l.habitId === habitId).map((l) => l.date));
  let d = today();
  if (!logs.has(d)) d = addDays(d, -1);
  let n = 0;
  while (logs.has(d) && n < 3650) { n++; d = addDays(d, -1); }
  return n;
}
export function habitWeek(habitId, days = 7) {
  const logs = new Set(store.list('habitLogs').filter((l) => l.habitId === habitId).map((l) => l.date));
  const out = [];
  for (let i = days - 1; i >= 0; i--) { const d = addDays(today(), -i); out.push({ date: d, on: logs.has(d) }); }
  return out;
}
export function habitDoneToday(habitId) {
  const t0 = today();
  return store.list('habitLogs').some((l) => l.habitId === habitId && l.date === t0);
}

export function focusMinutes(fromMs, toMs) {
  return store.list('sessions')
    .filter((s) => (s.start || 0) >= fromMs && (s.start || 0) < toMs)
    .reduce((n, s) => n + (s.minutes || 0), 0);
}
export function startOfTodayMs() { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); }

export function weekStats() {
  const t0 = startOfTodayMs();
  const weekStart = t0 - 6 * 86400000;
  const tasks = store.list('tasks');
  const doneThisWeek = tasks.filter((t) => t.status === 'done' && (t.doneAt || 0) >= weekStart).length;
  const doneToday = tasks.filter((t) => t.status === 'done' && t.due === today()).length;
  const open = openTasks();
  const todays = tasksForDate(today());
  return {
    doneToday,
    todayTotal: todays.length,
    open: open.length,
    overdue: overdueTasks().length,
    focusToday: focusMinutes(t0, t0 + 86400000),
    focusWeek: focusMinutes(weekStart, t0 + 86400000),
    doneThisWeek,
    createdWeek: tasks.filter((t) => (t.createdAt || 0) >= weekStart).length
  };
}

export function streakAll() {
  const habits = store.list('habits');
  if (!habits.length) return 0;
  return Math.max(...habits.map((h) => habitStreak(h.id)));
}

export function termLabel() {
  const s = store.state.settings;
  if (!s.termStart || !s.termEnd) return s.term || 'Semester';
  return (s.term || 'Semester') + ' · ' + s.termStart + ' → ' + s.termEnd;
}

export function inTermToday() {
  const s = store.state.settings;
  const t = today();
  if (!s.termStart || !s.termEnd) return true;
  return t >= s.termStart && t <= s.termEnd;
}

export function nextExamOrCrit() {
  const t = today();
  return store.list('events').filter((e) => (e.type === 'critique' || e.type === 'exam') && e.date >= t).sort((a, b) => a.date.localeCompare(b.date))[0] || null;
}
