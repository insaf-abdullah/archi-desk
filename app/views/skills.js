/* Archi Desk — Skills: practice hours, levels, streaks, evidence. */
import * as store from '../store.js';
import * as model from '../model.js';
import { esc, icon, today, fmtDate, toast, openSheet, closeSheet, sheetHead, confirmSheet, uid, hours } from '../ui.js';
import { openForm } from '../forms.js';
import { emptyBox } from '../parts.js';
import { refresh } from '../app.js';
import * as timer from '../timer.js';

const LEVELS = [{ v: 1, l: '1 · Beginner' }, { v: 2, l: '2 · Basic' }, { v: 3, l: '3 · Intermediate' }, { v: 4, l: '4 · Advanced' }, { v: 5, l: '5 · Professional' }];
const CATS = ['Drawing', 'Technical drawing', 'Modeling', 'Digital tools', 'Design skills', 'Research', 'Presentation'];

const SEED = [
  { title: 'Freehand sketching', category: 'Drawing' }, { title: 'Perspective', category: 'Drawing' },
  { title: 'Architectural composition', category: 'Drawing' }, { title: 'Floor plans', category: 'Technical drawing' },
  { title: 'Sections', category: 'Technical drawing' }, { title: 'Elevations', category: 'Technical drawing' },
  { title: 'Physical model making', category: 'Modeling' }, { title: 'Massing', category: 'Modeling' },
  { title: 'AutoCAD', category: 'Digital tools' }, { title: 'SketchUp', category: 'Digital tools' },
  { title: 'Rhino', category: 'Digital tools' }, { title: 'Photoshop', category: 'Digital tools' },
  { title: 'Concept development', category: 'Design skills' }, { title: 'Spatial organization', category: 'Design skills' },
  { title: 'Case study analysis', category: 'Research' }, { title: 'Site analysis', category: 'Research' },
  { title: 'Diagrams', category: 'Presentation' }, { title: 'Oral presentation', category: 'Presentation' }
];

function skillHours(id) {
  return store.list('practice').filter((p) => p.skillId === id).reduce((n, p) => n + (p.minutes || 0), 0);
}
function skillStreak(id) {
  const dates = new Set(store.list('practice').filter((p) => p.skillId === id).map((p) => p.date));
  let d = today(); if (!dates.has(d)) d = fmtDate(new Date(Date.now() - 86400000), {});
  let n = 0;
  while (dates.has(d) && n < 3650) { n++; const x = new Date(d + 'T12:00:00'); x.setDate(x.getDate() - 1); d = x.toISOString().slice(0, 10); }
  return n;
}

export function render() {
  const skills = store.list('skills');
  const cat = store.state.filters.skillCat || 'all';
  const rows = skills.filter((s) => cat === 'all' || s.category === cat).sort((a, b) => (b.priority === 'high') - (a.priority === 'high') || (b.level || 0) - (a.level || 0));
  const totalHours = store.list('practice').reduce((n, p) => n + (p.minutes || 0), 0);

  return '<div class="page-head"><p class="eyebrow">Skills</p>' +
    '<h1 class="page-title">Practice, <em>recorded</em></h1>' +
    '<p class="page-sub">' + skills.length + ' skills tracked · ' + hours(totalHours) + ' of logged practice. Hours show effort; the level is your own judgement.</p></div>' +
    '<div class="spread" style="margin-bottom:12px"><div class="pill-row">' +
      '<button class="chip' + (cat === 'all' ? ' on' : '') + '" type="button" data-scat="all">All</button>' +
      CATS.map((c) => '<button class="chip' + (cat === c ? ' on' : '') + '" type="button" data-scat="' + esc(c) + '">' + esc(c) + '</button>').join('') +
    '</div></div>' +
    '<div class="row" style="margin-bottom:12px;gap:8px;flex-wrap:wrap">' +
      '<button class="btn primary sm" type="button" data-add-skill="1">' + icon('plus') + ' Skill</button>' +
      (skills.length ? '' : '<button class="btn sm" type="button" data-seed-skills="1">Add the starter set</button>') +
    '</div>' +
    (rows.length ? '<div class="grid g2">' + rows.map((s) => {
      const h = skillHours(s.id);
      const st = skillStreak(s.id);
      return '<section class="card"><div class="spread"><span class="tag">' + esc(s.category) + '</span>' +
        (s.priority === 'high' ? '<span class="chip terra">Focus</span>' : '') + '</div>' +
        '<h3 style="margin:7px 0 4px">' + esc(s.title) + '</h3>' +
        '<div class="kv tiny dim"><span>' + (LEVELS[(s.level || 1) - 1] || LEVELS[0]).l + '</span><span>target ' + (LEVELS[(s.target || 3) - 1] || LEVELS[2]).l.split('·')[0] + '</span></div>' +
        '<div class="bar" style="margin-top:7px"><i style="width:' + Math.round(((s.level || 1) / 5) * 100) + '%"></i></div>' +
        '<div class="kv tiny dim" style="margin-top:6px"><span>' + hours(h) + ' practised</span><span>' + (st ? st + 'd streak' : 'no streak') + '</span></div>' +
        '<div class="row" style="margin-top:10px;gap:6px;flex-wrap:wrap">' +
          '<button class="btn sm" type="button" data-log-skill="' + s.id + '">Log practice</button>' +
          '<button class="btn sm ghost" type="button" data-edit-skill="' + s.id + '">Edit</button>' +
        '</div></section>';
    }).join('') + '</div>' : emptyBox('No skills yet. Add the ones your studio actually asks for.', 'Add a skill', 'data-add-skill="1"')) +
    practiceLog();
}

function practiceLog() {
  const recent = store.list('practice').sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 8);
  if (!recent.length) return '';
  return '<section class="card" style="margin-top:12px"><h3>Recent practice</h3><div class="list" style="margin-top:4px">' +
    recent.map((p) => '<div class="li"><span class="body"><span class="ttl" style="font-size:13.5px">' + esc((store.byId('skills', p.skillId) || {}).title || 'Skill') + '</span>' +
      '<span class="meta"><span>' + esc(fmtDate(p.date)) + '</span><span>·</span><span>' + (p.minutes || 0) + ' min</span>' + (p.note ? '<span>·</span><span>' + esc(p.note) + '</span>' : '') + '</span></span></div>').join('') +
    '</div></section>';
}

function openSkillForm(existing, onDone) {
  const s = existing || {};
  openForm({
    title: existing ? 'Edit skill' : 'New skill',
    values: { title: s.title || '', category: s.category || 'Drawing', level: s.level || 1, target: s.target || 3, priority: s.priority || 'medium', notes: s.notes || '' },
    fields: [
      { k: 'title', label: 'Skill', type: 'text', required: true, placeholder: 'e.g. Section drawing at 1:50' },
      { k: 'category', label: 'Category', type: 'select', options: CATS.map((c) => ({ v: c, l: c })) },
      { k: 'level', label: 'Current level', type: 'select', options: LEVELS.map((l) => ({ v: l.v, l: l.l })) },
      { k: 'target', label: 'Target level', type: 'select', options: LEVELS.map((l) => ({ v: l.v, l: l.l })) },
      { k: 'priority', label: 'Personal priority', type: 'select', options: model.PRIORITIES },
      { k: 'notes', label: 'Notes', type: 'textarea', rows: 2 }
    ],
    onSubmit: async (v) => {
      const rec = Object.assign({}, s, v, { level: Number(v.level), target: Number(v.target) });
      if (!rec.id) rec.id = uid('skl');
      await store.save('skills', rec);
      toast(existing ? 'Skill updated' : 'Skill added');
      if (onDone) onDone(rec);
    }
  });
}

function logPractice(id) {
  const s = store.byId('skills', id);
  if (!s) return;
  openForm({
    title: 'Log practice', sub: s.title,
    values: { minutes: 30, date: today(), note: '' },
    fields: [
      { k: 'minutes', label: 'Minutes', type: 'number', min: 1, required: true },
      { k: 'date', label: 'Date', type: 'date', required: true },
      { k: 'note', label: 'What you did', type: 'text', placeholder: 'e.g. 10 perspective sketches of the stair' }
    ],
    onSubmit: async (v) => {
      await store.save('practice', { id: uid('prc'), skillId: id, minutes: Number(v.minutes), date: v.date, note: v.note });
      toast('Practice logged'); refresh();
    }
  });
}

export function mount() {
  const view = document.getElementById('view');
  view.addEventListener('click', (ev) => {
    const sc = ev.target.closest('[data-scat]');
    if (sc) { store.state.filters.skillCat = sc.getAttribute('data-scat'); refresh(); return; }
    if (ev.target.closest('[data-add-skill]')) { openSkillForm(null, refresh); return; }
    const es = ev.target.closest('[data-edit-skill]');
    if (es) { const s = store.byId('skills', es.getAttribute('data-edit-skill')); if (s) openSkillForm(s, refresh); return; }
    const ls = ev.target.closest('[data-log-skill]');
    if (ls) { logPractice(ls.getAttribute('data-log-skill')); return; }
    if (ev.target.closest('[data-seed-skills]')) {
      const rows = SEED.map((x) => ({ id: uid('skl'), title: x.title, category: x.category, level: 1, target: 3, priority: 'medium', notes: '' }));
      store.saveMany('skills', rows).then(() => { toast(rows.length + ' skills added'); refresh(); });
    }
  });
}
