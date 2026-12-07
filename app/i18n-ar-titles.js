/* Archi Desk — Arabic for page eyebrows, titles, subheads, labels and counts.
   Two matching strategies, because the screens mix both shapes:
   - whole-element match for eyebrows, page titles and subheads (titles wrap words in <em>)
   - trimmed text-node match for labels, buttons, chips and empty states
   - a few numeric patterns for counted sentences ("3 items · 4h of estimated work") */

export const BLOCKS = {
  /* eyebrows */
  'Home': 'الرئيسية', 'Projects': 'المشاريع', 'Tasks': 'المهام', 'Calendar': 'التقويم', 'Critiques': 'الملاحظات',
  'Submissions': 'التسليمات', 'Reading': 'القراءة', 'Theory': 'النظري', 'Skills': 'المهارات', 'Language': 'اللغة',
  'Goals & habits': 'الأهداف والعادات', 'Portfolio': 'البورتفوليو', 'Progress': 'التقدّم', 'Archive': 'الأرشيف',
  'Backup & data': 'النسخ والبيانات', 'Settings': 'الإعدادات', 'Focus timer': 'مؤقّت التركيز',

  /* page titles */
  'The work itself': 'العمل نفسه',
  'Everything in flight': 'كل ما هو قيد التنفيذ',
  'Deadlines, crits, everything dated': 'المواعيد والمراجعات، كل ما له تاريخ',
  'What they told you, kept': 'ما قالوه لك، محفوظ',
  'Every hand-in, checked off': 'كل تسليم، مُتحقَّق منه',
  'What you read, and what it gave you': 'ما قرأته، وما أعطاك إياه',
  'History and technology, tracked': 'التاريخ والتقنية، متابَعة',
  'Practice, recorded': 'التدريب، مسجَّل',
  'Practice, not lessons': 'تدريب، لا دروس',
  'The record of the work': 'سجل العمل',
  'December, in numbers': 'ديسمبر، بالأرقام',
  'The years, kept': 'السنوات، محفوظة',
  'Nothing is in the cloud': 'لا شيء في السحابة',
  'Your workspace': 'مساحتك',
  'Time you actually worked': 'الوقت الذي عملت فيه فعلًا',

  /* subheads without counts */
  'Phases, tasks, critiques and documentation live inside each project.': 'المراحل والمهام والملاحظات والتوثيق داخل كل مشروع.',
  'Estimates are yours; they get better with use.': 'التقديرات لك، وتتحسّن بالاستخدام.',
  'Submissions you create elsewhere appear here too.': 'التسليمات التي تنشئها في مكان آخر تظهر هنا أيضًا.',
  'Feedback gets lost in notebooks; this keeps the actions.': 'الملاحظات تضيع في الدفاتر؛ هنا تبقى الخطوات.',
  'Mistakes you keep repeating, written once so they stop repeating.': 'أخطاء تتكرر، تُكتب مرة واحدة لتتوقف.',
  'A short plan for today, then one tap into the first task.': 'خطة قصيرة لليوم، ثم نقرة واحدة إلى أول مهمة.',
  'Checklists are yours; nothing is assumed.': 'قوائم التحقق لك؛ لا شيء مفترض.',
  'Titles and notes only — no files are uploaded.': 'عناوين وملاحظات فقط — لا تُرفع ملفات.',
  'Your own reading list for the theory courses.': 'قائمة قراءتك لمقررات النظري.',
  'Hours show effort; the level is your own judgement.': 'الساعات تُظهر الجهد؛ والمستوى تقديرك أنت.',
  'This tracks practice; it does not teach.': 'هذا يتتبّع التدريب؛ ولا يعلّم.',
  'Habits build the days; goals measure the month.': 'العادات تبني الأيام؛ والأهداف تقيس الشهر.',
  'Documentation lives here, not a portfolio website.': 'التوثيق هنا، وليس موقع بورتفوليو.',
  'Images stay in this browser.': 'الصور تبقى في هذا المتصفح.',
  'Everything below is counted from records you made. No scores, no comparisons.': 'كل ما بالأسفل محسوب من سجلاتك. لا درجات ولا مقارنات.',
  'Finished and archived projects, with the record that goes with them.': 'مشاريع منتهية ومؤرشفة، مع سجلها.',
  'Nothing here is deleted until you delete it.': 'لا شيء هنا يُحذف حتى تحذفه أنت.',
  'There is no server and no account.': 'لا خادم ولا حساب.',
  'This file is your only copy if the browser data goes.': 'هذا الملف نسختك الوحيدة إن ضاعت بيانات المتصفح.',
  'All of it is local. Change anything here and it applies immediately.': 'كل شيء محلي. أي تغيير هنا يُطبَّق فورًا.',
  'A block counts when it is completed or stopped, never before.': 'الجلسة تُحسب عند إكمالها أو إيقافها، لا قبل ذلك.',

  /* cards and section heads */
  'Monthly goals': 'أهداف الشهر',
  'Habits': 'العادات',
  'Lessons learned': 'دروس مستفادة',
  'Monthly review': 'مراجعة الشهر',
  'Reading list': 'قائمة القراءة',
  'Submissions list': 'قائمة التسليمات',
  'Practice log': 'سجل التدريب',
  'Today': 'اليوم',
  'Spend less time deciding. More time drawing.': 'وقت أقل في التردد. وقت أكثر في الرسم.',
  'A private workspace for architecture school: projects and phases, critiques, deadlines, skills, focus and progress. Everything stays on this device.': 'مساحة خاصة لدراسة العمارة: مشاريع ومراحل، ملاحظات ومواعيد، مهارات وتركيز وتقدّم. كل شيء يبقى على هذا الجهاز.',
  'This month': 'هذا الشهر',
  'Everything below is counted from records you made. No scores, no comparisons, no invented averages.': 'كل ما بالأسفل محسوب من سجلاتك. لا درجات، لا مقارنات، لا متوسطات مخترعة.',
  'There is no server and no account. This file is your only copy if the browser data goes.': 'لا خادم ولا حساب. هذا الملف نسختك الوحيدة إن ضاعت بيانات المتصفح.',
  'Finished and archived projects, with the record that goes with them. Nothing here is deleted.': 'مشاريع منتهية ومؤرشفة مع سجلها. لا شيء هنا يُحذف تلقائيًا.',
  'Documentation lives here, not a portfolio website. Images stay in this browser; they count against its storage.': 'التوثيق هنا، وليس موقع بورتفوليو. الصور تبقى في هذا المتصفح وتُحسب على مساحته.',
  'One JSON file with every project, task, critique, session, goal and setting.': 'ملف JSON واحد فيه كل مشروع ومهمة وملاحظة وجلسة وهدف وإعداد.',
  'Merge adds what is missing and keeps what you have. Replace overwrites matching records.': 'الدمج يضيف الناقص ويحفظ ما لديك. الاستبدال يكتب فوق السجلات المتطابقة.',
  'CSV opens in Excel, Sheets or Numbers.': 'CSV يُفتح في إكسل أو Google Sheets أو Numbers.'
};


const NODES = {
  /* shared */
  'Did not': 'ما لم ينجح', 'What worked': 'ما نجح', 'CORRECTIONS': 'التصحيحات', 'Corrections': 'التصحيحات',
  'Nothing recorded yet.': 'لا شيء مسجّل بعد.', 'open': 'مفتوح', 'clear': 'واضح', 'Clear': 'واضح',
  'High': 'عالية', 'Medium': 'متوسطة', 'Low': 'منخفضة', 'high': 'عالية', 'medium': 'متوسطة', 'low': 'منخفضة',
  'Semester': 'فصل دراسي', 'Year': 'سنة', 'Trimester': 'ثلاثي', 'Quarter': 'ربع سنوي', 'Yearly': 'سنوي',
  'Deadline, crit, exam': 'تسليم أو مراجعة أو امتحان', 'Critique': 'مراجعة',
  'Optional': 'اختياري', 'Notes': 'ملاحظات', 'Date': 'التاريخ', 'Status': 'الحالة', 'Title': 'العنوان',
  'Course': 'المقرر', 'Project': 'المشروع', 'Category': 'التصنيف', 'Minutes': 'دقائق', 'Item': 'العنصر',

  /* project types */
  'Residential design': 'تصميم سكني', 'Commercial building': 'مبنى تجاري', 'Cultural centre': 'مركز ثقافي',
  'Educational building': 'مبنى تعليمي', 'Urban design': 'تصميم عمراني', 'Landscape design': 'تصميم مناظر',
  'Interior architecture': 'عمارة داخلية', 'Research project': 'مشروع بحثي',
  'Architectural competition': 'مسابقة معمارية',

  /* submissions */
  'New submission': 'تسليم جديد', 'Edit submission': 'تعديل التسليم',
  'No submissions yet. Add the next hand-in and its checklist.': 'لا تسليمات بعد. أضف التسليم القادم وقائمة تحققه.',
  'Marked submitted': 'تم تعليمه كمُسلَّم', 'Submission added': 'أُضيف التسليم', 'Submission updated': 'حُدّث التسليم',
  'Open': 'مفتوح', 'Submitted': 'مُسلَّم', 'In progress': 'قيد العمل', 'Overdue': 'متأخر', 'Done': 'منجز',
  'Checklist template': 'قالب قائمة التحقق', 'Checklist item': 'عنصر قائمة التحقق',
  'Requirements and notes': 'المتطلبات والملاحظات', 'Deadline': 'الموعد النهائي',
  'Physical model': 'مجسم مادي', 'Digital submission': 'تسليم رقمي', 'Printed boards': 'لوحات مطبوعة',
  'PDF export': 'ملف PDF', 'Mixed': 'مختلط', 'Custom': 'مخصص', 'Empty — I will write my own': 'فارغ — سأكتب قائمتي',
  'Mark done': 'أنجزت', 'Area': 'المساحة',

  /* goals and habits */
  'Set a goal': 'حدّد هدفًا', 'New goal': 'هدف جديد', 'Edit goal': 'تعديل الهدف',
  'Add a habit': 'أضف عادة', 'New habit': 'عادة جديدة', 'Edit habit': 'تعديل العادة',
  'Goal': 'الهدف', 'Habit': 'عادة', 'Target': 'المستهدف', 'Unit': 'الوحدة', 'Already done': 'منجز سابقًا',
  'Schedule': 'التكرار', 'Every day': 'كل يوم', 'Weekdays': 'أيام العمل', 'Once a week': 'مرة أسبوعيًا',
  'Why it matters': 'لماذا تهم', 'Mark': 'تعليم', 'Turn on': 'تشغيل', 'Turn off': 'إيقاف',
  'No goals for this month yet.': 'لا أهداف لهذا الشهر بعد.',
  'No habits yet. Two or three is plenty to start.': 'لا عادات بعد. اثنتان أو ثلاث تكفي للبداية.',
  'Goal added': 'أُضيف الهدف', 'Goal updated': 'حُدّث الهدف', 'Habit added': 'أُضيفت العادة', 'Habit updated': 'حُدّثت العادة',
  'Personal routine': 'روتين شخصي', 'Prayer': 'الصلاة', 'Wellbeing': 'العافية', 'Academic project': 'مشروع دراسي',
  'Language': 'اللغة', 'Reading': 'القراءة', 'Drawing': 'الرسم', 'Research': 'البحث',
  'Prayer times': 'أوقات الصلاة', 'Fajr': 'الفجر', 'Dhuhr': 'الظهر', 'Asr': 'العصر', 'Maghrib': 'المغرب', 'Isha': 'العشاء',
  'Times saved': 'حُفظت الأوقات',
  'Only used to order your day. Nothing is sent anywhere.': 'تُستخدم لترتيب يومك فقط. لا يُرسل شيء إلى أي مكان.',

  /* skills */
  'Add a skill': 'أضف مهارة', 'New skill': 'مهارة جديدة', 'Edit skill': 'تعديل المهارة',
  'Log practice': 'سجّل تدريبًا', 'Skill': 'المهارة', 'Current level': 'المستوى الحالي', 'Target level': 'المستوى المستهدف',
  'Personal priority': 'الأولوية الشخصية', 'What you did': 'ما فعلته', 'Practice logged': 'سُجّل التدريب',
  'No skills yet. Add the ones your studio actually asks for.': 'لا مهارات بعد. أضف ما يطلبه الاستوديو منك فعلًا.',
  'Skill added': 'أُضيفت المهارة', 'Skill updated': 'حُدّثت المهارة', 'No practice logged yet.': 'لا تدريب مسجّل بعد.',
  'Design skills': 'مهارات التصميم', 'Digital tools': 'أدوات رقمية', 'Technical drawing': 'رسم تقني',
  'Presentation': 'العرض', 'Modeling': 'النمذجة', 'Freehand sketching': 'رسم يدوي', 'Perspective': 'منظور',
  'Floor plans': 'مساقط أفقية', 'Sections': 'مقاطع', 'Elevations': 'واجهات', 'Massing': 'كتل',
  'Site analysis': 'تحليل الموقع', 'Diagrams': 'مخططات', 'Concept development': 'تطوير الفكرة',
  'Spatial organization': 'التنظيم الفراغي', 'Architectural composition': 'التكوين المعماري',
  'Case study analysis': 'تحليل حالة دراسية', 'Oral presentation': 'عرض شفهي', 'Physical model making': 'بناء المجسمات',
  'AutoCAD': 'أوتوكاد', 'Rhino': 'راينو', 'SketchUp': 'سكتش أب', 'Photoshop': 'فوتوشوب', 'Software': 'برامج',

  /* reading and theory */
  'Add an item': 'أضف عنصرًا', 'Add to reading list': 'أضف إلى قائمة القراءة', 'Edit item': 'تعديل العنصر',
  'Added to reading': 'أُضيف إلى القراءة', 'Marked finished': 'عُلّم كمنتهٍ', 'Nothing in this list yet.': 'لا شيء في القائمة بعد.',
  'To read': 'للقراءة', 'Completed': 'منتهٍ', 'Archived': 'مؤرشف', 'All': 'الكل',
  'Book': 'كتاب', 'Article': 'مقال', 'Paper': 'ورقة بحثية', 'Website': 'موقع', 'Video or lecture': 'فيديو أو محاضرة',
  'Case study': 'حالة دراسية', 'Built project': 'مشروع منفَّذ', 'Kind': 'النوع', 'Author': 'المؤلف',
  'Estimated minutes': 'الدقائق التقديرية', 'Key insights': 'أهم الأفكار', 'Link': 'الرابط', 'Unknown author': 'مؤلف غير معروف',
  'New topic': 'موضوع جديد', 'Add a topic': 'أضف موضوعًا', 'Edit topic': 'تعديل الموضوع', 'Topic': 'الموضوع',
  'Topic added': 'أُضيف الموضوع', 'History': 'التاريخ', 'Technology': 'التقنية',
  'Book, lecture, chapter': 'كتاب أو محاضرة أو فصل', 'Source': 'المصدر',

  /* focus */
  'Start': 'ابدأ', 'Pause': 'إيقاف مؤقت', 'Stopwatch': 'ساعة إيقاف', 'Short break': 'استراحة قصيرة',
  'Long break': 'استراحة طويلة', 'Link this block': 'اربط هذه الجلسة', 'Nothing to log yet': 'لا شيء لتسجيله بعد',
  'Unlinked focus': 'تركيز غير مرتبط', 'The session is logged against whatever you pick.': 'تُسجَّل الجلسة على ما تختاره.',

  /* progress and review */
  'Answer what you know. Blank answers are fine.': 'أجب عمّا تعرفه. تركها فارغة لا بأس.',
  'What was accomplished?': 'ما الذي أُنجز؟', 'What was delayed, and why?': 'ما الذي تأخّر، ولماذا؟',
  'Which projects moved?': 'أي مشاريع تقدّمت؟', 'Which goals were achieved?': 'أي أهداف تحققت؟',
  'Which skills got the most attention?': 'أي مهارات أخذت أكبر قدر من وقتك؟',
  'What changes next month?': 'ما الذي سيتغيّر الشهر القادم؟', 'Review saved': 'حُفظت المراجعة',
  'Monthly review': 'مراجعة الشهر', 'Month': 'شهر',

  /* portfolio */
  'Design brief': 'الموجز التصميمي', 'Design concept': 'الفكرة التصميمية', 'Concept statement': 'بيان الفكرة',
  'Precedent studies': 'دراسات سابقة', 'Site analysis': 'تحليل الموقع', 'Program diagrams': 'مخططات البرنامج',
  'Concept diagrams': 'مخططات الفكرة', 'Circulation diagrams': 'مخططات الحركة', 'Structural diagrams': 'مخططات إنشائية',
  'Material palette': 'لوحة المواد', 'Sketches': 'اسكتشات', 'Process images': 'صور العملية', 'Final boards': 'اللوحات النهائية',
  'Renderings': 'صور ثلاثية الأبعاد', 'Digital model': 'مجسم رقمي', 'Physical model': 'مجسم مادي',
  'Design presentation': 'العرض التصميمي', 'Personal reflection': 'تأمل شخصي', 'Skills developed': 'مهارات مطوَّرة',
  'Software used': 'برامج مستخدمة', 'File naming conventions': 'تسمية الملفات', 'Documentation in progress': 'التوثيق قيد العمل',
  'Documentation saved': 'حُفظ التوثيق', 'Portfolio ready': 'البورتفوليو جاهز', 'Ready for review': 'جاهز للمراجعة',
  'No active projects to document yet.': 'لا مشاريع نشطة لتوثيقها بعد.', 'Open projects': 'المشاريع المفتوحة',

  /* backup, archive, settings */
  'Backup file downloaded': 'تم تنزيل ملف النسخة', 'Backup restored': 'تمت استعادة النسخة', 'Import failed': 'فشل الاستيراد',
  'CSV downloaded': 'تم تنزيل CSV', 'Restored': 'تمت الاستعادة', 'Restore this backup?': 'استعادة هذه النسخة؟',
  'Delete all data': 'حذف كل البيانات', 'Delete everything?': 'حذف كل شيء؟',
  'Demo data loaded. Everything is marked DEMO.': 'حُمّلت البيانات التجريبية. كل شيء معلَّم كتجريبي.',
  'Demo data removed': 'أُزيلت البيانات التجريبية', 'Demo workspace ready': 'المساحة التجريبية جاهزة',
  'Checking storage…': 'جارٍ فحص المساحة…', 'Archive exported': 'صُدّر الأرشيف', 'Copied': 'تم النسخ',
  'Select the text and copy': 'حدّد النص وانسخه', 'Print': 'طباعة', 'Annual report': 'التقرير السنوي',
  'Preferred name': 'الاسم المفضّل', 'Academic level': 'المستوى الدراسي', 'Degree': 'الدرجة', 'University': 'الجامعة',
  'Academic year': 'السنة الدراسية', 'Term type': 'نوع الفصل', 'Term start': 'بداية الفصل', 'Term end': 'نهاية الفصل',
  'Work start': 'بداية العمل', 'Work end': 'نهاية العمل', 'Daily target': 'الهدف اليومي', 'Minutes a day': 'دقائق يوميًا',
  'Format': 'الصيغة', 'New words': 'كلمات جديدة', 'Vocabulary': 'المفردات', 'Speaking': 'التحدث',
  'Listening': 'الاستماع', 'Writing': 'الكتابة', 'Studying': 'الدراسة', 'Log language practice': 'سجّل تدريب اللغة',
  'Practice': 'التدريب', 'Nothing linked. Pick a task or a project.': 'لا شيء مرتبط. اختر مهمة أو مشروعًا.', 'Reset': 'تصفير', 'FOCUS': 'تركيز', 'BREAK': 'استراحة', 'Long break': 'استراحة طويلة', 'Practice type': 'نوع التدريب', 'Target saved': 'حُفظ الهدف',
  'Nothing logged this week.': 'لا شيء مسجّل هذا الأسبوع.', 'English': 'الإنجليزية', 'Digital': 'رقمي',
  'Architectural drawings': 'رسومات معمارية', 'Drawing files': 'ملفات الرسم', 'Model files': 'ملفات المجسمات',
  'Presentation files': 'ملفات العرض', 'Drawings': 'رسومات', 'Models': 'مجسمات',
  'Write what you have. Empty sections are honest; invented ones are not.': 'اكتب ما لديك. الأقسام الفارغة أصدق من المخترعة.',
  'Undated': 'بدون تاريخ', 'Updated': 'محدَّث', 'Saved': 'محفوظ', 'Note': 'ملاحظة',
  'Tasks done': 'مهام منجزة', 'Projects archived': 'مشاريع مؤرشفة', 'Change': 'تغيير', 'No topics yet.': 'لا مواضيع بعد.',
  'Mon': 'الاثنين', 'Tue': 'الثلاثاء', 'Wed': 'الأربعاء', 'Thu': 'الخميس', 'Fri': 'الجمعة', 'Sat': 'السبت', 'Sun': 'الأحد',
  'Focus, last 14 days': 'التركيز، آخر 14 يومًا', 'Session log': 'سجل الجلسات', 'You': 'أنت',
  'Back up': 'نسخ احتياطي', 'Restore': 'استعادة', 'Spreadsheets': 'جداول', 'Storage': 'المساحة',
  'Load demo data': 'تحميل بيانات تجريبية', 'Back up my data': 'انسخ بياناتي', 'Choose a backup file': 'اختر ملف نسخة',
  'Month progress': 'تقدّم الشهر', 'Counts units you logged, not intentions.': 'يُحسب ما سجّلته، لا النوايا.',
  'Today against your target': 'اليوم مقابل هدفك', 'Theory': 'النظري', 'Subject': 'المادة',
  'No topics yet. Add the first one.': 'لا مواضيع بعد. أضف الأول.', 'Practice': 'التدريب',
  'Academic structure': 'الهيكل الدراسي', 'Look and language': 'المظهر واللغة', 'Term': 'الفصل',
  'Open my desk': 'افتح مكتبي', 'Start with sample data': 'ابدأ ببيانات تجريبية',
  'What should we call you?': 'بماذا نناديك؟', 'Academic level': 'المستوى الدراسي', 'Academic year': 'السنة الدراسية',
  'Term starts': 'بداية الفصل', 'Term ends': 'نهاية الفصل',
  'All of this is optional and editable later in Settings.': 'كل هذا اختياري ويمكن تعديله لاحقًا من الإعدادات.',
  'No account. No email. No server.': 'لا حساب. لا بريد. لا خادم.', 'Your name': 'اسمك',
  'e.g. Year 1, Masters': 'مثال: السنة الأولى، ماجستير', 'Welcome': 'مرحبًا',
  'Your data': 'بياناتك', 'Appearance': 'المظهر', 'Danger zone': 'منطقة الخطر'
};


const RULES = [
  [/^(.+), in numbers$/, (m) => m[1] + '، بالأرقام'],
  [/^(.+?) · (\d+) MIN$/, (m) => m[1] + ' · ' + m[2] + ' دقيقة'],
  [/^(\d+)\s+open$/, (m) => m[1] + ' مفتوح'],
  [/^(\d+)\s+open · (\d+)\s+submitted\..*/, (m) => m[1] + ' مفتوح · ' + m[2] + ' مُسلَّم.'],
  [/^(\d+)\s+in progress · (\d+)\s+finished · ([\d.]+)h queued\..*/, (m) => m[1] + ' قيد القراءة · ' + m[2] + ' منتهٍ · ' + m[3] + ' ساعة في الانتظار.'],
  [/^(\d+)\s+topics? · (\d+)\s+finished\..*/, (m) => m[1] + ' موضوعًا · ' + m[2] + ' منتهٍ.'],
  [/^(\d+)\s+skills tracked · ([\d.]+)h of logged practice\..*/, (m) => m[1] + ' مهارة · ' + m[2] + ' ساعة تدريب مسجّلة.'],
  [/^(\d+)\s+of (\d+)\s+minutes today · ([\d.]+)h this week\..*/, (m) => m[1] + ' من ' + m[2] + ' دقيقة اليوم · ' + m[3] + ' ساعة هذا الأسبوع.'],
  [/^(\d+)\s+goals? · (\d+)% of the month done\..*/, (m) => m[1] + ' هدف · ' + m[2] + '٪ من الشهر.'],
  [/^([\d.]+)h today · ([\d.]+)h this week\..*/, (m) => m[1] + ' ساعة اليوم · ' + m[2] + ' ساعة هذا الأسبوع.'],
  [/^(\d+)\s+items? this month.*/, (m) => m[1] + ' عناصر هذا الشهر: مواعيد وتسليمات ومهام مفتوحة.'],
  [/^(\d+)\s+items? · ([\d.]+)h of estimated work\..*/, (m) => m[1] + ' عناصر · ' + m[2] + ' ساعة تقديرية.'],
  [/^(\d+)\s+active · (\d+)\s+total\..*/, (m) => m[1] + ' نشط · ' + m[2] + ' الإجمالي.'],
  [/^(\d+)\s+reviews? · (\d+)\s+corrections? still open\..*/, (m) => m[1] + ' مراجعة · ' + m[2] + ' تصحيح مفتوح.'],
  [/^(\d+)\s+tasks? · (\d+)\s+done/, (m) => m[1] + ' مهام · ' + m[2] + ' منجزة'],
  [/^(\d+)\s+of (\d+)\s+tasks and (\d+)\s+of (\d+)\s+phases/, (m) => m[1] + ' من ' + m[2] + ' مهام و' + m[3] + ' من ' + m[4] + ' مراحل'],
  [/^(\d+)%\s+complete\./, (m) => 'مكتمل ' + m[1] + '٪.'],
  [/^(\d+)\s+days? left/, (m) => m[1] + ' يومًا متبقيًا'],
  [/^([\d.]+)h of focus logged on this project · (\d+)h estimated/, (m) => m[1] + ' ساعة تركيز على هذا المشروع · ' + m[2] + ' ساعة تقديرية']
];

function arText(s) {
  const t = s.trim();
  if (!t) return null;
  if (NODES[t]) return s.replace(t, NODES[t]);
  for (const [re, fn] of RULES) {
    const m = t.match(re);
    if (m) return s.replace(t, fn(m));
  }
  return null;
}

export function translateBlocks(root) {
  if (!root) return;
  root.querySelectorAll('h1.page-title, p.page-sub, .page-head .eyebrow, .empty, .card > h3, .sheet-head h2').forEach((el) => {
    const whole = el.textContent.replace(/\s+/g, ' ').trim();
    if (BLOCKS[whole]) { el.textContent = BLOCKS[whole]; return; }
    const wholeAr = arText(whole);
    if (wholeAr != null) el.textContent = wholeAr;
  });
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const n of nodes) {
    const out = arText(n.nodeValue);
    if (out != null) n.nodeValue = out;
  }
  root.querySelectorAll('input,textarea,[aria-label],[title],select').forEach((el) => {
    ['placeholder', 'aria-label', 'title'].forEach((a) => {
      const v = el.getAttribute(a);
      if (!v) return;
      const out = arText(v);
      if (out != null) el.setAttribute(a, out);
    });
    if (el.tagName === 'SELECT') {
      [...el.options].forEach((o) => {
        const k = o.textContent.trim();
        if (NODES[k]) o.textContent = NODES[k];
      });
    }
  });
}
