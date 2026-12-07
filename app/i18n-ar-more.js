/* Archi Desk — Arabic for the strings that live outside the page body:
   toasts, sheets and dialogs, form labels, placeholders, select options,
   weekdays and months, and the small dynamic counters.
   Same idea as the other two dictionaries: exact match on a trimmed text node,
   so anything not listed simply stays English instead of breaking. */

export const MORE = {
  /* ---- weekdays and months ---- */
  'Monday': 'الاثنين', 'Tuesday': 'الثلاثاء', 'Wednesday': 'الأربعاء', 'Thursday': 'الخميس',
  'Friday': 'الجمعة', 'Saturday': 'السبت', 'Sunday': 'الأحد',
  'Mon': 'الاثنين', 'Tue': 'الثلاثاء', 'Wed': 'الأربعاء', 'Thu': 'الخميس', 'Fri': 'الجمعة', 'Sat': 'السبت', 'Sun': 'الأحد',
  'January': 'يناير', 'February': 'فبراير', 'March': 'مارس', 'April': 'أبريل', 'May': 'مايو', 'June': 'يونيو',
  'July': 'يوليو', 'August': 'أغسطس', 'September': 'سبتمبر', 'October': 'أكتوبر', 'November': 'نوفمبر', 'December': 'ديسمبر',
  'Jan': 'يناير', 'Feb': 'فبراير', 'Mar': 'مارس', 'Apr': 'أبريل', 'Jun': 'يونيو', 'Jul': 'يوليو',
  'Aug': 'أغسطس', 'Sep': 'سبتمبر', 'Oct': 'أكتوبر', 'Nov': 'نوفمبر', 'Dec': 'ديسمبر',
  'Today': 'اليوم', 'Yesterday': 'أمس', 'Tomorrow': 'غدًا', 'just now': 'الآن',
  'unknown date': 'تاريخ غير معروف',
  'Previous month': 'الشهر السابق', 'Next month': 'الشهر التالي',

  /* ---- toasts and status lines ---- */
  'Task added': 'أُضيفت المهمة',
  'Task updated': 'حُدّثت المهمة',
  'Task deleted': 'حُذفت المهمة',
  'Task done': 'أُنجزت المهمة',
  'Task done · project': 'أُنجزت المهمة · المشروع',
  'Deleted': 'محذوف',
  'Event added': 'أُضيف الموعد',
  'Event updated': 'حُدّث الموعد',
  'Project created with': 'أُنشئ المشروع مع',
  'Project reactivated': 'أُعيد تنشيط المشروع',
  'Portfolio ready.': 'البورتفوليو جاهز.',
  'Start a focus block': 'ابدأ فترة تركيز',
  'Block complete. Take the break.': 'انتهت الفترة. خذ استراحة.',
  'A focus block finished while you were away. It is logged.': 'انتهت فترة تركيز أثناء غيابك، وسُجّلت.',
  'already present.': 'موجود بالفعل.',
  'is required': 'مطلوب',
  'no estimate': 'بلا تقدير',
  'no streak': 'لا سلسلة',
  'no streak yet': 'لا سلسلة بعد',
  'Work days:': 'أيام العمل:',
  'Demo student': 'طالب تجريبي',

  /* ---- form labels, buttons, sheet titles ---- */
  'New task': 'مهمة جديدة',
  'New event': 'موعد جديد',
  'Edit task': 'تعديل المهمة',
  'Edit event': 'تعديل الموعد',
  'Search tasks': 'ابحث في المهام',
  'Reactivate': 'أعد التنشيط',
  'Repeats': 'التكرار',
  'Type': 'النوع',
  'Time': 'الوقت',
  'Due': 'الاستحقاق',
  'Review': 'المراجعة',
  'Draft': 'مسودة',
  'Phase status': 'حالة المرحلة',
  'Start focus': 'ابدأ التركيز',
  'Start focus on this task': 'ابدأ التركيز على هذه المهمة',
  'Record what was said, then the changes it asks for as separate items.': 'سجّل ما قيل، ثم التغييرات المطلوبة كعناصر منفصلة.',
  'Every week': 'كل أسبوع',
  'Every two weeks': 'كل أسبوعين',
  'Every month': 'كل شهر',
  'Does not repeat': 'لا يتكرر',
  'Personal': 'شخصي',
  'Personal task': 'مهمة شخصية',
  'Other': 'أخرى',
  'General': 'عام',
  'Admin': 'إداري',
  'Question': 'سؤال',
  'Academic meeting': 'اجتماع أكاديمي',
  'Project milestone': 'محطة مشروع',
  'Skill practice': 'تدريب مهارة',
  'Workshop': 'ورشة',
  'Lecture': 'محاضرة',
  'Examination': 'فحص',
  'Final submission': 'التسليم النهائي',
  'Final paper': 'الورقة النهائية',

  /* ---- project phases and studio vocabulary ---- */
  'Brief': 'الموجز',
  'Brief analysis': 'تحليل الموجز',
  'Case studies': 'دراسات حالة',
  'Site & context': 'الموقع والسياق',
  'Site study': 'دراسة الموقع',
  'Site survey': 'مسح الموقع',
  'Site measure': 'قياس الموقع',
  'Site plan': 'مخطط الموقع',
  'Precedents': 'أمثلة سابقة',
  'Concept': 'الفكرة',
  'Schematic design': 'التصميم المبدئي',
  'Design development': 'تطوير التصميم',
  'Program': 'البرنامج',
  'Programming': 'البرمجة',
  'Zoning': 'تقسيم المناطق',
  'Circulation': 'الحركة',
  'Masterplan': 'المخطط العام',
  'Plans': 'المساقط',
  'Sections & elevations': 'المقاطع والواجهات',
  'Facade': 'الواجهة',
  'Detail drawings': 'رسومات تفصيلية',
  'Technical drawings': 'رسومات تقنية',
  'Model': 'المجسّم',
  'Model making': 'صناعة المجسّم',
  'Visualization': 'الإظهار',
  'Boards': 'اللوحات',
  'Layout': 'التوزيع',
  'Documentation': 'التوثيق',
  'Phasing': 'المراحل التنفيذية',
  'Strategy': 'الاستراتيجية',
  'Method': 'المنهج',
  'Findings': 'النتائج',
  'Analysis': 'تحليل',
  'Design work': 'عمل التصميم',
  'Data collection': 'جمع البيانات',
  'Literature': 'الأدبيات',
  'The lesson': 'الدرس',
  'Lesson learned': 'الدرس المستفاد',
  'desk crit': 'نقد مكتبي',
  'Competition brief': 'موجز مسابقة',

  /* ---- workload words ---- */
  'Critical': 'حرج',
  'Heavy': 'ثقيل',
  'Moderate': 'متوسط',
  'Manageable': 'معقول',
  'Calm': 'هادئ',
  '1 · Beginner': '1 · مبتدئ',
  '2 · Basic': '2 · أساسي',
  '3 · Intermediate': '3 · متوسط',
  '4 · Advanced': '4 · متقدم',
  '5 · Professional': '5 · محترف',

  /* ---- empty states and explanations ---- */
  'A template fills in phases you can rename or remove.': 'قالب يملأ المراحل، ويمكنك تسميتها أو حذفها.',
  'No estimated hours on open tasks yet. Add time estimates and this becomes useful.': 'لا ساعات تقديرية على المهام المفتوحة بعد. أضف تقديرات ليصبح هذا مفيدًا.',
  'Nothing archived yet. Mark a project complete and it lands here with its history.': 'لا شيء في الأرشيف بعد. أنهِ مشروعًا فيصل إلى هنا بتاريخه.',
  'No critiques recorded. Add the last one you remember — the corrections are the useful part.': 'لا ملاحظات مسجّلة. أضف آخر ما تتذكره، فالتصحيحات هي المفيد.',
  'No topics yet. Add what your history or technology course actually asks for.': 'لا موضوعات بعد. أضف ما يطلبه مقرر التاريخ أو التقنية فعلًا.',
  'Streaks count days, not perfection. A missed day does not erase the record.': 'السلسلة تعدّ الأيام لا الكمال. يوم فائت لا يمحو السجل.',
  'Tasks in it stay in the project without a phase.': 'المهام فيه تبقى في المشروع بلا مرحلة.',
  'It is removed from the project and the calendar. This cannot be undone.': 'سيُحذف من المشروع والتقويم. لا يمكن التراجع.',
  'Its tasks, phases, critiques and submissions go with it. Archived projects are safer if you want the history.': 'ستُحذف معه مهامه ومراحله وملاحظاته وتسليماته. أرشفته أأمن إذا أردت التاريخ.',
  'Every project, task, critique, session and setting on this device is erased. Export a backup first if you might want it back.': 'سيُمحى كل مشروع ومهمة وملاحظة وجلسة وإعداد على هذا الجهاز. صدّر نسخة احتياطية أولًا إن أردت استعادتها.',

  /* ---- placeholders ---- */
  'e.g. 10 perspective sketches of the stair': 'مثال: 10 اسكتشات منظورية للسلم',
  'e.g. 12 sketchbook pages': 'مثال: 12 صفحة سكتش',
  'e.g. 20 minutes of sketching': 'مثال: 20 دقيقة رسم',
  'e.g. Architectural Design Studio III': 'مثال: استوديو التصميم المعماري 3',
  'e.g. Community cultural centre': 'مثال: مركز ثقافي مجتمعي',
  'e.g. Final boards': 'مثال: اللوحات النهائية',
  'e.g. Studio review, week 9': 'مثال: مراجعة الاستوديو، الأسبوع 9',
  'e.g. Year 2': 'مثال: السنة الثانية',
  'B.Arch': 'بكالوريوس عمارة'
};


/* ---- batch 2: the module sweep leftovers ---- */
Object.assign(MORE, {
  'Add a task': 'أضف مهمة',
  'Countdown': 'العدّ التنازلي',
  'Coming up': 'قادم',
  'An estimate from your own task hours, not a prediction.': 'تقدير من ساعاتك أنت، لا تنبؤ.',
  'Recent practice': 'تدريب حديث',
  'Finish': 'أنهِ',
  'Habits': 'العادات', 'HABITS': 'العادات',
  'Monthly goals': 'أهداف الشهر', 'MONTHLY GOALS': 'أهداف الشهر',
  'Optional and fully yours. Off by default; nothing about it is shared.': 'اختيارية وملكك وحدك. مغلقة افتراضيًا، ولا يُشارك منها شيء.',
  'Blocks today': 'فترات اليوم', 'BLOCKS TODAY': 'فترات اليوم',
  'Last 7 days': 'آخر 7 أيام',
  'Link to a task or project': 'اربطها بمهمة أو مشروع',
  'Open tasks': 'مهام مفتوحة',
  'Average project': 'متوسط المشاريع', 'AVERAGE PROJECT': 'متوسط المشاريع',
  'Corrections closed': 'تصحيحات مغلقة', 'CORRECTIONS CLOSED': 'تصحيحات مغلقة',
  'Focus this month': 'تركيز هذا الشهر', 'FOCUS THIS MONTH': 'تركيز هذا الشهر',
  'Texts finished': 'نصوص منتهية', 'TEXTS FINISHED': 'نصوص منتهية',
  'Focus logged': 'تركيز مسجّل', 'FOCUS LOGGED': 'تركيز مسجّل',
  'Goals met': 'أهداف تحققت', 'GOALS MET': 'أهداف تحققت',
  'Goals': 'الأهداف', 'GOALS': 'الأهداف',
  'No reviews yet.': 'لا مراجعات بعد.',
  'Portfolio readiness': 'جاهزية البورتفوليو',
  'Six questions, five minutes, once a month. It is the only thing that turns numbers into decisions.': 'ستة أسئلة، خمس دقائق، مرة في الشهر. هي وحدها ما يحوّل الأرقام إلى قرارات.',
  'Write review': 'اكتب مراجعة',
  'Add checklist item': 'أضف عنصرًا للقائمة',
  'Mark submitted': 'سجّل التسليم',
  'Document': 'وثّق',
  'A plain summary you can copy into a portfolio or a review meeting.': 'ملخّص بسيط تنسخه إلى البورتفوليو أو اجتماع مراجعة.',
  "Build this year's report": 'أنشئ تقرير هذا العام',
  'Course reader': 'قارئ المقرر',
  'change': 'تغيير',
  'Backup & restore': 'النسخ والاستعادة',
  'Dark': 'داكن',
  'Light': 'فاتح',
  'Data': 'البيانات',
  'Working rhythm': 'إيقاع العمل',
  'Focus block (min)': 'فترة التركيز (دقيقة)',
  'Short break (min)': 'الاستراحة القصيرة (دقيقة)',
  'Everything is stored in this browser on this device. Clearing browser data, changing device or removing the app removes it. Back up regularly.': 'كل شيء محفوظ في هذا المتصفح على هذا الجهاز. مسح بيانات المتصفح أو تغيير الجهاز أو حذف التطبيق يمحوه. انسخ احتياطيًا بانتظام.',
  'Arabic switches the whole interface to RTL. Some module text is still English-only; the structure is translation-ready.': 'العربية تحوّل الواجهة كلها إلى الاتجاه من اليمين إلى اليسار. بعض نص الوحدات ما زال بالإنجليزية فقط، والبنية جاهزة للترجمة.',
  'CSV opens in Excel, Sheets or Numbers.': 'ملف CSV يفتح في Excel أو Sheets أو Numbers.',
  'Focus sessions': 'جلسات التركيز',
  'Merge adds what is missing and keeps what you have. Replace overwrites matching records.': 'الدمج يضيف الناقص ويحفظ ما لديك. الاستبدال يكتب فوق السجلات المتطابقة.',
  'One JSON file with every project, task, critique, session, goal and setting.': 'ملف JSON واحد فيه كل مشروع ومهمة وملاحظة وجلسة وهدف وإعداد.',
  'Remove demo data': 'احذف البيانات التجريبية',
  'Sample data': 'بيانات تجريبية',
  'Worked': 'ما نجح',
  'Studio work': 'عمل الاستوديو'
});


/* ---- batch 3: right-to-left ordering of numbers, ratios and streaks ---- */
Object.assign(MORE, {
  '\u22121': '\u200E\u22121', '+1': '\u200E+1',
  'Every day': 'كل يوم', 'Weekdays': 'أيام الأسبوع', 'Once a week': 'مرة في الأسبوع',
  'Schedule': 'التكرار'
});


Object.assign(MORE, {
  'review': 'مراجعة',
  'overdue from earlier days \u00b7': 'متأخرة من أيام سابقة \u00b7',
  'open today': 'مفتوحة اليوم',
  'due today': 'يستحق اليوم',
  'days left': 'يوم متبقٍ',
  'days overdue': 'يوم تأخير'
});

const RULES = [
  [/^(\d+) overdue from earlier days \u00b7$/, (m) => '\u200E' + m[1] + ' متأخرة من أيام سابقة \u00b7'],
  [/^(.*) \u00b7 (\d+) open today$/, (m) => m[1] + ' \u00b7 ' + m[2] + ' مفتوحة اليوم'],
  [/^(\d+)-day streak \u00b7 (daily|weekdays|weekly)$/, (m) => '\u200E' + m[1] + ' يوم متتابع \u00b7 ' + ({ daily: 'يومي', weekdays: 'أيام الأسبوع', weekly: 'مرة أسبوعيًا' }[m[2]] || m[2])],
  [/^no streak yet \u00b7 (daily|weekdays|weekly)$/, (m) => 'لا سلسلة بعد \u00b7 ' + ({ daily: 'يومي', weekdays: 'أيام الأسبوع', weekly: 'مرة أسبوعيًا' }[m[2]] || m[2])],
  [/^(\d+)% \u00b7 (\d+)\/(\d+) tasks$/, (m) => '\u200E' + m[2] + '/' + m[3] + ' مهمة \u00b7 ' + m[1] + '\u066a'],
  [/^(\d+) tasks \u00b7 (\d+) done$/, (m) => '\u200E' + m[1] + ' مهمة \u00b7 ' + m[2] + ' منجزة'],
  [/^(\d+) \/ (\d+) phases$/, (m) => '\u200E' + m[1] + ' / ' + m[2] + ' مرحلة'],
  [/^([\d.]+)h practised$/, (m) => m[1] + ' ساعة تدريب'],
  [/^(\d+) min$/, (m) => m[1] + ' دقيقة'],
  [/^(\d+)d streak$/, (m) => m[1] + ' يوم متتابع'],
  [/^target (\d+)$/, (m) => 'الهدف ' + m[1]],
  [/^(\d+) \/ (\d+) books$/, (m) => m[1] + ' / ' + m[2] + ' كتب'],
  [/^(\d+) \/ (\d+) pages$/, (m) => m[1] + ' / ' + m[2] + ' صفحة'],
  [/^(\d+) \/ (\d+) sessions$/, (m) => m[1] + ' / ' + m[2] + ' جلسة'],
  [/^(\d+) min of (\d+)$/, (m) => m[1] + ' من ' + m[2] + ' دقيقة'],
  [/^(\d+) total$/, (m) => m[1] + ' إجمالي'],
  [/^(\d+) of (\d+) projects ready for review\.$/, (m) => m[1] + ' من ' + m[2] + ' مشروع جاهز للمراجعة.'],
  [/^(\d+)% of the checklist ready$/, (m) => m[1] + '٪ من قائمة التحقق جاهز'],
  [/^([\d.]+)h of estimated work left across (\d+) open tasks, with (\d+) deadlines in the next 14 days\..*$/, (m) => m[1] + ' ساعة عمل تقديرية متبقية على ' + m[2] + ' مهمة مفتوحة، مع ' + m[3] + ' موعد في الأسبوعين القادمين.'],
  [/^([\d.]+) MB used of about (\d+) MB available to this site\.$/, (m) => m[1] + ' م.ب مستخدمة من نحو ' + m[2] + ' م.ب متاحة لهذا الموقع.'],
  [/^([\d.]+)h of logged practice\. Hours show effort; the level is your own judgement\.$/, (m) => m[1] + ' ساعة تدريب مسجّلة. الساعات تُظهر الجهد، والمستوى تقديرك أنت.'],
  [/^(\d+)\s*d ago$/, (m) => 'قبل ' + m[1] + ' يوم'],
  [/^(\d+)\s*h ago$/, (m) => 'قبل ' + m[1] + ' ساعة'],
  [/^(\d+)\s*m ago$/, (m) => 'قبل ' + m[1] + ' دقيقة'],
  [/^(\d+)\s+days? overdue$/, (m) => 'متأخر ' + m[1] + ' يوم'],
  [/^(\d+)[- ]day streak$/, (m) => m[1] + ' يوم متتابع'],
  [/^(\d+)\s+open tasks?, with\s+(.*)$/, (m) => m[1] + ' مهمة مفتوحة، مع ' + m[2]],
  [/^(.+)\s+·\s+due\s+(.+)$/, (m) => m[1] + ' · الاستحقاق ' + m[2]],
  [/^(.+)\s+·\s+made\s+(.+)$/, (m) => m[1] + ' · أُنشئ ' + m[2]],
  [/^(.+)\s+·\s+today$/, (m) => m[1] + ' · اليوم']
];

function arText(s) {
  // a leading bidi mark must not stop a match
  const lead = (s.match(/^[\u200E\u200F]*/) || [''])[0];
  const body = s.slice(lead.length);
  const t = body.trim();
  if (!t) return null;
  if (MORE[t]) return lead + body.replace(t, MORE[t]);
  for (const [re, fn] of RULES) {
    const m = t.match(re);
    if (m) return lead + body.replace(t, fn(m));
  }
  return null;
}

export function translateMore(root) {
  if (!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const n of nodes) {
    const out = arText(n.nodeValue);
    if (out != null) { n.nodeValue = out; continue; }
    // any leftover Latin digits become Arabic-Indic, unless the line is Latin text
    const v0 = n.nodeValue;
    const par = n.parentNode && n.parentNode.nodeName;
    if (par !== 'SCRIPT' && par !== 'STYLE' && par !== 'CODE' && !/[A-Za-z]/.test(v0)) {
      const conv = v0.replace(/[0-9]/g, (d) => '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'[+d]);
      if (conv !== v0) { n.nodeValue = conv; continue; }
    }
    // numbers and ratios read left-to-right even inside an Arabic line
    const v = n.nodeValue;
    if (!v.includes('\u200E') && /^\s*[\d.]+\s*[\/\u2013-]\s*[\d.]/.test(v)) n.nodeValue = '\u200E' + v;
  }
  root.querySelectorAll('input,textarea,[aria-label],[title],select,option').forEach((el) => {
    ['placeholder', 'aria-label', 'title'].forEach((a) => {
      const v = el.getAttribute(a);
      if (!v) return;
      const out = arText(v);
      if (out != null) el.setAttribute(a, out);
    });
    if (el.tagName === 'OPTION') {
      const k = el.textContent.trim();
      if (MORE[k]) el.textContent = MORE[k];
    }
  });
}
