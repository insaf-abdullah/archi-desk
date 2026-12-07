/* Archi Desk — Critiques: feedback that survives the review. */
import * as store from '../store.js';
import * as model from '../model.js';
import { esc, icon, today, fmtDate, toast, openSheet, closeSheet, sheetHead, confirmSheet, uid } from '../ui.js';
import { openForm, projectOptions } from '../forms.js';
import { emptyBox } from '../parts.js';
import { refresh } from '../app.js';

const TYPES = [{ v: 'desk crit', l: 'Desk crit' }, { v: 'jury', l: 'Jury / review' }, { v: 'pin-up', l: 'Pin-up' },
  { v: 'tutorial', l: 'Tutorial' }, { v: 'peer', l: 'Peer review' }, { v: 'self', l: 'Self review' }];

function openCritiqueForm(existing, defaults = {}, onDone) {
  const c = existing || {};
  openForm({
    title: existing ? 'Edit critique' : 'New critique',
    sub: 'Record what was said, then the changes it asks for as separate items.',
    values: {
      projectId: c.projectId || defaults.projectId || '', date: c.date || today(), type: c.type || 'desk crit',
      reviewer: c.reviewer || '', general: c.general || '', strengths: c.strengths || '',
      weaknesses: c.weaknesses || '', reflection: c.reflection || ''
    },
    fields: [
      { k: 'projectId', label: 'Project', type: 'select', options: projectOptions('No project') },
      { k: 'date', label: 'Review date', type: 'date', required: true },
      { k: 'type', label: 'Review type', type: 'select', options: TYPES },
      { k: 'reviewer', label: 'Reviewer', type: 'text', placeholder: 'Optional' },
      { k: 'general', label: 'General feedback', type: 'textarea', rows: 3 },
      { k: 'strengths', label: 'What worked', type: 'textarea', rows: 2 },
      { k: 'weaknesses', label: 'What did not', type: 'textarea', rows: 2 },
      { k: 'reflection', label: 'Your reflection', type: 'textarea', rows: 2 }
    ],
    onSubmit: async (v) => {
      const rec = Object.assign({}, c, v, { actions: c.actions || [] });
      if (!rec.id) { rec.id = uid('crt'); rec.createdAt = Date.now(); }
      await store.save('critiques', rec);
      toast(existing ? 'Critique updated' : 'Critique recorded');
      if (onDone) onDone(rec);
    }
  });
}

function actionRow(crit, a) {
  const done = a.status === 'done';
  return '<div class="li"><label class="row" style="align-items:flex-start;gap:9px;flex:1;min-width:0;cursor:pointer">' +
    '<input type="checkbox" data-crit-action="' + crit.id + '|' + a.id + '"' + (done ? ' checked' : '') + ' style="width:18px;height:18px;margin-top:3px;accent-color:var(--ink)">' +
    '<span class="body"><span class="ttl" style="font-size:13.5px;' + (done ? 'text-decoration:line-through;color:var(--ink3)' : '') + '">' + esc(a.text) + '</span>' +
    '<span class="meta">' + (a.priority ? '<span class="chip ' + (a.priority === 'high' ? 'terra' : 'sand') + '">' + esc(a.priority) + '</span>' : '') +
    (a.due ? '<span>' + esc(fmtDate(a.due)) + '</span>' : '') + '</span></span></label></div>';
}

export function render() {
  const all = store.list('critiques').sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  const pending = all.reduce((n, c) => n + (c.actions || []).filter((a) => a.status !== 'done').length, 0);
  const lessons = store.list('lessons').sort((a, b) => (b.date || '').localeCompare(a.date || ''));

  return '<div class="page-head"><p class="eyebrow">Critiques</p>' +
    '<h1 class="page-title">What they told you, <em>kept</em></h1>' +
    '<p class="page-sub">' + all.length + ' reviews · ' + pending + ' corrections still open. Feedback gets lost in notebooks; this keeps the actions.</p></div>' +
    '<div class="row" style="margin-bottom:12px"><button class="btn primary" type="button" data-add-crit="1">' + icon('plus') + ' Record a critique</button></div>' +
    (all.length ? all.map((c) => {
      const acts = c.actions || [];
      const open = acts.filter((a) => a.status !== 'done').length;
      return '<section class="card" style="margin-bottom:12px">' +
        '<div class="spread"><div><span class="tag">' + esc(c.type || 'Review') + '</span> ' +
        '<span class="tiny dim">' + esc(fmtDate(c.date, { long: true })) + (c.reviewer ? ' · ' + esc(c.reviewer) : '') + '</span></div>' +
        '<span class="chip ' + (open ? 'terra' : 'olive') + '">' + (open ? open + ' open' : 'clear') + '</span></div>' +
        (c.projectId ? '<div class="tiny dim" style="margin-top:4px">' + esc(model.projectTitle(c.projectId)) + '</div>' : '') +
        (c.general ? '<p class="muted" style="margin:8px 0 0;font-size:14px">' + esc(c.general) + '</p>' : '') +
        ((c.strengths || c.weaknesses) ? '<div class="grid g2" style="margin-top:10px">' +
          (c.strengths ? '<div><div class="tiny" style="font-weight:700;color:var(--olive)">Worked</div><div class="tiny muted">' + esc(c.strengths) + '</div></div>' : '') +
          (c.weaknesses ? '<div><div class="tiny" style="font-weight:700;color:var(--terra)">Did not</div><div class="tiny muted">' + esc(c.weaknesses) + '</div></div>' : '') + '</div>' : '') +
        (acts.length ? '<div class="divider"></div><div class="sec-title" style="margin:0 0 4px">Corrections</div>' + acts.map((a) => actionRow(c, a)).join('') : '') +
        '<div class="row" style="margin-top:10px;gap:6px;flex-wrap:wrap">' +
          '<button class="btn sm" type="button" data-add-action="' + c.id + '">' + icon('plus') + ' Correction</button>' +
          '<button class="btn sm ghost" type="button" data-edit-crit="' + c.id + '">Edit</button>' +
          '<button class="btn sm ghost danger" type="button" data-del-crit="' + c.id + '">Delete</button>' +
        '</div></section>';
    }).join('') : emptyBox('No critiques recorded. Add the last one you remember — the corrections are the useful part.', 'Record a critique', 'data-add-crit="1"')) +
    '<section class="card" style="margin-top:12px"><div class="spread"><h3>Lessons learned</h3>' +
      '<button class="btn sm ghost" type="button" data-add-lesson="1">' + icon('plus') + ' Lesson</button></div>' +
      '<p class="tiny dim" style="margin:4px 0 8px">Mistakes you keep repeating, written once so they stop repeating.</p>' +
      (lessons.length ? '<div class="list">' + lessons.map((l) => '<div class="li"><span class="body"><span class="ttl" style="font-size:14px">' + esc(l.text) + '</span>' +
        '<span class="meta"><span>' + esc(fmtDate(l.date)) + '</span>' + (l.projectId ? '<span>· ' + esc(model.projectTitle(l.projectId)) + '</span>' : '') + '</span></span>' +
        '<span class="act"><button class="mini-btn" type="button" data-del-lesson="' + l.id + '">' + icon('trash') + '</button></span></div>').join('') + '</div>'
        : '<p class="tiny dim">Nothing recorded yet.</p>') +
    '</section>';
}

export function mount() {
  const view = document.getElementById('view');
  view.addEventListener('click', (ev) => {
    if (ev.target.closest('[data-add-crit]')) { openCritiqueForm(null, {}, refresh); return; }
    const ea = ev.target.closest('[data-edit-crit]');
    if (ea) { const c = store.byId('critiques', ea.getAttribute('data-edit-crit')); if (c) openCritiqueForm(c, {}, refresh); return; }
    const da = ev.target.closest('[data-del-crit]');
    if (da) {
      const id = da.getAttribute('data-del-crit');
      confirmSheet('Delete this critique?', 'The record and its corrections go. This cannot be undone.', 'Delete', async () => { await store.remove('critiques', id, false); toast('Deleted'); refresh(); }, true);
      return;
    }
    const aa = ev.target.closest('[data-add-action]');
    if (aa) {
      const id = aa.getAttribute('data-add-action');
      openForm({
        title: 'New correction', sub: 'One change the reviewer asked for.',
        values: { text: '', priority: 'medium', due: '' },
        fields: [
          { k: 'text', label: 'What must change', type: 'textarea', rows: 2, required: true },
          { k: 'priority', label: 'Priority', type: 'select', options: model.PRIORITIES },
          { k: 'due', label: 'Follow-up date', type: 'date' }
        ],
        onSubmit: async (v) => {
          const c = store.byId('critiques', id);
          if (!c) return;
          c.actions = (c.actions || []).concat([{ id: uid('act'), text: v.text, priority: v.priority, due: v.due, status: 'open' }]);
          await store.save('critiques', c);
          toast('Correction added'); refresh();
        }
      });
      return;
    }
    if (ev.target.closest('[data-add-lesson]')) {
      openForm({
        title: 'Lesson learned', values: { text: '', date: today(), projectId: '' },
        fields: [{ k: 'text', label: 'The lesson', type: 'textarea', rows: 2, required: true },
          { k: 'date', label: 'Date', type: 'date' }, { k: 'projectId', label: 'Project', type: 'select', options: projectOptions('No project') }],
        onSubmit: async (v) => { await store.save('lessons', { id: uid('lsn'), ...v }); toast('Lesson saved'); refresh(); }
      });
      return;
    }
    const dl = ev.target.closest('[data-del-lesson]');
    if (dl) { store.remove('lessons', dl.getAttribute('data-del-lesson'), false).then(() => refresh()); }
  });
  view.addEventListener('change', (ev) => {
    const cb = ev.target.closest('[data-crit-action]');
    if (!cb) return;
    const [cid, aid] = cb.getAttribute('data-crit-action').split('|');
    const c = store.byId('critiques', cid);
    if (!c) return;
    c.actions = (c.actions || []).map((a) => (a.id === aid ? Object.assign({}, a, { status: cb.checked ? 'done' : 'open' }) : a));
    store.save('critiques', c).then(() => { toast(cb.checked ? 'Correction closed' : 'Reopened'); refresh(); });
  });
}
