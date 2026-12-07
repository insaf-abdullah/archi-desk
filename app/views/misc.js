/* Archi Desk — Theory, language, submissions, portfolio. */
import * as store from '../store.js';
import { chipsHtml as themeChipsRaw } from '../theme.js';

/* seven theme chips, shared with the header sheet */
function themeChips(s) { return themeChipsRaw(s.lang || 'en', s.theme); }
import * as model from '../model.js';
import { esc, icon, today, fmtDate, pct, hours, toast, openSheet, closeSheet, sheetHead, confirmSheet, uid, addDays, arNum } from '../ui.js';
import { openForm, projectOptions } from '../forms.js';
import { emptyBox, openTaskForm } from '../parts.js';
import { refresh, go } from '../app.js';

/* ---------------- Theory ---------------- */
const THEORY_AREAS = [{ v: 'history', l: 'History' }, { v: 'technology', l: 'Technology' }, { v: 'theory', l: 'Theory' }, { v: 'practice', l: 'Practice' }];
const THEORY_STATUS = [{ v: 'to-read', l: 'To read' }, { v: 'studying', l: 'Studying' }, { v: 'done', l: 'Done' }];

function pageTheory() {
  const rows = store.list('theory');
  const area = store.state.filters.theoryArea || 'all';
  const list = rows.filter((r) => area === 'all' || r.area === area);
  return '<div class="page-head"><p class="eyebrow">Theory</p>' +
    '<h1 class="page-title">History and <em>technology</em>, tracked</h1>' +
    '<p class="page-sub">' + rows.length + ' topics · ' + rows.filter((r) => r.status === 'done').length + ' finished. Your own reading list for the theory courses.</p></div>' +
    '<div class="spread" style="margin-bottom:12px"><div class="pill-row">' +
      '<button class="chip' + (area === 'all' ? ' on' : '') + '" type="button" data-tarea="all">All</button>' +
      THEORY_AREAS.map((a) => '<button class="chip' + (area === a.v ? ' on' : '') + '" type="button" data-tarea="' + a.v + '">' + a.l + '</button>').join('') +
    '</div><button class="btn primary sm" type="button" data-add-theory="1">' + icon('plus') + ' Topic</button></div>' +
    (list.length ? '<div class="grid g2">' + list.map((r) =>
      '<section class="card"><div class="spread"><span class="tag">' + esc((THEORY_AREAS.find((a) => a.v === r.area) || {}).l || 'Theory') + '</span>' +
      '<span class="chip ' + (r.status === 'done' ? 'olive' : 'sand') + '">' + esc((THEORY_STATUS.find((s) => s.v === r.status) || {}).l || '') + '</span></div>' +
      '<h3 style="margin:7px 0 2px;font-size:15px">' + esc(r.title) + '</h3>' +
      (r.source ? '<div class="tiny dim">' + esc(r.source) + '</div>' : '') +
      (r.notes ? '<p class="tiny muted" style="margin:8px 0 0">' + esc(r.notes) + '</p>' : '') +
      '<div class="row" style="margin-top:10px;gap:6px"><button class="btn sm ghost" type="button" data-edit-theory="' + r.id + '">Edit</button>' +
      (r.status !== 'done' ? '<button class="btn sm" type="button" data-theory-next="' + r.id + '">' + (r.status === 'studying' ? 'Mark done' : 'Start') + '</button>' : '') + '</div></section>').join('') + '</div>'
      : emptyBox('No topics yet. Add what your history or technology course actually asks for.', 'Add a topic', 'data-add-theory="1"'));
}

function openTheoryForm(existing, onDone) {
  const t = existing || {};
  openForm({
    title: existing ? 'Edit topic' : 'New topic',
    values: { title: t.title || '', area: t.area || 'history', status: t.status || 'to-read', source: t.source || '', notes: t.notes || '' },
    fields: [
      { k: 'title', label: 'Topic', type: 'text', required: true },
      { k: 'area', label: 'Area', type: 'select', options: THEORY_AREAS },
      { k: 'status', label: 'Status', type: 'select', options: THEORY_STATUS },
      { k: 'source', label: 'Source', type: 'text', placeholder: 'Book, lecture, chapter' },
      { k: 'notes', label: 'Notes', type: 'textarea', rows: 3 }
    ],
    onSubmit: async (v) => {
      const rec = Object.assign({}, t, v);
      if (!rec.id) rec.id = uid('thr');
      await store.save('theory', rec);
      toast(existing ? 'Updated' : 'Topic added');
      if (onDone) onDone(rec);
    }
  });
}

/* ---------------- Language ---------------- */
const PRACTICE_TYPES = [{ v: 'vocabulary', l: 'Vocabulary' }, { v: 'reading', l: 'Reading' }, { v: 'listening', l: 'Listening' }, { v: 'writing', l: 'Writing' }, { v: 'speaking', l: 'Speaking' }];

function pageLanguage() {
  const rows = store.list('language');
  const t0 = today();
  const weekStart = addDays(t0, -6);
  const todayRows = rows.filter((r) => r.date === t0);
  const weekRows = rows.filter((r) => r.date >= weekStart);
  const target = store.state.settings.langTarget || 20;
  const todayMin = todayRows.reduce((n, r) => n + (r.minutes || 0), 0);
  const weekMin = weekRows.reduce((n, r) => n + (r.minutes || 0), 0);
  const byType = {};
  weekRows.forEach((r) => { byType[r.type] = (byType[r.type] || 0) + (r.minutes || 0); });
  return '<div class="page-head"><p class="eyebrow">Language</p>' +
    '<h1 class="page-title">Practice, not <em>lessons</em></h1>' +
    '<p class="page-sub">' + todayMin + ' of ' + target + ' minutes today · ' + hours(weekMin) + ' this week. This tracks practice; it does not teach.</p></div>' +
    '<section class="card"><div class="row" style="gap:14px"><div class="ring" style="--p:' + pct(todayMin, target) + '"><span>' + pct(todayMin, target) + '%</span></div>' +
      '<div style="flex:1"><div class="kv"><span class="tiny dim">Today against your target</span><button class="btn sm ghost" type="button" data-lang-target="1" style="min-height:0;padding:0;text-decoration:underline">change</button></div>' +
      '<div class="bar" style="margin-top:6px"><i style="width:' + pct(todayMin, target) + '%"></i></div>' +
      '<div class="tiny dim" style="margin-top:6px">' + Object.keys(byType).map((k) => (PRACTICE_TYPES.find((x) => x.v === k) || {}).l + ' ' + byType[k] + 'm').join(' · ') || 'Nothing logged this week.' + '</div></div></div></section>' +
    '<div class="row" style="margin:14px 0;gap:8px;flex-wrap:wrap">' +
      '<button class="btn primary sm" type="button" data-add-lang="1">' + icon('plus') + ' Log practice</button>' +
      '<button class="btn sm ghost" type="button" data-route="focus">Use the focus timer</button></div>' +
    (rows.length ? '<section class="card"><h3>Recent practice</h3><div class="list" style="margin-top:4px">' +
      rows.sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 15).map((r) =>
        '<div class="li"><span class="body"><span class="ttl" style="font-size:13.5px">' + esc((PRACTICE_TYPES.find((x) => x.v === r.type) || {}).l || 'Practice') + ' · ' + esc(r.lang || 'English') + '</span>' +
        '<span class="meta"><span>' + esc(fmtDate(r.date)) + '</span><span>·</span><span>' + (r.minutes || 0) + ' min</span>' + (r.words ? '<span>·</span><span>' + r.words + ' words</span>' : '') + '</span></span></div>').join('') +
      '</div></section>' : emptyBox('No practice logged yet.', 'Log practice', 'data-add-lang="1"'));
}

function openLangForm() {
  openForm({
    title: 'Log language practice',
    values: { lang: store.state.settings.langName || 'English', type: 'vocabulary', minutes: 20, words: '', date: today(), note: '' },
    fields: [
      { k: 'lang', label: 'Language', type: 'text' },
      { k: 'type', label: 'Practice type', type: 'select', options: PRACTICE_TYPES },
      { k: 'minutes', label: 'Minutes', type: 'number', min: 1, required: true },
      { k: 'words', label: 'New words', type: 'number', min: 0 },
      { k: 'date', label: 'Date', type: 'date', required: true },
      { k: 'note', label: 'Note', type: 'text' }
    ],
    onSubmit: async (v) => {
      await store.save('language', { id: uid('lng'), lang: v.lang, type: v.type, minutes: Number(v.minutes), words: Number(v.words) || 0, date: v.date, note: v.note });
      toast('Practice logged'); refresh();
    }
  });
}

/* ---------------- Submissions ---------------- */
const CHECKLISTS = {
  drawing: ['Site plan', 'Floor plans', 'Sections', 'Elevations', 'Detail drawings', 'Structural diagrams', 'Circulation diagrams'],
  presentation: ['Concept statement', 'Concept diagrams', 'Site analysis', 'Precedent studies', 'Program diagrams', 'Material palette', 'Final boards', 'Physical model', 'Digital model', 'Renderings'],
  digital: ['PDF export', 'Drawing files', 'Presentation files', 'Model files', 'File naming conventions'],
  empty: []
};

function pageSubmissions() {
  const rows = store.list('submissions').sort((a, b) => (a.due || '9999').localeCompare(b.due || '9999'));
  const open = rows.filter((r) => r.status !== 'submitted');
  return '<div class="page-head"><p class="eyebrow">Submissions</p>' +
    '<h1 class="page-title">Every <em>hand-in</em>, checked off</h1>' +
    '<p class="page-sub">' + open.length + ' open · ' + rows.filter((r) => r.status === 'submitted').length + ' submitted. Checklists are yours; nothing is assumed.</p></div>' +
    '<div class="row" style="margin-bottom:12px"><button class="btn primary" type="button" data-add-sub="1">' + icon('plus') + ' New submission</button></div>' +
    (rows.length ? rows.map((s) => {
      const pr = model.submissionProgress(s);
      const u = s.due ? model.urgencyOf(s.due) : null;
      return '<section class="card" style="margin-bottom:12px">' +
        '<div class="spread"><div><h3>' + esc(s.title) + '</h3>' +
        '<div class="tiny dim">' + (s.projectId ? esc(model.projectTitle(s.projectId)) + ' · ' : '') + esc(s.format || 'Digital') + (s.due ? ' · due ' + esc(fmtDate(s.due, { long: true })) : '') + '</div></div>' +
        (u ? '<span class="chip ' + (s.status === 'submitted' ? 'olive' : u.level === 'hot' ? 'terra' : 'sand') + '">' + esc(s.status === 'submitted' ? 'Submitted' : u.days < 0 ? 'Overdue' : u.days + 'd') + '</span>' : '') + '</div>' +
        '<div class="bar" style="margin-top:10px"><i style="width:' + pr + '%"></i></div>' +
        '<div class="tiny dim" style="margin-top:3px">' + pr + '% of the checklist ready</div>' +
        ((s.checklist || []).length ? '<div style="margin-top:8px">' + s.checklist.map((c, i) =>
          '<label class="check"><input type="checkbox" data-sub-item="' + s.id + '|' + i + '"' + (c.done ? ' checked' : '') + '><span class="t">' + esc(c.text) + '</span></label>').join('') + '</div>' : '') +
        '<div class="row" style="margin-top:10px;gap:6px;flex-wrap:wrap">' +
          '<button class="btn sm ghost" type="button" data-edit-sub="' + s.id + '">Edit</button>' +
          '<button class="btn sm ghost" type="button" data-add-sub-item="' + s.id + '">Add checklist item</button>' +
          (s.status !== 'submitted' ? '<button class="btn sm" type="button" data-submit-sub="' + s.id + '">Mark submitted</button>' : '') +
        '</div></section>';
    }).join('') : emptyBox('No submissions yet. Add the next hand-in and its checklist.', 'New submission', 'data-add-sub="1"'));
}

function openSubForm(existing, defaults = {}, onDone) {
  const s = existing || {};
  openForm({
    title: existing ? 'Edit submission' : 'New submission',
    values: {
      title: s.title || '', projectId: s.projectId || defaults.projectId || '', course: s.course || '',
      due: s.due || '', format: s.format || 'Digital', status: s.status || 'open',
      template: 'presentation', notes: s.notes || ''
    },
    fields: [
      { k: 'title', label: 'Submission', type: 'text', required: true, placeholder: 'e.g. Final boards' },
      { k: 'projectId', label: 'Project', type: 'select', options: projectOptions('No project') },
      { k: 'course', label: 'Course', type: 'text' },
      { k: 'due', label: 'Deadline', type: 'date', required: true },
      { k: 'format', label: 'Format', type: 'select', options: [{ v: 'Digital', l: 'Digital' }, { v: 'Print', l: 'Printed boards' }, { v: 'Physical model', l: 'Physical model' }, { v: 'Mixed', l: 'Mixed' }] },
      { k: 'status', label: 'Status', type: 'select', options: [{ v: 'open', l: 'Open' }, { v: 'submitted', l: 'Submitted' }] },
      { k: 'template', label: 'Checklist template', type: 'select', when: () => !existing, options: [
        { v: 'drawing', l: 'Architectural drawings' }, { v: 'presentation', l: 'Design presentation' },
        { v: 'digital', l: 'Digital submission' }, { v: 'empty', l: 'Empty — I will write my own' }] },
      { k: 'notes', label: 'Requirements and notes', type: 'textarea', rows: 2 }
    ],
    onSubmit: async (v) => {
      const rec = Object.assign({}, s, v, { checklist: s.checklist || (CHECKLISTS[v.template] || []).map((t) => ({ text: t, done: false })) });
      if (!rec.id) { rec.id = uid('sub'); rec.createdAt = Date.now(); }
      await store.save('submissions', rec);
      toast(existing ? 'Submission updated' : 'Submission added');
      if (onDone) onDone(rec);
    }
  });
}

/* ---------------- Portfolio ---------------- */
const PF_FIELDS = [
  ['brief', 'Design brief'], ['concept', 'Design concept'], ['research', 'Research'], ['process', 'Process images'],
  ['sketches', 'Sketches'], ['diagrams', 'Diagrams'], ['models', 'Models'], ['drawings', 'Drawings'],
  ['final', 'Final boards'], ['software', 'Software used'], ['skills', 'Skills developed'], ['reflection', 'Personal reflection']
];

function pagePortfolio() {
  const projects = store.list('projects').filter((p) => p.status !== 'archived');
  const docs = store.list('portfolio');
  return '<div class="page-head"><p class="eyebrow">Portfolio</p>' +
    '<h1 class="page-title">The record of the <em>work</em></h1>' +
    '<p class="page-sub">Documentation lives here, not a portfolio website. Images stay in this browser; they count against its storage.</p></div>' +
    (projects.length ? projects.map((p) => {
      const pf = docs.find((d) => d.projectId === p.id) || { projectId: p.id, status: 'not-documented' };
      const doneCount = PF_FIELDS.filter(([k]) => pf[k]).length;
      return '<section class="card" style="margin-bottom:12px"><div class="spread"><div><h3>' + esc(p.title) + '</h3>' +
        '<div class="tiny dim">' + esc(p.course || '') + ' · ' + doneCount + ' of ' + PF_FIELDS.length + ' sections documented</div></div>' +
        '<span class="chip ' + (pf.status === 'ready' ? 'olive' : 'sand') + '">' + esc(pf.status === 'ready' ? 'Portfolio ready' : pf.status === 'review' ? 'Ready for review' : 'In progress') + '</span></div>' +
        '<div class="bar" style="margin-top:9px"><i style="width:' + pct(doneCount, PF_FIELDS.length) + '%"></i></div>' +
        '<div class="row" style="margin-top:10px;gap:6px;flex-wrap:wrap"><button class="btn sm" type="button" data-edit-pf="' + p.id + '">Document</button>' +
        ((pf.images || []).length ? '<span class="chip sand">' + pf.images.length + ' images</span>' : '') +
        '<button class="btn sm ghost" type="button" data-route="projects">Project</button></div></section>';
    }).join('') : emptyBox('No active projects to document yet.', 'Open projects', 'data-route="projects"'));
}

function openPortfolioForm(projectId) {
  const p = store.byId('projects', projectId);
  const pf = store.list('portfolio').find((d) => d.projectId === projectId) || {};
  openForm({
    title: 'Document: ' + p.title,
    sub: 'Write what you have. Empty sections are honest; invented ones are not.',
    values: Object.assign({ status: pf.status || 'in-progress' }, ...PF_FIELDS.map(([k]) => ({ [k]: pf[k] || '' }))),
    fields: [{ k: 'status', label: 'Status', type: 'select', options: [{ v: 'in-progress', l: 'Documentation in progress' }, { v: 'review', l: 'Ready for review' }, { v: 'ready', l: 'Portfolio ready' }] }]
      .concat(PF_FIELDS.map(([k, l]) => ({ k, label: l, type: k === 'brief' || k === 'concept' || k === 'reflection' ? 'textarea' : 'text', rows: 2 }))),
    onSubmit: async (v) => {
      const rec = Object.assign({}, pf, v, { projectId });
      if (!rec.id) rec.id = uid('pfl');
      await store.save('portfolio', rec);
      toast('Documentation saved'); refresh();
    }
  });
}

export function render(name) {
  if (name === 'theory') return pageTheory();
  if (name === 'language') return pageLanguage();
  if (name === 'submissions') return pageSubmissions();
  if (name === 'portfolio') return pagePortfolio();
  if (name === 'archive') return pageArchive();
  if (name === 'settings') return pageSettings();
  if (name === 'backup') return pageBackup();
  if (name === 'onboarding') return pageOnboarding();
  return '';
}

export function mount(name) {
  const view = document.getElementById('view');
  view.addEventListener('click', (ev) => {
    if (name === 'theory') {
      const ta = ev.target.closest('[data-tarea]');
      if (ta) { store.state.filters.theoryArea = ta.getAttribute('data-tarea'); refresh(); return; }
      if (ev.target.closest('[data-add-theory]')) { openTheoryForm(null, refresh); return; }
      const et = ev.target.closest('[data-edit-theory]');
      if (et) { const t = store.byId('theory', et.getAttribute('data-edit-theory')); if (t) openTheoryForm(t, refresh); return; }
      const nt = ev.target.closest('[data-theory-next]');
      if (nt) {
        const t = store.byId('theory', nt.getAttribute('data-theory-next'));
        if (t) store.save('theory', Object.assign({}, t, { status: t.status === 'studying' ? 'done' : 'studying' })).then(() => refresh());
      }
      return;
    }
    if (name === 'language') {
      if (ev.target.closest('[data-add-lang]')) { openLangForm(); return; }
      if (ev.target.closest('[data-lang-target]')) {
        openForm({
          title: 'Daily target', values: { langTarget: store.state.settings.langTarget || 20, langName: store.state.settings.langName || 'English' },
          fields: [{ k: 'langName', label: 'Language', type: 'text' }, { k: 'langTarget', label: 'Minutes a day', type: 'number', min: 1 }],
          onSubmit: async (v) => { await store.setSettings({ langTarget: Number(v.langTarget), langName: v.langName }); toast('Target saved'); refresh(); }
        });
      }
      return;
    }
    if (name === 'submissions') {
      if (ev.target.closest('[data-add-sub]')) { openSubForm(null, {}, refresh); return; }
      const es = ev.target.closest('[data-edit-sub]');
      if (es) { const s = store.byId('submissions', es.getAttribute('data-edit-sub')); if (s) openSubForm(s, {}, refresh); return; }
      const ss = ev.target.closest('[data-submit-sub]');
      if (ss) {
        const s = store.byId('submissions', ss.getAttribute('data-submit-sub'));
        store.save('submissions', Object.assign({}, s, { status: 'submitted', submittedAt: Date.now() })).then(() => { toast('Marked submitted'); refresh(); });
        return;
      }
      const ai = ev.target.closest('[data-add-sub-item]');
      if (ai) {
        const id = ai.getAttribute('data-add-sub-item');
        openForm({
          title: 'Checklist item', values: { text: '' },
          fields: [{ k: 'text', label: 'Item', type: 'text', required: true }],
          onSubmit: async (v) => {
            const s = store.byId('submissions', id);
            s.checklist = (s.checklist || []).concat([{ text: v.text, done: false }]);
            await store.save('submissions', s); refresh();
          }
        });
      }
      return;
    }
    if (name === 'portfolio') {
      const ep = ev.target.closest('[data-edit-pf]');
      if (ep) openPortfolioForm(ep.getAttribute('data-edit-pf'));
    }
  });
  view.addEventListener('change', (ev) => {
    const cb = ev.target.closest('[data-sub-item]');
    if (!cb) return;
    const [sid, idx] = cb.getAttribute('data-sub-item').split('|');
    const s = store.byId('submissions', sid);
    if (!s) return;
    s.checklist = (s.checklist || []).map((c, i) => (i === Number(idx) ? Object.assign({}, c, { done: cb.checked }) : c));
    store.save('submissions', s).then(() => refresh());
  });
}

export { pageTheory, pageLanguage, pageSubmissions, pagePortfolio, openSubForm };

/* ---------------- Archive ---------------- */
function pageArchive() {
  const projects = store.list('projects');
  const done = projects.filter((p) => p.status === 'complete' || p.status === 'archived');
  const byYear = {};
  done.forEach((p) => { const y = (p.due || p.start || '').slice(0, 4) || 'Undated'; (byYear[y] = byYear[y] || []).push(p); });
  const years = Object.keys(byYear).sort().reverse();
  const crits = store.list('critiques').length;
  const sessions = store.list('sessions');
  const totalFocus = sessions.reduce((n, s) => n + (s.minutes || 0), 0);
  const goalsDone = store.list('goals').filter((g) => (g.current || 0) >= g.target).length;
  return '<div class="page-head"><p class="eyebrow">Archive</p>' +
    '<h1 class="page-title">The years, <em>kept</em></h1>' +
    '<p class="page-sub">Finished and archived projects, with the record that goes with them. Nothing here is deleted.</p></div>' +
    '<section class="grid g4">' +
      '<div class="stat"><div class="n">' + done.length + '</div><div class="l">Projects archived</div></div>' +
      '<div class="stat"><div class="n">' + crits + '</div><div class="l">Critiques</div></div>' +
      '<div class="stat"><div class="n">' + hours(totalFocus) + '</div><div class="l">Focus logged</div></div>' +
      '<div class="stat"><div class="n">' + goalsDone + '</div><div class="l">Goals met</div></div>' +
    '</section>' +
    (years.length ? years.map((y) => '<section class="card" style="margin-top:14px"><div class="spread"><h3>' + esc(y) + '</h3>' +
      '<button class="btn sm ghost" type="button" data-export-year="' + esc(y) + '">Export</button></div>' +
      byYear[y].map((p) => '<div class="li"><span class="body"><span class="ttl">' + esc(p.title) + '</span>' +
      '<span class="meta"><span>' + esc(p.course || '') + '</span><span>·</span><span>' + esc(p.status) + '</span><span>·</span><span>' + model.projectProgress(p).pct + '%</span></span></span>' +
      '<span class="act"><button class="mini-btn" type="button" data-restore-project="' + p.id + '" aria-label="Reactivate">' + icon('reset') + '</button></span></div>').join('') +
      '</section>').join('') : emptyBox('Nothing archived yet. Mark a project complete and it lands here with its history.', 'Open projects', 'data-route="projects"')) +
    '<section class="card" style="margin-top:14px"><h3>Annual report</h3>' +
      '<p class="tiny dim" style="margin:4px 0 10px">A plain summary you can copy into a portfolio or a review meeting.</p>' +
      '<button class="btn sm" type="button" data-annual="1">Build this year\'s report</button></section>';
}

/* ---------------- Settings ---------------- */
function pageSettings() {
  const s = store.state.settings;
  return '<div class="page-head"><p class="eyebrow">Settings</p>' +
    '<h1 class="page-title">Your <em>workspace</em></h1>' +
    '<p class="page-sub">All of it is local. Change anything here and it applies immediately.</p></div>' +
    '<section class="card"><h3>You</h3>' +
      '<div class="f2" style="margin-top:10px">' +
        fieldRow('Preferred name', '<input class="input" data-set="name" value="' + esc(s.name) + '" placeholder="Your name">') +
        fieldRow('Academic level', '<input class="input" data-set="level" value="' + esc(s.level) + '" placeholder="e.g. Year 2">') +
        fieldRow('Degree', '<input class="input" data-set="degree" value="' + esc(s.degree) + '" placeholder="B.Arch">') +
        fieldRow('University', '<input class="input" data-set="university" value="' + esc(s.university) + '" placeholder="Optional">') +
      '</div></section>' +
    '<section class="card" style="margin-top:12px"><h3>Academic structure</h3>' +
      '<div class="f2" style="margin-top:10px">' +
        fieldRow('Academic year', '<input class="input" dir="ltr" style="text-align:end" data-set="academicYear" value="' + esc(s.academicYear) + '" placeholder="2026–27">') +
        fieldRow('Term type', '<select class="input" data-set="term">' + ['Semester', 'Quarter', 'Trimester', 'Yearly', 'Custom'].map((t) => '<option' + (s.term === t ? ' selected' : '') + '>' + t + '</option>').join('') + '</select>') +
        fieldRow('Term start', '<input class="input" dir="ltr" style="text-align:end" inputmode="numeric" data-set="termStart" value="' + esc(showDate(s.termStart, s.lang)) + '" placeholder="٠٧/١٢/٢٠٢٦">') +
        fieldRow('Term end', '<input class="input" dir="ltr" style="text-align:end" inputmode="numeric" data-set="termEnd" value="' + esc(showDate(s.termEnd, s.lang)) + '" placeholder="٠٧/١٢/٢٠٢٦">') +
      '</div></section>' +
    '<section class="card" style="margin-top:12px"><h3>Working rhythm</h3>' +
      '<div class="f2" style="margin-top:10px">' +
        fieldRow('Work start', '<input class="input" dir="ltr" style="text-align:end" inputmode="numeric" data-set="workStart" value="' + esc(s.lang === 'ar' ? arNum(s.workStart || '') : (s.workStart || '')) + '" placeholder="18:00">') +
        fieldRow('Work end', '<input class="input" dir="ltr" style="text-align:end" inputmode="numeric" data-set="workEnd" value="' + esc(s.lang === 'ar' ? arNum(s.workEnd || '') : (s.workEnd || '')) + '" placeholder="22:00">') +
        fieldRow('Focus block (min)', '<input class="input" dir="ltr" style="text-align:end" inputmode="numeric" data-set="focusPreset" value="' + esc(s.lang === 'ar' ? arNum(s.focusPreset) : s.focusPreset) + '">') +
        fieldRow('Short break (min)', '<input class="input" dir="ltr" style="text-align:end" inputmode="numeric" data-set="breakShort" value="' + esc(s.lang === 'ar' ? arNum(s.breakShort) : s.breakShort) + '">') +
      '</div>' +
      '<div class="tiny dim" style="margin-top:4px">Work days: ' + ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, i) =>
        '<button class="chip' + ((s.workDays || []).includes(i + 1) ? ' on' : '') + '" type="button" data-workday="' + (i + 1) + '" style="margin-inline-end:4px">' + d + '</button>').join('') + '</div>' +
    '</section>' +
    '<section class="card" style="margin-top:12px"><h3>Look and language</h3>' +
      '<div class="row" style="margin-top:10px;gap:8px;flex-wrap:wrap">' +
        themeChips(s) +
        '<span style="width:12px"></span>' +
        '<button class="chip' + (s.lang !== 'ar' ? ' on' : '') + '" type="button" data-set-lang="en">English</button>' +
        '<button class="chip' + (s.lang === 'ar' ? ' on' : '') + '" type="button" data-set-lang="ar">العربية</button>' +
      '</div>' +
      '<p class="tiny dim" style="margin:8px 0 0">Arabic switches the whole interface to RTL. Some module text is still English-only; the structure is translation-ready.</p>' +
    '</section>' +
    '<section class="card" style="margin-top:12px"><h3>Data</h3>' +
      '<p class="tiny dim" style="margin:4px 0 10px">Everything is stored in this browser on this device. Clearing browser data, changing device or removing the app removes it. Back up regularly.</p>' +
      '<div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn sm" type="button" data-route="backup">Backup &amp; restore</button>' +
      '<button class="btn sm ghost danger" type="button" data-clear-all="1">Delete all data</button></div>' +
    '</section>' +
    '<p class="tiny dim" style="text-align:center;margin:18px 0 0">Archi Desk · version 1 · no accounts, no server, no tracking.</p>';
}

function fieldRow(label, input) {
  return '<div class="field"><label>' + esc(label) + '</label>' + input + '</div>';
}

/* A stored YYYY-MM-DD reads as dd/mm/yyyy, in Arabic-Indic digits on Arabic screens */
function showDate(v, lang) {
  const m = String(v || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return v || '';
  const out = m[3] + '/' + m[2] + '/' + m[1];
  return lang === 'ar' ? arNum(out) : out;
}
function storeDate(v) {
  const m = String(v || '').trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!m) return '';
  return m[3] + '-' + String(m[2]).padStart(2, '0') + '-' + String(m[1]).padStart(2, '0');
}

/* Arabic-Indic digits typed into a field are turned back into plain digits before saving */
function toAscii(v) {
  return String(v == null ? '' : v)
    .replace(/[\u0660-\u0669]/g, (d) => String('\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'.indexOf(d)))
    .replace(/\u066b/g, '.')
    .replace(/\u066a/g, '%');
}

/* ---------------- Backup ---------------- */
function pageBackup() {
  const s = store.state.settings;
  const usage = 'Checking storage…';
  return '<div class="page-head"><p class="eyebrow">Backup &amp; data</p>' +
    '<h1 class="page-title">Nothing is in the <em>cloud</em></h1>' +
    '<p class="page-sub">There is no server and no account. This file is your only copy if the browser data goes.</p></div>' +
    '<section class="card"><h3>Back up</h3>' +
      '<p class="tiny dim" style="margin:4px 0 10px">One JSON file with every project, task, critique, session, goal and setting.</p>' +
      '<button class="btn primary" type="button" data-backup-now="1">' + icon('download') + ' Back up my data</button>' +
      '<div class="divider"></div>' +
      '<h3>Restore</h3>' +
      '<p class="tiny dim" style="margin:4px 0 10px">Merge adds what is missing and keeps what you have. Replace overwrites matching records.</p>' +
      '<label class="btn" style="cursor:pointer">' + icon('upload') + ' Choose a backup file' +
        '<input type="file" accept="application/json,.json" id="importFile" style="display:none"></label>' +
      '<div id="importReport" class="tiny dim" style="margin-top:8px"></div>' +
    '</section>' +
    '<section class="card" style="margin-top:12px"><h3>Spreadsheets</h3>' +
      '<p class="tiny dim" style="margin:4px 0 10px">CSV opens in Excel, Sheets or Numbers.</p>' +
      '<div class="row" style="gap:8px;flex-wrap:wrap">' +
        '<button class="btn sm" type="button" data-csv="tasks">Tasks</button>' +
        '<button class="btn sm" type="button" data-csv="projects">Projects</button>' +
        '<button class="btn sm" type="button" data-csv="sessions">Focus sessions</button>' +
        '<button class="btn sm" type="button" data-csv="critiques">Critiques</button>' +
      '</div></section>' +
    '<section class="card" style="margin-top:12px"><h3>Sample data</h3>' +
      '<p class="tiny dim" style="margin:4px 0 10px">A fictional student, clearly marked DEMO. Load it to try the app, remove it in one tap. It never mixes with your own records silently.</p>' +
      '<div class="row" style="gap:8px;flex-wrap:wrap">' +
        (s.demoLoaded ? '<button class="btn sm danger" type="button" data-demo-remove="1">Remove demo data</button>' : '<button class="btn sm" type="button" data-demo-load="1">Load demo data</button>') +
      '</div></section>' +
    '<section class="card" style="margin-top:12px"><h3>Storage</h3><p class="tiny dim" id="storageLine" style="margin:4px 0 0">' + esc(usage) + '</p>' +
      '<p class="tiny dim" style="margin:6px 0 0">' + store.list('tasks').length + ' tasks · ' + store.list('projects').length + ' projects · ' + store.list('sessions').length + ' sessions stored.</p></section>';
}

/* ---------------- Onboarding ---------------- */
function pageOnboarding() {
  return '<div style="max-width:520px;margin:6vh auto 0">' +
    '<p class="eyebrow">Archi Desk</p>' +
    '<h1 class="page-title" style="font-size:40px">Spend less time deciding. <em>More time drawing.</em></h1>' +
    '<p class="page-sub" style="margin-bottom:18px">A private workspace for architecture school: projects and phases, critiques, deadlines, skills, focus and progress. Everything stays on this device.</p>' +
    '<section class="card"><form id="onbForm">' +
      '<div class="field"><label for="onbName">What should we call you?</label><input class="input" id="onbName" name="name" placeholder="Your name" autocomplete="given-name"></div>' +
      '<div class="f2">' +
        '<div class="field"><label for="onbLevel">Academic level</label><input class="input" id="onbLevel" name="level" placeholder="e.g. Year 1, Masters"></div>' +
        '<div class="field"><label for="onbYear">Academic year</label><input class="input" id="onbYear" name="academicYear" placeholder="2026–27"></div>' +
      '</div>' +
      '<div class="f2">' +
        '<div class="field"><label for="onbStart">Term starts</label><input class="input" type="date" id="onbStart" name="termStart"></div>' +
        '<div class="field"><label for="onbEnd">Term ends</label><input class="input" type="date" id="onbEnd" name="termEnd"></div>' +
      '</div>' +
      '<p class="tiny dim" style="margin:2px 0 12px">All of this is optional and editable later in Settings.</p>' +
      '<div class="stack">' +
        '<button class="btn primary lg block" type="submit">Open my desk</button>' +
        '<button class="btn block" type="button" data-demo-start="1">Start with sample data</button>' +
      '</div>' +
    '</form></section>' +
    '<p class="tiny dim" style="text-align:center;margin-top:14px">No account. No email. No server.</p>' +
    '</div>';
}

/* ---------------- system handlers: archive, settings, backup, onboarding ---------------- */
function download(name, text, mime) {
  const blob = new Blob([text], { type: mime || 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
}

function toCsv(rows, cols) {
  const esc2 = (v) => {
    const s = v == null ? '' : String(v);
    return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  };
  return [cols.join(',')].concat(rows.map((r) => cols.map((c) => esc2(typeof c === 'function' ? '' : r[c])).join(','))).join('\n');
}

export function mountSys(name) {
  const view = document.getElementById('view');

  if (name === 'settings') {
    view.addEventListener('change', async (ev) => {
      const inp = ev.target.closest('[data-set]');
      if (!inp) return;
      const key = inp.getAttribute('data-set');
      let v = toAscii(inp.value);
      if (['workStart', 'workEnd'].includes(key)) v = String(v).replace(/[^\d:]/g, '');
      if (['termStart', 'termEnd'].includes(key)) v = storeDate(v);
      if (['focusPreset', 'breakShort', 'breakLong'].includes(key)) v = Number(v) || (key === 'breakShort' ? 5 : 25);
      await store.setSettings({ [key]: v });
      toast('Saved');
    });
    view.addEventListener('click', async (ev) => {
      const th = ev.target.closest('[data-set-theme]');
      if (th) { await store.setSettings({ theme: th.getAttribute('data-set-theme') }); refresh(); return; }
      const lg = ev.target.closest('[data-set-lang]');
      if (lg) { await store.setSettings({ lang: lg.getAttribute('data-set-lang') }); refresh(); return; }
      const wd = ev.target.closest('[data-workday]');
      if (wd) {
        const d = Number(wd.getAttribute('data-workday'));
        const cur = store.state.settings.workDays || [];
        const next = cur.includes(d) ? cur.filter((x) => x !== d) : cur.concat([d]).sort();
        await store.setSettings({ workDays: next });
        refresh(); return;
      }
      if (ev.target.closest('[data-clear-all]')) {
        confirmSheet('Delete everything?', 'Every project, task, critique, session and setting on this device is erased. Export a backup first if you might want it back.', 'Delete all data', async () => {
          const { wipeAll } = await import('../db.js');
          await wipeAll();
          location.reload();
        }, true);
      }
    });
    return;
  }

  if (name === 'backup') {
    if (navigator.storage && navigator.storage.estimate) {
      navigator.storage.estimate().then((e) => {
        const line = document.getElementById('storageLine');
        if (line) {
          const used = Math.round((e.usage / 1048576) * 10) / 10;
          const quota = Math.round(e.quota / 1048576);
          line.textContent = store.state.settings.lang === 'ar'
            ? used + ' م.ب مستخدمة من نحو ' + quota + ' م.ب متاحة لهذا الموقع.'
            : used + ' MB used of about ' + quota + ' MB available to this site.';
        }
      }).catch(() => {});
    }
    view.addEventListener('click', async (ev) => {
      if (ev.target.closest('[data-backup-now]')) {
        const data = await store.exportAll();
        const stamp = today();
        download('archi-desk-backup-' + stamp + '.json', JSON.stringify(data, null, 1), 'application/json');
        toast('Backup file downloaded');
        return;
      }
      const csv = ev.target.closest('[data-csv]');
      if (csv) {
        const what = csv.getAttribute('data-csv');
        if (what === 'tasks') download('archi-desk-tasks-' + today() + '.csv', toCsv(store.list('tasks'), ['id', 'title', 'projectId', 'category', 'due', 'estMin', 'priority', 'status']), 'text/csv');
        if (what === 'projects') download('archi-desk-projects-' + today() + '.csv', toCsv(store.list('projects'), ['id', 'title', 'course', 'type', 'status', 'start', 'due', 'priority']), 'text/csv');
        if (what === 'sessions') download('archi-desk-focus-' + today() + '.csv', toCsv(store.list('sessions'), ['id', 'start', 'end', 'minutes', 'kind', 'label']), 'text/csv');
        if (what === 'critiques') download('archi-desk-critiques-' + today() + '.csv', toCsv(store.list('critiques'), ['id', 'date', 'type', 'reviewer', 'general', 'strengths', 'weaknesses']), 'text/csv');
        toast('CSV downloaded');
        return;
      }
      if (ev.target.closest('[data-demo-load]')) {
        const { loadDemo } = await import('../demo.js');
        await loadDemo();
        toast('Demo data loaded. Everything is marked DEMO.');
        refresh(); return;
      }
      if (ev.target.closest('[data-demo-remove]')) {
        const { removeDemo } = await import('../demo.js');
        await removeDemo();
        toast('Demo data removed');
        refresh(); return;
      }
    });
    const file = document.getElementById('importFile');
    if (file) {
      file.addEventListener('change', async () => {
        const f = file.files && file.files[0];
        if (!f) return;
        const report = document.getElementById('importReport');
        try {
          const text = await f.text();
          const obj = JSON.parse(text);
          const { validateBackup, importAll } = await import('../db.js');
          const err = validateBackup(obj);
          if (err) throw new Error(err);
          const mode = await new Promise((resolve) => {
            openSheet(sheetHead('Restore this backup?', f.name + ' · made ' + (obj.exportedAt || 'unknown date')) +
              '<p class="tiny muted">Merge keeps your current records and adds what is missing. Replace overwrites records with the same id.</p>' +
              '<div class="sheet-actions"><button class="btn ghost" type="button" data-close>Cancel</button>' +
              '<button class="btn" type="button" id="mMerge">Merge</button>' +
              '<button class="btn primary" type="button" id="mReplace">Replace</button></div>');
            document.getElementById('mMerge').addEventListener('click', () => { closeSheet(); resolve('merge'); });
            document.getElementById('mReplace').addEventListener('click', () => { closeSheet(); resolve('replace'); });
          });
          const res = await importAll(obj, mode);
          await store.load();
          if (report) report.textContent = 'Restored: ' + res.added + ' records added, ' + res.skipped + ' already present.';
          toast('Backup restored');
          refresh();
        } catch (e) {
          if (report) report.innerHTML = '<span style="color:var(--terra)">Could not restore: ' + esc(e.message || String(e)) + '</span>';
          toast('Import failed');
        }
      });
    }
    return;
  }

  if (name === 'onboarding') {
    const form = document.getElementById('onbForm');
    if (form) {
      form.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const fd = new FormData(form);
        await store.setSettings({
          name: (fd.get('name') || '').toString().trim(),
          level: (fd.get('level') || '').toString().trim(),
          academicYear: (fd.get('academicYear') || '').toString().trim(),
          termStart: (fd.get('termStart') || '').toString(),
          termEnd: (fd.get('termEnd') || '').toString(),
          onboarded: true,
          createdAt: Date.now()
        });
        go('home');
      });
    }
    view.addEventListener('click', async (ev) => {
      if (ev.target.closest('[data-demo-start]')) {
        const { loadDemo } = await import('../demo.js');
        await loadDemo();
        await store.setSettings({ onboarded: true, name: 'Demo student', createdAt: Date.now() });
        go('home');
        toast('Demo workspace ready');
      }
    });
    return;
  }

  if (name === 'archive') {
    view.addEventListener('click', async (ev) => {
      const ey = ev.target.closest('[data-export-year]');
      if (ey) {
        const y = ey.getAttribute('data-export-year');
        const rows = store.list('projects').filter((p) => ((p.due || p.start || '').slice(0, 4)) === y);
        const out = { app: 'ArchiDesk', schema: 1, exportedAt: new Date().toISOString(), data: {
          projects: rows,
          tasks: store.list('tasks').filter((t) => rows.some((p) => p.id === t.projectId)),
          critiques: store.list('critiques').filter((c) => rows.some((p) => p.id === c.projectId))
        } };
        download('archi-desk-archive-' + y + '.json', JSON.stringify(out, null, 1));
        toast('Archive exported');
        return;
      }
      const rp = ev.target.closest('[data-restore-project]');
      if (rp) {
        const p = store.byId('projects', rp.getAttribute('data-restore-project'));
        await store.save('projects', Object.assign({}, p, { status: 'active' }));
        toast('Project reactivated');
        refresh(); return;
      }
      if (ev.target.closest('[data-annual]')) {
        const y = today().slice(0, 4);
        const projs = store.list('projects').filter((p) => ((p.due || p.start || '').slice(0, 4)) === y);
        const sess = store.list('sessions').filter((s) => new Date(s.start).getFullYear() === Number(y));
        const lines = ['Archi Desk — annual report ' + y, '', 'Projects: ' + projs.length, projs.map((p) => '- ' + p.title + ' (' + p.course + ') ' + model.projectProgress(p).pct + '%').join('\n'),
          '', 'Focus hours logged: ' + Math.round(sess.reduce((n, s) => n + (s.minutes || 0), 0) / 60),
          'Critiques recorded: ' + store.list('critiques').length,
          'Reading finished: ' + store.list('reading').filter((r) => r.status === 'done').length];
        openSheet(sheetHead('Annual report ' + y) + '<pre class="tiny" style="white-space:pre-wrap;font-family:inherit;line-height:1.6">' + esc(lines.join('\n')) + '</pre>' +
          '<div class="sheet-actions"><button class="btn" type="button" id="copyAnnual">Copy</button></div>');
        const btn = document.getElementById('copyAnnual');
        if (btn) btn.addEventListener('click', () => {
          navigator.clipboard.writeText(lines.join('\n')).then(() => toast('Copied'), () => toast('Select the text and copy'));
        });
      }
    });
  }
    }
