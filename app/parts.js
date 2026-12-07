/* Archi Desk — reusable pieces: task rows, task and event forms. */
import * as store from './store.js';
import * as model from './model.js';
import { esc, icon, openSheet, closeSheet, toast, confirmSheet, sheetHead, relativeDay, fmtDate, today, uid, hours } from './ui.js';
import { openForm, projectOptions } from './forms.js';

export function taskRow(t, opts = {}) {
  const done = t.status === 'done';
  const proj = model.projectTitle(t.projectId);
  const meta = [];
  if (proj) meta.push(esc(proj));
  meta.push(esc(model.catLabel(t.category)));
  if (t.estMin) meta.push(hours(t.estMin));
  if (t.due && opts.showDue) meta.push(relativeDay(t.due));
  const prio = t.priority === 'high' ? '<span class="chip terra">High</span>' : '';
  return '<div class="li' + (done ? ' done' : '') + '" data-task="' + t.id + '">' +
    '<label class="row" style="align-items:flex-start;gap:10px;flex:1;min-width:0;cursor:pointer">' +
    '<input type="checkbox" data-toggle-task="' + t.id + '"' + (done ? ' checked' : '') + ' aria-label="Mark done" style="width:20px;height:20px;margin-top:2px;accent-color:var(--ink)">' +
    '<span class="body"><span class="ttl">' + esc(t.title) + '</span>' +
    '<span class="meta">' + meta.join('<span>·</span>') + prio + '</span></span></label>' +
    '<span class="act">' +
    (!done ? '<button class="mini-btn" type="button" data-start-task="' + t.id + '" aria-label="Start focus on this task" title="Start focus">' + icon('play') + '</button>' : '') +
    '<button class="mini-btn" type="button" data-edit-task="' + t.id + '" aria-label="Edit task">' + icon('edit') + '</button>' +
    '</span></div>';
}

export function openTaskForm(existing, defaults = {}, onDone) {
  const t = existing || {};
  openForm({
    title: existing ? 'Edit task' : 'New task',
    values: {
      title: t.title || '', projectId: t.projectId || defaults.projectId || '', category: t.category || defaults.category || 'design',
      due: t.due || defaults.due || today(), estMin: t.estMin || '', priority: t.priority || 'medium', notes: t.notes || ''
    },
    fields: [
      { k: 'title', label: 'Task', type: 'text', required: true, placeholder: 'e.g. Draw section B–B at 1:50' },
      { k: 'projectId', label: 'Project', type: 'select', options: projectOptions('No project') },
      { k: 'category', label: 'Category', type: 'select', options: model.TASK_CATS },
      { k: 'due', label: 'Due', type: 'date' },
      { k: 'estMin', label: 'Estimate (minutes)', type: 'number', min: 0, step: 5, placeholder: '45' },
      { k: 'priority', label: 'Priority', type: 'select', options: model.PRIORITIES },
      { k: 'notes', label: 'Notes', type: 'textarea', rows: 2 }
    ],
    onSubmit: async (v) => {
      const rec = Object.assign({}, t, {
        title: v.title, projectId: v.projectId, category: v.category, due: v.due || '',
        estMin: v.estMin === '' ? 0 : Number(v.estMin), priority: v.priority, notes: v.notes,
        status: t.status || 'open', phaseId: t.phaseId || ''
      });
      if (!rec.id) rec.id = uid('tsk');
      if (!rec.createdAt) rec.createdAt = Date.now();
      await store.save('tasks', rec);
      toast(existing ? 'Task updated' : 'Task added');
      if (onDone) onDone(rec);
    }
  });
}

export function toggleTask(id) {
  const t = store.byId('tasks', id);
  if (!t) return;
  const next = Object.assign({}, t, { status: t.status === 'done' ? 'open' : 'done', doneAt: t.status === 'done' ? null : Date.now() });
  store.save('tasks', next).then(() => {
    const p = next.projectId ? store.byId('projects', next.projectId) : null;
    if (p && next.status === 'done') toast('Task done · project ' + model.projectProgress(p).pct + '%');
    else if (next.status === 'done') toast('Task done');
  });
}

export function openEventForm(existing, defaults = {}, onDone) {
  const e = existing || {};
  openForm({
    title: existing ? 'Edit event' : 'New event',
    values: {
      title: e.title || '', type: e.type || defaults.type || 'submission', date: e.date || defaults.date || today(),
      time: e.time || '', projectId: e.projectId || '', repeat: e.repeat || 'none', notes: e.notes || ''
    },
    fields: [
      { k: 'title', label: 'Title', type: 'text', required: true, placeholder: 'e.g. Studio review, week 9' },
      { k: 'type', label: 'Type', type: 'select', options: model.EVENT_TYPES },
      { k: 'date', label: 'Date', type: 'date', required: true },
      { k: 'time', label: 'Time', type: 'time' },
      { k: 'projectId', label: 'Project', type: 'select', options: projectOptions('No project') },
      { k: 'repeat', label: 'Repeats', type: 'select', options: [{ v: 'none', l: 'Does not repeat' }, { v: 'weekly', l: 'Every week' }, { v: 'biweekly', l: 'Every two weeks' }, { v: 'monthly', l: 'Every month' }] },
      { k: 'notes', label: 'Notes', type: 'textarea', rows: 2 }
    ],
    onSubmit: async (v) => {
      const rec = Object.assign({}, e, v);
      if (!rec.id) rec.id = uid('evt');
      if (!rec.createdAt) rec.createdAt = Date.now();
      await store.save('events', rec);
      toast(existing ? 'Event updated' : 'Event added');
      if (onDone) onDone(rec);
    }
  });
}

export function deleteTaskSheet(id, after) {
  const t = store.byId('tasks', id);
  if (!t) return;
  openSheet(sheetHead('Task') +
    '<p class="muted" style="margin:0 0 8px">' + esc(t.title) + '</p>' +
    '<div class="stack">' +
    '<button class="btn block" type="button" id="edTask">Edit task</button>' +
    '<button class="btn block danger" type="button" id="delTask">Delete task</button>' +
    '</div>');
  document.getElementById('edTask').addEventListener('click', () => { closeSheet(); openTaskForm(t, {}, after); });
  document.getElementById('delTask').addEventListener('click', () => {
    closeSheet();
    confirmSheet('Delete this task?', 'It is removed from the project and the calendar. This cannot be undone.', 'Delete', async () => {
      await store.remove('tasks', id, false);
      toast('Task deleted');
      if (after) after();
    }, true);
  });
}

export function deadlineRow(d, opts = {}) {
  const u = model.urgencyOf(d.due);
  const tone = u.level === 'hot' ? 'terra' : u.level === 'mid' ? 'sand' : 'olive';
  return '<div class="li" data-dl="' + d.id + '">' +
    '<span class="body"><span class="ttl">' + esc(d.title) + '</span>' +
    '<span class="meta"><span>' + esc(fmtDate(d.due, { long: true })) + '</span>' +
    (d.course ? '<span>· ' + esc(d.course) + '</span>' : '') +
    '<span class="chip ' + tone + '">' + esc(u.days < 0 ? 'Overdue' : (u.days === 0 ? 'Today' : u.days + ' days')) + '</span>' +
    (d.pct != null ? '<span class="dim">' + d.pct + '% ready</span>' : '') +
    '</span></span></div>';
}

export function emptyBox(text, actionLabel, actionAttr) {
  return '<div class="empty">' + esc(text) + (actionLabel ? '<div style="margin-top:10px"><button class="btn sm" type="button" ' + actionAttr + '>' + esc(actionLabel) + '</button></div>' : '') + '</div>';
}
