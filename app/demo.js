/* Archi Desk — clearly-labelled demo data for a fictional student. */
import * as store from './store.js';
import { uid, today, addDays } from './ui.js';

export const DEMO_TAG = 'DEMO';


/* Arabic demo content, so the sample reads like a student's own desk */
const AR = {
 "Community Cultural Centre": "بيت على حافة الوادي",
 "House on the Edge of the Valley": "بيت على حافة الوادي",
 "House on the Edge of the Valley — submission set": "بيت على حافة الوادي — طقم التسليم",
 "Housing Block Study": "دراسة كتلة سكنية",
 "Architectural Design Studio III": "استوديو التصميم المعماري ١",
 "Building Technology I": "تقنيات البناء ١",
 "Redraw circulation diagram after crit": "إعادة رسم مخطط الحركة بعد النقد",
 "Test two zoning options on tracing paper": "اختبار بديلين لتقسيم المناطق على ورق شفاف",
 "Collect three cultural-centre precedents": "جمع ثلاثة أمثلة لبيوت على حافة وادٍ",
 "Section B–B at 1:50": "مقطع ب–ب بمقياس ١:٥٠",
 "Material notes for the wall build-up": "ملاحظات مواد لتركيب الجدار",
 "Cut model base at 1:200": "قطع قاعدة المجسّم بمقياس ١:٢٠٠",
 "Twenty perspective sketches of the stair": "عشرون رسمًا منظوريًا للسلّم",
 "Read Frampton chapter 3": "قراءة الفصل الثالث من فرامبتون",
 "Towards a New Architecture": "نحو عمارة جديدة",
 "The Architecture of the City": "عمارة المدينة",
 "Studio review — schematic design": "مراجعة الاستوديو — التصميم المبدئي",
 "Technology lecture": "محاضرة تقنيات",
 "Schematic design set": "طقم التصميم المبدئي",
 "Sketchbook pages": "صفحات كراسة الرسم",
 "Rhino tutorials": "دروس راينو",
 "Read two books": "قراءة كتابين",
 "20 minutes of sketching": "٢٠ دقيقة رسم",
 "Review the week plan": "مراجعة خطة الأسبوع",
 "Modernism and the plan": "الحداثة والمسقط",
 "Concrete: thermal mass and detailing": "الخرسانة: الكتلة الحرارية والتفاصيل",
 "Freehand sketching": "الرسم الحر",
 "Sections": "المقاطع",
 "SketchUp": "سكتش أب",
 "Rhino": "راينو",
 "Always draw the section before detailing the plan.": "ارسم المقطع دائمًا قبل تفصيل المسقط.",
 "Site is the old bus depot on the north edge of the city. Brief asks for a 2,000 sqm public hall, a library wing and a café.": "الموقع على الحافة الجنوبية للوادي، ينزل مترين على طوله. البرنامج يطلب ثلاث غرف نوم، ومرسمًا صغيرًا، وتراسًا يطل على الوادي.",
 "Section through a four-storey walk-up, drawn at 1:20 with material notes.": "مقطع في عمارة سكنية بأربعة أدوار، مرسوم بمقياس ١:٢٠ مع ملاحظات المواد.",
 "The promenade architecturale still holds up.": "المسار المعماري ما زال صالحًا.",
 "The idea is there but the drawing does not argue it yet. Show the section earlier.": "الفكرة موجودة لكن الرسم لم يحاجّ عنها بعد. اعرض المقطع أبكر.",
 "Strong site reading, good model.": "قراءة قوية للموقع، ومجسّم جيد.",
 "Circulation between public and private is unclear.": "الحركة بين العام والخاص غير واضحة.",
 "I keep explaining instead of drawing.": "أظل أشرح بدلًا من أن أرسم.",
 "Put the section on the first board": "ضع المقطع في اللوحة الأولى",
 "Rewrite the concept statement in three sentences": "أعد كتابة بيان الفكرة في ثلاث جمل",
 "Perspective warm-up": "تمرين منظوري",
 "Section through stair": "مقطع في السلّم",
 "Studio III": "استوديو ١",
 "Studio I": "استوديو ١",
 "Studio tutor": "مدرّس الاستوديو",
 "Brief": "البرنامج",
 "Site analysis": "تحليل الموقع",
 "Precedent studies": "دراسة أمثلة سابقة",
 "Concept development": "تطوير الفكرة",
 "Plans and sections": "المساقط والمقاطع",
 "Model": "المجسّم",
 "Presentation": "العرض",
 "Site": "الموقع",
 "Structure study": "دراسة الإنشاء",
 "Section drawing": "رسم المقطع",
 "Precedent research": "بحث الأمثلة",
 "Site visit": "زيارة الموقع",
 "Case study": "دراسة حالة"
};

function localize(recs) {
  if (store.state.settings.lang !== 'ar') return recs;
  const map = (v) => {
    if (typeof v !== 'string') return v;
    const demo = v.endsWith(' [DEMO]');
    const base = demo ? v.slice(0, -7) : v;
    const out = AR[base] || base;
    return demo ? out + ' [تجريبي]' : out;
  };
  for (const rows of Object.values(recs)) {
    for (const r of rows) {
      ['title', 'notes', 'course', 'author', 'insights', 'text', 'source', 'general', 'strengths', 'weaknesses', 'reflection', 'note', 'reviewer'].forEach((k) => {
        if (typeof r[k] === 'string') r[k] = map(r[k]);
      });
      if (Array.isArray(r.actions)) r.actions.forEach((a) => { if (a && typeof a.text === 'string') a.text = map(a.text); });
    }
  }
  return recs;
}

export function demoRecords() {
  const t = today();
  const out = { projects: [], phases: [], tasks: [], critiques: [], skills: [], practice: [], reading: [], events: [], goals: [], habits: [], habitLogs: [], sessions: [], submissions: [], portfolio: [], theory: [], language: [], lessons: [] };

  const p1 = { id: uid('prj'), title: 'House on the Edge of the Valley [DEMO]', course: 'Architectural Design Studio I', type: 'residential', status: 'active', start: addDays(t, -24), due: addDays(t, 9), priority: 'high', estHours: 90, notes: 'The site sits on the south rim of the valley, falling two metres across its length. The brief asks for three bedrooms, a small studio and a terrace that looks into the valley.', demo: true, createdAt: Date.now() };
  const p2 = { id: uid('prj'), title: 'Housing Block Study [DEMO]', course: 'Building Technology I', type: 'residential', status: 'active', start: addDays(t, -10), due: addDays(t, 26), priority: 'medium', estHours: 40, notes: 'Section through a four-storey walk-up, drawn at 1:20 with material notes.', demo: true, createdAt: Date.now() };
  out.projects.push(p1, p2);

  const ph1 = ['Brief', 'Site analysis', 'Precedent studies', 'Concept development', 'Plans and sections', 'Model', 'Presentation'];
  ph1.forEach((title, i) => out.phases.push({ id: uid('phs'), projectId: p1.id, title, order: i, status: i < 3 ? 'done' : i === 3 ? 'doing' : 'todo', demo: true }));
  ['Brief', 'Site', 'Structure study', 'Section drawing', 'Model'].forEach((title, i) => out.phases.push({ id: uid('phs'), projectId: p2.id, title, order: i, status: i === 0 ? 'done' : i === 1 ? 'doing' : 'todo', demo: true }));

  const taskDefs = [
    ['Redraw circulation diagram after crit', p1.id, 'design', t, 90, 'high'],
    ['Test two zoning options on tracing paper', p1.id, 'design', t, 120, 'high'],
    ['Collect three houses on a valley edge', p1.id, 'research', addDays(t, -2), 60, 'medium'],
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
    { id: uid('evt'), title: 'Studio review — schematic design [DEMO]', type: 'critique', date: addDays(t, 12), time: '10:00', projectId: p1.id, demo: true },
    { id: uid('evt'), title: 'Technology lecture [DEMO]', type: 'lecture', date: addDays(t, 1), time: '09:00', projectId: p2.id, repeat: 'weekly', demo: true }
  );
  out.submissions.push({
    id: uid('sub'), title: 'House on the Edge of the Valley — submission set [DEMO]', projectId: p1.id, course: 'Studio I', due: addDays(t, 9), format: 'Digital', status: 'open',
    checklist: ['Site plan', 'Floor plans', 'Sections', 'Concept diagrams', 'Physical model'].map((text, i) => ({ text, done: i < 2 })), demo: true, createdAt: Date.now()
  });
  out.portfolio.push({ id: uid('pfl'), projectId: p1.id, status: 'in-progress', brief: 'A house for a family of four on the south rim of the valley.', concept: 'One long roof that follows the slope, with the living rooms held on the valley edge.', images: [], demo: true });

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
  return localize(out);
}

export async function loadDemo() {
  const recs = demoRecords();
  for (const [table, rows] of Object.entries(recs)) {
    if (rows.length) await store.saveMany(table, rows);
  }
  const cur = store.state.settings || {};
  const patch = { demoLoaded: true };
  if (!cur.level) patch.level = cur.lang === 'ar' ? 'السنة الأولى' : 'First year';
  if (!cur.academicYear) patch.academicYear = '2026–27';
  await store.setSettings(patch);
}

export async function removeDemo() {
  for (const table of ['projects', 'phases', 'tasks', 'critiques', 'skills', 'practice', 'reading', 'events', 'goals', 'habits', 'habitLogs', 'sessions', 'submissions', 'portfolio', 'theory', 'language', 'lessons']) {
    const rows = store.list(table).filter((r) => r.demo);
    for (const r of rows) await store.remove(table, r.id, false);
  }
  await store.setSettings({ demoLoaded: false });
}
