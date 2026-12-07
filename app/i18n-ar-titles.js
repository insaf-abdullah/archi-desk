/* Archi Desk — Arabic for page eyebrows, titles and subheads.
   Page titles wrap their last words in <em>, so a text-node match misses them.
   These are matched against the whole element text instead. */

export const BLOCKS = {
  'Home': 'الرئيسية',
  'Projects': 'المشاريع',
  'Tasks': 'المهام',
  'Calendar': 'التقويم',
  'Critiques': 'الملاحظات',
  'The work itself': 'العمل نفسه',
  'Everything in flight': 'كل ما هو قيد التنفيذ',
  'Deadlines, crits, everything dated': 'المواعيد والمراجعات، كل ما له تاريخ',
  'What they told you, kept': 'ما قالوه لك، محفوظ',
  'Phases, tasks, critiques and documentation live inside each project.': 'المراحل والمهام والملاحظات والتوثيق داخل كل مشروع.',
  'Estimates are yours; they get better with use.': 'التقديرات لك، وتتحسّن بالاستخدام.',
  'Submissions you create elsewhere appear here too.': 'التسليمات التي تنشئها في مكان آخر تظهر هنا أيضاً.',
  'Feedback gets lost in notebooks; this keeps the actions.': 'الملاحظات تضيع في الدفاتر؛ هنا تبقى الخطوات.',
  'Mistakes you keep repeating, written once so they stop repeating.': 'أخطاء تتكرر، تُكتب مرة واحدة لتتوقف.',
  'A short plan for today, then one tap into the first task.': 'خطة قصيرة لليوم، ثم نقرة واحدة إلى أول مهمة.'
};

const NODES = {
  'Did not': 'ما لم ينجح',
  'What worked': 'ما نجح',
  'CORRECTIONS': 'التصحيحات',
  'Corrections': 'التصحيحات',
  'Nothing recorded yet.': 'لا شيء مسجّل بعد.',
  'Semester': 'فصل دراسي',
  'high': 'عالية',
  'medium': 'متوسطة',
  'low': 'منخفضة',
  'open': 'مفتوح',
  'Deadline, crit, exam': 'تسليم أو مراجعة أو امتحان',
  'Residential design': 'تصميم سكني',
  'Commercial building': 'مبنى تجاري',
  'Cultural centre': 'مركز ثقافي',
  'Educational building': 'مبنى تعليمي',
  'Urban design': 'تصميم عمراني',
  'Landscape design': 'تصميم مناظر',
  'Interior architecture': 'عمارة داخلية',
  'Research project': 'مشروع بحثي',
  'Architectural competition': 'مسابقة معمارية',
  'First semester': 'الفصل الأول',
  'Second semester': 'الفصل الثاني',
  'Full year': 'السنة كاملة',
  'Semester': 'فصل دراسي',
  'Year': 'سنة',
  'Clear': 'واضح',
  'clear': 'واضح',
  'High': 'عالية',
  'Medium': 'متوسطة',
  'Low': 'منخفضة'
};


export function translateBlocks(root) {
  if (!root) return;
  root.querySelectorAll('h1.page-title, p.page-sub, .page-head .eyebrow, .empty, .card > h3').forEach((el) => {
    const whole = el.textContent.replace(/\s+/g, ' ').trim();
    if (BLOCKS[whole]) el.textContent = BLOCKS[whole];
  });
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const n of nodes) {
    const k = n.nodeValue.trim();
    if (NODES[k]) { n.nodeValue = n.nodeValue.replace(k, NODES[k]); continue; }
    const m = k.match(/^(\d+)\s+open$/);
    if (m) n.nodeValue = n.nodeValue.replace(k, m[1] + ' مفتوح');
  }
}
