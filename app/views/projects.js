/* Archi Desk — Projects: phases, board, timeline, notes. */
import * as store from '../store.js';
import * as model from '../model.js';
import { esc, icon, today, fmtDate, daysBetween, pct, toast, openSheet, closeSheet, sheetHead, confirmSheet, uid, hours, relativeDay, ratio, arNum, seg } from '../ui.js';
import { openForm } from '../forms.js';
import { taskRow, openTaskForm, toggleTask, deleteTaskSheet, emptyBox } from '../parts.js';
import { go, refresh } from '../app.js';
import * as timer from '../timer.js';

const STATUS = [{ v: 'active', l: 'Active' }, { v: 'paused', l: 'Paused' }, { v: 'complete', l: 'Complete' }, { v: 'archived', l: 'Archived' }];
const PHASE_STATUS = [{ v: 'todo', l: 'Not started' }, { v: 'doing', l: 'In progress' }, { v: 'done', l: 'Done' }];

/* phase templates by project type — starting points, editable */
const TEMPLATES = {
  residential: ['Brief', 'Site study', 'Precedents', 'Concept', 'Plans', 'Sections & elevations', 'Model', 'Presentation'],
  commercial: ['Brief', 'Site & context', 'Precedents', 'Massing', 'Core & circulation', 'Facade', 'Technical drawings', 'Presentation'],
  cultural: ['Brief', 'Research', 'Site analysis', 'Precedent studies', 'Concept', 'Programming', 'Public/private zoning', 'Plans & sections', 'Model', 'Presentation'],
  educational: ['Brief', 'Site analysis', 'Precedents', 'Program', 'Classroom module', 'Circulation', 'Plans', 'Model', 'Presentation'],
  urban: ['Brief', 'Site & mapping', 'Data collection', 'Analysis', 'Strategy', 'Masterplan', 'Phasing', 'Presentation'],
  landscape: ['Brief', 'Site survey', 'Ecology & climate', 'Precedents', 'Concept', 'Planting & materials', 'Sections', 'Presentation'],
  interior: ['Brief', 'Site measure', 'Precedents', 'Concept', 'Material palette', 'Layout', 'Details', 'Presentation'],
  research: ['Question', 'Literature', 'Method', 'Case studies', 'Findings', 'Draft', 'Final paper'],
  competition: ['Competition brief', 'Site', 'Precedents', 'Concept', 'Design development', 'Boards', 'Submission'],
  other: model.DEFAULT_PHASES.slice(0, 6)
};

export function render(name, param) {
  if (name === 'projects' && param) return projectDetail(param);
  return projectList();
}

const AR = () => store.state.settings.lang === 'ar';
const dayChip = (u) => u.days < 0 ? (AR() ? '\u0645\u062a\u0623\u062e\u0631' : 'Overdue')
  : u.days === 0 ? (AR() ? '\u0627\u0644\u064a\u0648\u0645' : 'Due today')
  : (AR() ? arNum(u.days) + ' \u0623\u064a\u0627\u0645' : u.days + 'd');

function projectList() {
  const f = store.state.filters.projects || 'active';
  const all = store.list('projects');
  const fp = model.focusProject();
  const rank = (p) => (fp && p.id === fp.id ? 0 : 1);
  const rows = all.filter((p) => (f === 'all' ? p.status !== 'archived' : p.status === f))
    .sort((a, b) => rank(a) - rank(b) || String(a.due || '9999').localeCompare(String(b.due || '9999')));
  const active = all.filter((p) => p.status === 'active');
  return '<div class="page-head"><p class="eyebrow">Projects</p>' +
    '<h1 class="page-title">' + (AR() ? 'مشاريع <em>الفصل</em>' : 'Projects <em>this term</em>') + '</h1>' +
    '<p class="page-sub">' + (AR()
      ? seg(arNum(active.length) + ' نشط', arNum(all.length) + ' الإجمالي') + ' مشروعًا هذا الفصل. المراحل والمهام والملاحظات والتوثيق داخل كل مشروع.'
      : active.length + ' active \u00b7 ' + all.length + ' total. Phases, tasks, critiques and documentation live inside each project.') + '</p></div>' +
    '<div class="spread" style="margin-bottom:12px">' +
      '<div class="pill-row">' + [{ v: 'active', l: 'Active' }, { v: 'paused', l: 'Paused' }, { v: 'complete', l: 'Complete' }, { v: 'all', l: 'All' }].map((x) =>
        '<button class="chip' + (f === x.v ? ' on' : '') + '" type="button" data-pfilter="' + x.v + '">' + esc(x.l) + '</button>').join('') + '</div>' +
      '<button class="btn primary sm" type="button" data-new-project="1">' + icon('plus') + ' Project</button>' +
    '</div>' +
    (rows.length
      ? '<div class="grid g2">' + rows.map((p) => {
          const pr = model.projectProgress(p);
          const u = p.due ? model.urgencyOf(p.due) : null;
          return '<div class="card card-link" data-open-project="' + p.id + '">' +
            '<div class="spread"><span class="tag">' + esc((model.PROJECT_TYPES.find((t) => t.v === p.type) || { l: 'Project' }).l) + '</span>' +
            (u ? '<span class="chip ' + (u.level === 'hot' ? 'terra' : u.level === 'mid' ? 'sand' : 'olive') + '">' + esc(dayChip(u)) + '</span>' : '') + '</div>' +
            '<h3 style="margin:7px 0 2px">' + esc(p.title) + '</h3>' +
            '<div class="tiny dim">' + seg(esc(p.course || (AR() ? 'بلا مقرر' : 'No course')), p.due ? esc(fmtDate(p.due, { dayMonthYear: true })) : '') + '</div>' +
            '<div class="bar ' + (pr.pct >= 70 ? 'olive' : pr.pct >= 35 ? '' : 'terra') + '" style="margin-top:11px"><i style="width:' + pr.pct + '%"></i></div>' +
            '<div class="kv tiny dim" style="margin-top:4px"><span class="numline">' + (AR()
              ? seg(arNum(pr.pct) + '\u066a', ratio(pr.done || 0, pr.tasks || 0) + ' \u0645\u0647\u0627\u0645')
              : '<span>' + pr.pct + '% \u00b7 ' + ratio(pr.done || 0, pr.tasks || 0) + ' tasks</span>') + '</span>' +
            '<span>' + esc((model.projectPhases(p.id).find((x) => x.status === 'doing') || {}).title || '') + '</span></div>' +
          '</div>';
        }).join('') + '</div>'
      : emptyBox('No projects in this filter. Create one to start organising the work.', 'New project', 'data-new-project="1"'));
}

function projectDetail(id) {
  const p = store.byId('projects', id);
  if (!p) return '<div class="empty">This project no longer exists. <button class="btn sm" type="button" data-route="projects">Back to projects</button></div>';
  const pr = model.projectProgress(p);
  const phases = model.projectPhases(id);
  const tasks = model.projectTasks(id);
  const tab = store.state.filters.projectTab || 'overview';
  const u = p.due ? model.urgencyOf(p.due) : null;
  const hoursSpent = store.list('sessions').filter((s) => s.refType === 'project' && s.refId === id).reduce((n, s) => n + (s.minutes || 0), 0);

  const head = '<button class="btn sm ghost" type="button" data-route="projects" style="margin-bottom:12px">' + icon('chevronL') + ' Projects</button>' +
    '<div class="page-head" style="margin-bottom:10px"><p class="eyebrow">' + esc(p.course || 'Project') + '</p>' +
    '<h1 class="page-title">' + esc(p.title) + '</h1>' +
    '<div class="chips" style="margin-top:8px">' +
      '<span class="chip ' + (p.status === 'active' ? 'olive' : 'sand') + '">' + esc((STATUS.find((s) => s.v === p.status) || STATUS[0]).l) + '</span>' +
      (p.due ? '<span class="chip">' + esc(fmtDate(p.due, { long: true })) + '</span>' : '') +
      (u ? '<span class="chip ' + (u.level === 'hot' ? 'terra' : 'sand') + '">' + esc(u.days < 0 ? 'Overdue' : u.days === 0 ? 'Due today' : u.days + ' days left') + '</span>' : '') +
      (p.priority ? '<span class="chip sand">' + esc(p.priority) + '</span>' : '') +
    '</div></div>' +
    '<div class="row" style="gap:12px;margin:14px 0 6px;flex-wrap:wrap">' +
      '<div class="ring" style="--p:' + pr.pct + '"><span>' + (AR() ? arNum(pr.pct) + '\u066a' : pr.pct + '%') + '</span></div>' +
      '<div class="stack" style="flex:1;min-width:180px;gap:4px">' +
        '<div class="tiny dim">' + (pr.basis === 'calculated' ? 'Calculated from ' + (pr.done || 0) + ' of ' + (pr.tasks || 0) + ' tasks and ' + (pr.phasesDone || 0) + ' of ' + (pr.phases || 0) + ' phases' : 'Manual progress — add tasks to calculate it') + '</div>' +
        '<div class="tiny dim">' + hours(hoursSpent) + ' of focus logged on this project · ' + (p.estHours ? p.estHours + 'h estimated' : 'no estimate') + '</div>' +
      '</div>' +
      '<button class="btn sm" type="button" data-start-project="' + p.id + '">' + icon('play') + ' Focus</button>' +
      '<button class="btn sm" type="button" data-edit-project="' + p.id + '">' + icon('edit') + ' Edit</button>' +
    '</div>' +
    '<div class="pill-row" style="margin:14px 0">' + [['overview', 'Overview'], ['phases', 'Phases'], ['board', 'Board'], ['timeline', 'Timeline'], ['notes', 'Notes']].map(([v, l]) =>
      '<button class="chip' + (tab === v ? ' on' : '') + '" type="button" data-ptab="' + v + '">' + l + '</button>').join('') + '</div>';

  let body = '';
  if (tab === 'overview') {
    const next = tasks.filter((t) => t.status !== 'done').sort((a, b) => (a.due || '9999').localeCompare(b.due || '9999')).slice(0, 5);
    const crits = store.list('critiques').filter((c) => c.projectId === id).sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 2);
    const subs = store.list('submissions').filter((s) => s.projectId === id);
    body = '<div class="grid g2">' +
      '<section class="card"><div class="spread"><h3>Next tasks</h3><button class="btn sm ghost" type="button" data-add-task="' + p.id + '">' + icon('plus') + '</button></div>' +
        (next.length ? '<div class="list" style="margin-top:4px">' + next.map((t) => taskRow(t, { showDue: true })).join('') + '</div>' : '<div class="empty" style="margin-top:8px">No open tasks.</div>') + '</section>' +
      '<section class="card"><div class="spread"><h3>Submissions</h3><button class="btn sm ghost" type="button" data-add-sub="' + p.id + '">' + icon('plus') + '</button></div>' +
        (subs.length ? '<div class="list" style="margin-top:4px">' + subs.map((s) => '<div class="li"><span class="body"><span class="ttl">' + esc(s.title) + '</span><span class="meta"><span>' + esc(fmtDate(s.due, { long: true })) + '</span><span>·</span><span>' + model.submissionProgress(s) + '% ready</span></span></span></div>').join('') + '</div>' : '<div class="empty" style="margin-top:8px">No submission recorded.</div>') + '</section>' +
      '<section class="card"><div class="spread"><h3>Critiques</h3><button class="btn sm ghost" type="button" data-add-crit="' + p.id + '">' + icon('plus') + '</button></div>' +
        (crits.length ? '<div class="list" style="margin-top:4px">' + crits.map((c) => '<div class="li"><span class="body"><span class="ttl">' + esc(c.type || 'Review') + ' · ' + esc(fmtDate(c.date)) + '</span><span class="meta">' + (c.actions || []).filter((a) => a.status !== 'done').length + ' open corrections</span></span></div>').join('') + '</div>' : '<div class="empty" style="margin-top:8px">No critique recorded yet.</div>') + '</section>' +
      '<section class="card"><h3>Portfolio</h3><p class="tiny muted" style="margin:6px 0 10px">' + esc(portfolioState(p)) + '</p>' +
        '<button class="btn sm" type="button" data-route="portfolio">Open portfolio</button></section>' +
      '</div>';
  } else if (tab === 'phases') {
    body = '<section class="card"><div class="spread"><h3>Phases</h3><button class="btn sm ghost" type="button" data-add-phase="' + p.id + '">' + icon('plus') + ' Phase</button></div>' +
      (phases.length ? '<div class="list" style="margin-top:6px">' + phases.map((ph, i) => {
        const pt = tasks.filter((t) => t.phaseId === ph.id);
        const done = pt.filter((t) => t.status === 'done').length;
        return '<div class="li"><span class="body">' +
          '<span class="ttl" style="' + (ph.status === 'done' ? 'text-decoration:line-through;color:var(--ink3)' : '') + '">' + (i + 1) + '. ' + esc(ph.title) + '</span>' +
          '<span class="meta">' + seg(AR() ? arNum(pt.length) + ' مهام' : pt.length + ' tasks', AR() ? arNum(done) + ' منجزة' : done + ' done', ph.due ? esc(fmtDate(ph.due)) : '') + '</span></span>' +
          '<span class="act">' +
            '<select class="chip" data-phase-status="' + ph.id + '" aria-label="Phase status" style="border:1px solid var(--line);background:var(--card)">' +
              PHASE_STATUS.map((s) => '<option value="' + s.v + '"' + (ph.status === s.v ? ' selected' : '') + '>' + s.l + '</option>').join('') + '</select>' +
            '<button class="mini-btn" type="button" data-add-task-phase="' + ph.id + '" aria-label="Add task to phase">' + icon('plus') + '</button>' +
            '<button class="mini-btn" type="button" data-edit-phase="' + ph.id + '" aria-label="Edit phase">' + icon('edit') + '</button>' +
          '</span></div>';
      }).join('') + '</div>' : '<div class="empty" style="margin-top:10px">No phases. Add the ones your studio actually uses.</div>') +
      '<div class="divider"></div>' +
      '<p class="tiny dim" style="margin:0">Phase order is yours: rename, remove and reorder without touching the tasks inside.</p></section>';
  } else if (tab === 'board') {
    const cols = [{ k: 'todo', l: 'Not started' }, { k: 'doing', l: 'In progress' }, { k: 'done', l: 'Done' }];
    body = '<div class="grid g3">' + cols.map((c) => {
      const rows = tasks.filter((t) => (t.status === 'done' ? 'done' : (t.phaseId && (phases.find((x) => x.id === t.phaseId) || {}).status === 'doing' ? 'doing' : 'todo')) === c.k);
      return '<section class="card" style="min-height:120px"><div class="sec-title" style="margin:0 0 6px">' + c.l + ' <span class="dim">' + rows.length + '</span></div>' +
        (rows.length ? '<div class="list">' + rows.map((t) => '<div class="li"><span class="body"><span class="ttl" style="font-size:13.5px">' + esc(t.title) + '</span></span></div>').join('') + '</div>' : '<p class="tiny dim">Empty</p>') + '</section>';
    }).join('') + '</div>';
  } else if (tab === 'timeline') {
    const start = p.start || today();
    const end = p.due || start;
    const total = Math.max(1, daysBetween(start, end));
    body = '<section class="card"><h3>Timeline</h3>' +
      '<div class="tiny dim" style="margin:4px 0 12px">' + seg(esc(fmtDate(start, { long: true })), esc(fmtDate(end, { long: true })), AR() ? arNum(total) + ' يومًا' : total + ' days') + '</div>' +
      (phases.length ? phases.map((ph) => {
        const pt = tasks.filter((t) => t.phaseId === ph.id);
        const span = Math.max(1, Math.round(total / Math.max(1, phases.length)));
        const left = Math.min(96, Math.round((phases.indexOf(ph) * span / total) * 100));
        const width = Math.max(6, Math.round((span / total) * 100));
        return '<div style="margin-bottom:9px"><div class="kv tiny"><span>' + esc(ph.title) + '</span><span class="dim">' + pt.length + ' tasks</span></div>' +
          '<div style="height:9px;border-radius:99px;background:var(--sand);margin-top:4px;position:relative"><i style="position:absolute;inset-inline-start:' + left + '%;width:' + width + '%;height:100%;border-radius:99px;background:' + (ph.status === 'done' ? 'var(--olive)' : ph.status === 'doing' ? 'var(--ink)' : 'var(--ink3)') + ';display:block"></i></div></div>';
      }).join('') : '<div class="empty">Add phases to see the timeline.</div>') + '</section>';
  } else {
    body = '<section class="card"><div class="spread"><h3>Notes</h3><button class="btn sm" type="button" data-edit-project="' + p.id + '">' + icon('edit') + ' Edit</button></div>' +
      '<p class="muted" style="white-space:pre-wrap;margin:8px 0">' + (p.notes ? esc(p.notes) : 'No notes yet.') + '</p>' +
      (p.links && p.links.length ? '<div class="divider"></div><div class="sec-title" style="margin:0 0 6px">References</div>' +
        p.links.map((l) => '<div class="li"><span class="body"><a href="' + esc(l.url) + '" target="_blank" rel="noopener" class="ttl" style="text-decoration:underline">' + esc(l.label || l.url) + '</a>' +
        '<span class="meta"><span>' + esc(l.url) + '</span></span></span></div>').join('') : '') +
      '<div class="divider"></div>' +
      '<div class="stack"><button class="btn sm" type="button" data-edit-project="' + p.id + '">Edit details, links and manual progress</button>' +
      '<button class="btn sm danger" type="button" data-del-project="' + p.id + '">Delete project</button></div>' +
      '</section>';
  }

  return head + body;
}

function portfolioState(p) {
  const pf = store.list('portfolio').find((x) => x.projectId === p.id);
  if (!pf) return 'Not documented yet.';
  const need = ['brief', 'concept', 'process', 'final', 'reflection'];
  const done = need.filter((k) => pf[k]).length;
  return pf.status === 'ready' ? 'Portfolio ready.' : 'Documentation ' + pct(done, need.length) + '% complete.';
}

export function openProjectForm(existing, onDone) {
  const p = existing || {};
  openForm({
    title: existing ? 'Edit project' : 'New project',
    sub: existing ? '' : 'A template fills in phases you can rename or remove.',
    values: {
      title: p.title || '', course: p.course || '', type: p.type || 'cultural', status: p.status || 'active',
      start: p.start || today(), due: p.due || '', priority: p.priority || 'medium', estHours: p.estHours || '',
      template: p.template || 'cultural', notes: p.notes || '', manualProgress: p.manualProgress ?? ''
    },
    fields: [
      { k: 'title', label: 'Project title', type: 'text', required: true, placeholder: 'e.g. Community cultural centre' },
      { k: 'course', label: 'Course', type: 'text', placeholder: 'e.g. Architectural Design Studio III' },
      { k: 'type', label: 'Project type', type: 'select', options: model.PROJECT_TYPES, when: () => !existing },
      { k: 'template', label: 'Phase template', type: 'select', options: model.PROJECT_TYPES.map((t) => ({ v: t.v, l: t.l + ' — ' + (TEMPLATES[t.v] || []).length + ' phases' })), when: () => !existing },
      { k: 'status', label: 'Status', type: 'select', options: STATUS, when: () => !!existing },
      { k: 'start', label: 'Start date', type: 'date' },
      { k: 'due', label: 'Final due date', type: 'date' },
      { k: 'priority', label: 'Priority', type: 'select', options: model.PRIORITIES },
      { k: 'estHours', label: 'Estimated total hours', type: 'number', min: 0, step: 1 },
      { k: 'manualProgress', label: 'Manual progress % (optional)', type: 'number', min: 0, max: 100, when: () => !!existing },
      { k: 'notes', label: 'Notes', type: 'textarea', rows: 3 }
    ],
    onSubmit: async (v) => {
      const isNew = !existing;
      const rec = Object.assign({}, p, {
        title: v.title, course: v.course, status: v.status || p.status || 'active', start: v.start, due: v.due,
        priority: v.priority, estHours: v.estHours == null || v.estHours === '' ? 0 : Number(v.estHours),
        notes: v.notes, type: isNew ? v.type : p.type,
        manualProgress: v.manualProgress == null || v.manualProgress === '' ? null : Number(v.manualProgress)
      });
      if (isNew) {
        rec.id = uid('prj');
        rec.createdAt = Date.now();
        await store.save('projects', rec);
        const list = TEMPLATES[v.template] || TEMPLATES.other;
        const phases = list.map((title, i) => ({ id: uid('phs'), projectId: rec.id, title, order: i, status: i === 0 ? 'doing' : 'todo' }));
        await store.saveMany('phases', phases);
        toast('Project created with ' + phases.length + ' phases');
      } else {
        await store.save('projects', rec);
        toast('Project updated');
      }
      if (onDone) onDone(rec);
      else if (isNew) go('projects', rec.id);
    }
  });
}

export function mount() {
  const view = document.getElementById('view');
  view.addEventListener('click', (ev) => {
    const pf = ev.target.closest('[data-pfilter]');
    if (pf) { store.state.filters.projects = pf.getAttribute('data-pfilter'); refresh(); return; }
    const op = ev.target.closest('[data-open-project]');
    if (op) { go('projects', op.getAttribute('data-open-project')); return; }
    if (ev.target.closest('[data-new-project]')) { openProjectForm(null); return; }
    const pt = ev.target.closest('[data-ptab]');
    if (pt) { store.state.filters.projectTab = pt.getAttribute('data-ptab'); refresh(); return; }
    const ep = ev.target.closest('[data-edit-project]');
    if (ep) { const p = store.byId('projects', ep.getAttribute('data-edit-project')); if (p) openProjectForm(p, refresh); return; }
    const sp = ev.target.closest('[data-start-project]');
    if (sp) {
      const p = store.byId('projects', sp.getAttribute('data-start-project'));
      timer.configure({ mode: 'focus', minutes: store.state.settings.focusPreset, refId: p.id, refType: 'project', label: p.title });
      timer.start(); go('focus'); return;
    }
    const dp = ev.target.closest('[data-del-project]');
    if (dp) {
      const id = dp.getAttribute('data-del-project');
      confirmSheet('Delete this project?', 'Its tasks, phases, critiques and submissions go with it. Archived projects are safer if you want the history.', 'Delete', async () => {
        await store.remove('projects', id);
        toast('Project deleted');
        go('projects');
      }, true);
      return;
    }
    const at = ev.target.closest('[data-add-task]');
    if (at) { const pid = at.getAttribute('data-add-task'); openTaskForm(null, { projectId: pid === '1' ? '' : pid }, refresh); return; }
    const atp = ev.target.closest('[data-add-task-phase]');
    if (atp) {
      const ph = store.byId('phases', atp.getAttribute('data-add-task-phase'));
      if (ph) openTaskForm(null, { projectId: ph.projectId }, refresh);
      return;
    }
    const ap = ev.target.closest('[data-add-phase]');
    if (ap) {
      const pid = ap.getAttribute('data-add-phase');
      openForm({
        title: 'New phase', values: { title: '', due: '' },
        fields: [{ k: 'title', label: 'Phase name', type: 'text', required: true }, { k: 'due', label: 'Target date', type: 'date' }],
        onSubmit: async (v) => {
          const phases = model.projectPhases(pid);
          await store.save('phases', { id: uid('phs'), projectId: pid, title: v.title, due: v.due, order: phases.length, status: 'todo' });
          toast('Phase added'); refresh();
        }
      });
      return;
    }
    const eph = ev.target.closest('[data-edit-phase]');
    if (eph) {
      const ph = store.byId('phases', eph.getAttribute('data-edit-phase'));
      if (!ph) return;
      openForm({
        title: 'Edit phase', values: { title: ph.title, due: ph.due || '', order: ph.order || 0 },
        fields: [{ k: 'title', label: 'Phase name', type: 'text', required: true }, { k: 'due', label: 'Target date', type: 'date' },
          { k: 'order', label: 'Order', type: 'number', min: 0 }],
        extra: '<button class="btn ghost danger" type="button" id="delPhase">Delete</button>',
        onSubmit: async (v) => {
          await store.save('phases', Object.assign({}, ph, { title: v.title, due: v.due, order: Number(v.order) || 0 }));
          toast('Phase updated'); refresh();
        }
      });
      const dpb = document.getElementById('delPhase');
      if (dpb) dpb.addEventListener('click', () => {
        closeSheet();
        confirmSheet('Delete phase?', 'Tasks in it stay in the project without a phase.', 'Delete', async () => {
          await store.remove('phases', ph.id, false);
          store.list('tasks').filter((t) => t.phaseId === ph.id).forEach((t) => { t.phaseId = ''; });
          toast('Phase deleted'); refresh();
        }, true);
      });
      return;
    }
    if (ev.target.closest('[data-add-sub]')) { go('submissions'); return; }
    if (ev.target.closest('[data-add-crit]')) { go('critiques'); return; }
  });
  view.addEventListener('change', (ev) => {
    const cb = ev.target.closest('[data-toggle-task]');
    if (cb) { toggleTask(cb.getAttribute('data-toggle-task')); return; }
    const ps = ev.target.closest('[data-phase-status]');
    if (ps) {
      const ph = store.byId('phases', ps.getAttribute('data-phase-status'));
      if (ph) store.save('phases', Object.assign({}, ph, { status: ps.value })).then(() => { toast('Phase: ' + ps.value); refresh(); });
    }
  });
}

export { TEMPLATES, STATUS };
