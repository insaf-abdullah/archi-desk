/* Archi Desk — clearly-labelled demo data for a fictional student. */
import * as store from './store.js';
import { uid, today, addDays } from './ui.js';

export const DEMO_TAG = 'DEMO';

export function demoRecords() {
  const t = today();
  const out = { projects: [], phases: [], tasks: [], critiques: [], skills: [], practice: [], reading: [], events: [], goals: [], habits: [], habitLogs: [], sessions: [], submissions: [], portfolio: [], theory: [], language: [], lessons: [] };

  const p1 = { id: uid('prj'), title: 'Community Cultural Centre [DEMO]', course: 'Architectural Design Studio III', type: 'cultural', status: 'active', start: addDays(t, -24), due: addDays(t, 12), priority: 'high', estHours: 90, notes: 'Site is the old bus depot on the north edge of the city. Brief asks for a 2,000 sqm public hall, a library wing and a café.', demo: true, createdAt: Date.now() };
  const p2 = { id: uid('prj'), title: 'Housing Block Study [DEMO]', course: 'Building Technology I', type: 'residential', status: 'active', start: addDays(t, -10), due: addDays(t, 26), priority: 'medium', estHours: 40, notes: 'Section through a four-storey walk-up, drawn at 1:20 with material notes.', demo: true, createdAt: Date.now() };
  out.projects.push(p1, p2);

  const ph1 = ['Brief', 'Site analysis', 'Precedent studies', 'Concept development', 'Plans and sections', 'Model', 'Presentation'];
  ph1.forEach((title, i) => out.phases.push({ id: uid('phs'), projectId: p1.id, title, order: i, status: i < 3 ? 'done' : i === 3 ? 'doing' : 'todo', demo: true }));
  ['Brief', 'Site', 'Structure study', 'Section drawing', 'Model'].forEach((title, i) => out.phases.push({ id: uid('phs'), projectId: p2.id, title, order: i, status: i === 0 ? 'done' : i === 1 ? 'doing' : 'todo', demo: true }));

  const taskDefs = [
    ['Redraw circulation diagram after crit', p1.id, 'design', t, 90, 'high'],
    ['Test two zoning options on tracing paper', p1.id, 'design', t, 120, 'high'],
    ['Collect three cultural-centre precedents', p1.id, 'research', addDays(t, -2), 60, 'medium'],
    ['Section B–B at 1:50', p2.id, 'drawing', t, 150, 'high'],
    ['Material notes for the wall build-up', p2.id, 'theory', addDays(t, 2), 45, 'medium'],
    ['Cut model base at 1:200', p1.id, 'model', addDays(t, 3), 120, 'medium'],
    ['Twenty perspective sketches of the stair', null, 'drawing', addDays(t, 1), 40, 'low'],
    ['Read Frampton chapter 3', null, 'reading', addDays(t, 4), 60, 'low']
  ];
  taskDefs.forEach(([title, projectId, category, due, estMin, priority], i) => out.tasks.push({
    id: uid('tsk'), title: title + ' [DEMO]', projectId, category, due, estMin, priority,
    status: i > 5 ? 'done' : 'open', doneAt: i > 5 ? Date.now() - 86400000 * (i - 5) : null, demo: true, createdAt: Date.now() - 86400000 * 3
  }));

  const c1 = { id: uid('crt'), projectId: p1.id, date: addDays(t, -3), type: 'desk crit', reviewer: 'Studio tutor', general: 'The idea is there but the drawing does not argue it yet. Show the section earlier.', strengths: 'Strong site reading, good model.', weaknesses: 'Circulation between public and private is unclear.', reflection: 'I keep explaining instead of drawing.', demo: true, actions: [
    { id: uid('act'), text: 'Reorganise the circulation diagram', priority: 'high', due: addDays(t, 1), status: 'open' },
    { id: uid('act'), text: 'Put the section on the first board', priority: 'medium', due: addDays(t, 2), status: 'open' },
    { id: uid('act'), text: 'Rewrite the concept statement in three sentences', priority: 'medium', due: '', status: 'done' }
  ] };
  out.critiques.push(c1);
  out.lessons.push({ id: uid('lsn'), text: 'Always draw the section before detailing the plan. [DEMO]', date: addDays(t, -3), projectId: p1.id, demo: true });

  [['Freehand sketching', 'Drawing', 3, 4], ['Sections', 'Technical drawing', 2, 4], ['SketchUp', 'Digital tools', 3, 4], ['Rhino', 'Digital tools', 1, 3]].forEach(([title, category, level, target]) => {
    out.skills.push({ id: uid('skl'), title: title + ' [DEMO]', category, level, target, priority: level < 2 ? 'high' : 'medium', demo: true });
  });
  const sk = out.skills;
  [0, 1, 2, 3, 5, 6, 8].forEach((d) => out.practice.push({ id: uid('prc'), skillId: sk[0].id, minutes: 30, date: addDays(t, -d), note: 'Perspective warm-up', demo: true }));
  out.practice.push({ id: uid('prc'), skillId: sk[1].id, minutes: 60, date: addDays(t, -1), note: 'Section through stair', demo: true });

  out.reading.push(
    { id: uid('rdg'), title: 'Towards a New Architecture [DEMO]', author: 'Le Corbusier', kind: 'book', status: 'reading', url: '', estMin: 240, rating: 0, insights: 'The promenade architecturale still holds up.', addedAt: Date.now(), demo: true },
    { id: uid('rdg'), title: 'The Architecture of the City [DEMO]', author: 'Aldo Rossi', kind: 'book', status: 'to-read', estMin: 300, demo: true }
  );

  out.events.push(
    { id: uid('evt'), title: 'Studio review — schematic design [DEMO]', type: 'critique', date: addDays(t, 6), time: '10:00', projectId: p1.id, demo: true },
    { id: uid('evt'), title: 'Technology lecture [DEMO]', type: 'lecture', date: addDays(t, 1), time: '09:00', projectId: p2.id, repeat: 'weekly', demo: true }
  );
  out.submissions.push({
    id: uid('sub'), title: 'Schematic design set [DEMO]', projectId: p1.id, course: 'Studio III', due: addDays(t, 12), format: 'Digital', status: 'open',
    checklist: ['Site plan', 'Floor plans', 'Sections', 'Concept diagrams', 'Physical model'].map((text, i) => ({ text, done: i < 2 })), demo: true, createdAt: Date.now()
  });
  out.portfolio.push({ id: uid('pfl'), projectId: p1.id, status: 'in-progress', brief: 'Public hall, library wing, café on a former bus depot.', concept: 'A covered street through the block.', images: [], demo: true });

  out.goals.push(
    { id: uid('gol'), title: 'Sketchbook pages [DEMO]', category: 'Drawing', target: 20, current: 12, unit: 'pages', period: t.slice(0, 7), status: 'open', demo: true },
    { id: uid('gol'), title: 'Rhino tutorials [DEMO]', category: 'Software', target: 8, current: 3, unit: 'sessions', period: t.slice(0, 7), status: 'open', demo: true },
    { id: uid('gol'), title: 'Read two books [DEMO]', category: 'Reading', target: 2, current: 1, unit: 'books', period: t.slice(0, 7), status: 'open', demo: true }
  );
  const h1 = { id: uid('hab'), title: '20 minutes of sketching [DEMO]', schedule: 'daily', demo: true };
  const h2 = { id: uid('hab'), title: 'Review the week plan [DEMO]', schedule: 'weekly', demo: true };
  out.habits.push(h1, h2);
  [0, 1, 2, 4, 5].forEach((d) => out.habitLogs.push({ id: uid('hlg'), habitId: h1.id, date: addDays(t, -d), demo: true }));

  [0, 1, 2, 3, 4, 5, 6].forEach((d) => out.sessions.push({ id: uid('ses'), start: Date.now() - d * 86400000 - 3 * 3600000, end: Date.now() - d * 86400000 - 2 * 3600000, minutes: 45 + d * 5, planned: 50, kind: 'focus', refType: 'project', refId: p1.id, label: 'Studio work', demo: true }));

  out.theory.push(
    { id: uid('thr'), title: 'Modernism and the plan [DEMO]', area: 'history', status: 'studying', source: 'Frampton, chapter 3', demo: true },
    { id: uid('thr'), title: 'Concrete: thermal mass and detailing [DEMO]', area: 'technology', status: 'to-read', source: 'Course reader', demo: true }
  );
  out.language.push({ id: uid('lng'), lang: 'English', type: 'vocabulary', minutes: 25, words: 12, date: addDays(t, -1), demo: true });
  return out;
}

export async function loadDemo() {
  const recs = demoRecords();
  for (const [table, rows] of Object.entries(recs)) {
    if (rows.length) await store.saveMany(table, rows);
  }
  await store.setSettings({ demoLoaded: true });
}

export async function removeDemo() {
  for (const table of ['projects', 'phases', 'tasks', 'critiques', 'skills', 'practice', 'reading', 'events', 'goals', 'habits', 'habitLogs', 'sessions', 'submissions', 'portfolio', 'theory', 'language', 'lessons']) {
    const rows = store.list(table).filter((r) => r.demo);
    for (const r of rows) await store.remove(table, r.id, false);
  }
  await store.setSettings({ demoLoaded: false });
}
