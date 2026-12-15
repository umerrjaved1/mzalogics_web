/**
 * Arabic for the company pages (about, talent, rescue, faq, careers, contact,
 * insights index, privacy, terms). Same rules as dictionary-ar.ts: exact
 * English source string as the key, Gulf business register, dollar amounts
 * unchanged. "{email}", "{name}", "{title}", "{count}" are placeholders the
 * page fills in after translation.
 */
export const arCompany: Record<string, string> = {
  // ── About ───────────────────────────────────────────────────
  "apps live on Google Play": "تطبيقاً منشوراً على Google Play",
  "{count} apps live on Google Play": "{count} تطبيقاً منشوراً على Google Play",
  "AI-driven or hand-crafted": "بالذكاء الاصطناعي أو يدوياً بالكامل",
  "2 tracks": "مساران",
  Established: "سنة التأسيس",
  "The MZA Logics studio": "استوديو MZA Logics",
  "Custom software development": "تطوير البرمجيات المخصصة",
  "Mobile app development (Android, iOS, Flutter, React Native)":
    "تطوير تطبيقات الجوال (Android وiOS وFlutter وReact Native)",
  "Web development & CMS": "تطوير الويب وأنظمة إدارة المحتوى",
  "Cloud infrastructure & DevOps": "البنية السحابية وDevOps",
  "UI/UX design & product strategy": "تصميم واجهات وتجربة المستخدم واستراتيجية المنتج",
  "QA, testing & automation": "ضمان الجودة والاختبار والأتمتة",
  "Agile project management": "إدارة المشاريع بمنهجية Agile",
  "How we work": "طريقة عملنا",
  "Senior engineers only": "مهندسون كبار فقط",
  "The person who scopes your project writes code. No juniors learning on your budget, no salespeople relaying messages.":
    "من يحدد نطاق مشروعك هو من يكتب الشيفرة. لا مبتدئين يتعلمون على حساب ميزانيتك، ولا مندوبي مبيعات ينقلون الرسائل.",
  "Transparent by default": "الشفافية هي الأساس",
  "Published rates, a written scope before work starts, and a demo every week. You always know what you are paying for.":
    "أسعار معلنة، ونطاق عمل مكتوب قبل البدء، وعرض توضيحي كل أسبوع. تعرف دائماً مقابل ماذا تدفع.",
  "You own everything": "كل شيء ملكك",
  "Your repository, your cloud accounts, your IP from day one. Walking away from us costs you nothing.":
    "المستودع وحساباتك السحابية وملكيتك الفكرية لك من اليوم الأول، ولن يكلفك إنهاء التعامل معنا شيئاً.",
  "Built around your workflow": "مبني حول سير عملك",
  "We design around how your business already operates — and say so when an off-the-shelf tool would serve you better.":
    "نصمم حول طريقة عمل نشاطك الحالية — ونخبرك صراحةً حين تخدمك أداة جاهزة بشكل أفضل.",
  "Fixed written scope before work starts — no surprise invoices": "نطاق عمل مكتوب وثابت قبل البدء — بلا فواتير مفاجئة",
  "Your repository, your cloud accounts, your IP — no lock-in to us":
    "مستودعك وحساباتك السحابية وملكيتك الفكرية — دون أي ارتباط إلزامي بنا",
  "Weekly demos and a written status note, so you always know where the build is":
    "عروض أسبوعية وتقرير حالة مكتوب، لتعرف دائماً أين وصل العمل",
  "Android depth few studios match: 40 published apps on Google Play":
    "خبرة في Android قلّما تجدها لدى غيرنا: 40 تطبيقاً منشوراً على Google Play",
  "Two delivery tracks — AI-assisted for speed, fully hand-written when policy requires it":
    "مساران للتنفيذ — بمساعدة الذكاء الاصطناعي للسرعة، أو مكتوب يدوياً بالكامل حين تتطلب السياسات ذلك",
  "Written scope first": "النطاق المكتوب أولاً",
  "Every project starts with a written scope and a fixed price. Mid-project changes come with a written cost note before anyone starts work.":
    "يبدأ كل مشروع بنطاق عمل مكتوب وسعر ثابت. وأي تغيير أثناء المشروع يرافقه بيان تكلفة مكتوب قبل أن يبدأ أحد العمل عليه.",
  "Code lives in your repository from day one. Full IP transfers to you on final payment — on every engagement.":
    "الشيفرة في مستودعك من اليوم الأول، وتنتقل إليك الملكية الفكرية كاملة عند الدفعة النهائية — في كل تعاقد.",
  "You talk to engineers": "تتحدث مع المهندسين مباشرة",
  "The person on your call writes code. No account managers relaying messages between you and the team.":
    "من يتحدث معك في المكالمة يكتب الشيفرة بنفسه. لا مديري حسابات ينقلون الرسائل بينك وبين الفريق.",
  "We say no early": "نقول «لا» مبكراً",
  "If a rules engine beats an AI feature, or a template beats custom code, we tell you before you pay for the wrong thing.":
    "إذا كان محرك قواعد أفضل من ميزة ذكاء اصطناعي، أو قالب جاهز أفضل من شيفرة مخصصة، نخبرك قبل أن تدفع مقابل الخيار الخطأ.",
  "One business day": "يوم عمل واحد",
  "Every enquiry gets a reply within one business day, from a person who read it.":
    "يحصل كل استفسار على رد خلال يوم عمل واحد، من شخص قرأه فعلاً.",
  "Umer scopes every project himself and joins the first call. 8+ years of Android engineering, now leading AI product work — you talk to an engineer from day one, never a salesperson.":
    "يحدد عمر نطاق كل مشروع بنفسه ويحضر المكالمة الأولى. أكثر من 8 سنوات في هندسة Android، ويقود اليوم أعمال منتجات الذكاء الاصطناعي — تتحدث مع مهندس من اليوم الأول، لا مع مندوب مبيعات.",
  "CEO — MZA Logics": "الرئيس التنفيذي — MZA Logics",
  "MVVM & Clean Architecture": "MVVM والمعمارية النظيفة",
  "LLM integration": "تكامل النماذج اللغوية الكبيرة (LLM)",
  "Prompt & context engineering": "هندسة الأوامر والسياق",
  "MCP tool integration": "تكامل أدوات MCP",
  "RAG & vector search": "RAG والبحث المتجهي",
  "Performance optimization": "تحسين الأداء",
  Experience: "الخبرة",
  Focus: "مجال التركيز",
  Profile: "الملف الشخصي",
  "Android architecture, LLM integration, AI product engineering":
    "معمارية Android، وتكامل النماذج اللغوية الكبيرة، وهندسة منتجات الذكاء الاصطناعي",
  "The team": "الفريق",
  "See the full team": "اطّلع على الفريق كاملاً",
  "MZA Logics founded": "تأسيس MZA Logics",
  "Senior engineers start the studio, building custom software for growing businesses.":
    "مهندسون كبار يؤسسون الاستوديو لبناء برمجيات مخصصة للشركات النامية.",
  "Mobile practice": "قسم تطبيقات الجوال",
  "Flutter and React Native become a standing capability; first apps ship to both stores.":
    "أصبح Flutter وReact Native قدرة ثابتة لدينا، وأُطلقت أولى التطبيقات على المتجرين.",
  "Enterprise platforms": "منصات المؤسسات",
  "Multi-entity finance and healthcare operations work becomes a standing practice.":
    "أصبحت أعمال الأنظمة المالية متعددة الكيانات وعمليات الرعاية الصحية تخصصاً ثابتاً.",
  "Cloud & DevOps in-house": "السحابة وDevOps داخلياً",
  "Dedicated platform engineering, observability, and zero-downtime rollouts as standard.":
    "هندسة منصات مخصصة، ومراقبة شاملة، وإطلاقات دون توقف كمعيار أساسي.",
  "AI practice": "قسم الذكاء الاصطناعي",
  "AI-driven delivery pipeline and client AI features launch, with the hand-crafted track kept as a first-class option.":
    "إطلاق مسار تنفيذ مدعوم بالذكاء الاصطناعي وميزات ذكاء اصطناعي للعملاء، مع الإبقاء على المسار اليدوي خياراً أساسياً بالمستوى نفسه.",
  "Web & frontend": "الويب والواجهات الأمامية",
  "Backend & APIs": "الأنظمة الخلفية وواجهات API",
  Data: "البيانات",
  "AI & ML": "الذكاء الاصطناعي وتعلم الآلة",
  "Vector search": "البحث المتجهي",
  "Eval harnesses": "أطر التقييم",
  "OCR pipelines": "مسارات OCR",
  "Cloud & DevOps": "السحابة وDevOps",
  "Design & QA": "التصميم وضمان الجودة",
  "Contracts & IP": "العقود والملكية الفكرية",
  "Written scope, mutual NDA, and full IP transfer to you on final payment.":
    "نطاق عمل مكتوب، واتفاقية عدم إفصاح متبادلة، ونقل كامل للملكية الفكرية إليك عند الدفعة النهائية.",
  "Security practice": "ممارسات الأمان",
  "Least-privilege access, secrets management, dependency and licence scanning on every build.":
    "صلاحيات بالحد الأدنى، وإدارة للبيانات السرية، وفحص للمكتبات والتراخيص في كل إصدار.",
  "Data handling": "التعامل مع البيانات",
  "Data-residency options, redaction before any AI tooling, and training disabled on every vendor account.":
    "خيارات لاستضافة البيانات محلياً، وحجب البيانات الحساسة قبل أي أداة ذكاء اصطناعي، وتعطيل التدريب في كل حسابات المزودين.",
  Continuity: "الاستمرارية",
  "Your repository, your cloud accounts, documented handover — no lock-in to us.":
    "مستودعك وحساباتك السحابية وتسليم موثق — دون أي ارتباط إلزامي بنا.",
  Studio: "الاستوديو",
  "Lahore, Pakistan": "لاهور، باكستان",
  Lahore: "لاهور",
  "case study": "دراسة حالة",
  "{title} — case study": "{title} — دراسة حالة",
  "{title} website, built by MZA Logics": "موقع {title}، من تنفيذ MZA Logics",
  "{title} Android app, built by MZA Logics": "تطبيق {title} على Android، من تنفيذ MZA Logics",
  "Open a project": "افتح مشروعاً",

  // ── Talent ──────────────────────────────────────────────────
  "Dedicated engineers": "مهندسون مخصصون",
  "Add our Android, AI, and design specialists to your team. You talk to the engineers directly — on the first call, not after signing — with published rates and full IP ownership.":
    "أضف مختصينا في Android والذكاء الاصطناعي والتصميم إلى فريقك. تتحدث مع المهندسين مباشرة — من المكالمة الأولى، لا بعد التوقيع — بأسعار معلنة وملكية فكرية كاملة لك.",
  "Architects, Tech Leads, Mobile Leads": "معماريو أنظمة، وقادة تقنيون، وقادة تطبيقات الجوال",
  "Full-Stack, DevOps, Cloud, UI/UX": "Full-Stack وDevOps والسحابة وUI/UX",
  "Frontend, QA Automation, Styling": "الواجهات الأمامية، وأتمتة الاختبار، والتنسيق",
  "Time-to-Ship": "سرعة الانطلاق",
  "How working with us starts": "كيف يبدأ العمل معنا",
  Step: "الخطوة",
  "Tell us who you need": "أخبرنا بمن تحتاج",
  "Send the stack, the level and the hours you need. We reply within one business day.":
    "أرسل التقنيات والمستوى وعدد الساعات التي تحتاجها، ونرد خلال يوم عمل واحد.",
  "Discovery call": "مكالمة استكشافية",
  "Talk to the engineers who would do the work, and confirm the stack and working style.":
    "تحدث مع المهندسين الذين سينفذون العمل، وتأكد من التقنيات وأسلوب العمل.",
  "Clear scope and rate": "نطاق وسعر واضحان",
  "Rates by level, sprint milestones in writing, IP protection, and no lock-in.":
    "أسعار حسب المستوى، ومراحل عمل مكتوبة لكل دورة، وحماية للملكية الفكرية، دون أي ارتباط إلزامي.",
  Onboarding: "الانضمام",
  "Engineers join your Slack or Teams and your repositories from day one.":
    "ينضم المهندسون إلى Slack أو Teams الخاص بك وإلى مستودعاتك من اليوم الأول.",
  "Drop the stack, budget, and timezone. An engineer replies within one business day — and only about this request.":
    "أرسل التقنيات والميزانية والمنطقة الزمنية. يرد عليك مهندس خلال يوم عمل واحد — وبخصوص هذا الطلب فقط.",
  "Request rates and availability": "اطلب الأسعار والتوفر",
  "Stack / roles needed": "التقنيات / الأدوار المطلوبة",
  "e.g. 2× Next.js, 1× Flutter, 1× Python AI": "مثال: 2× Next.js، 1× Flutter، 1× Python AI",
  "Who you would work with": "من ستعمل معهم",
  "Open a profile to see skills, background and published apps.":
    "افتح أي ملف شخصي لترى المهارات والخلفية والتطبيقات المنشورة.",
  "View the team page": "عرض صفحة الفريق",

  // ── Rescue ──────────────────────────────────────────────────
  "Rescue & modernize": "الإنقاذ والتحديث",
  "Built in a hurry. Ship with a plan.": "بُني على عجل؟ أطلقه بخطة.",
  "We turn vibe-coded prototypes and brittle legacy systems into production software — with an audit, a written action plan, and an optional execution quote. We do not take one-off bug tickets on unknown code.":
    "نحوّل النماذج الأولية المكتوبة على عجل بالذكاء الاصطناعي والأنظمة القديمة الهشة إلى برمجيات جاهزة للتشغيل الفعلي — بتدقيق شامل، وخطة عمل مكتوبة، وعرض سعر اختياري للتنفيذ. ولا نقبل إصلاح أخطاء منفردة في شيفرة لا نعرفها.",
  "Most used": "الأكثر طلباً",
  "App audit": "تدقيق التطبيق",
  "Security, logic, architecture, and documentation. You get a written plan you can act on immediately.":
    "الأمان والمنطق والمعمارية والتوثيق. تحصل على خطة مكتوبة يمكنك التصرف بناءً عليها فوراً.",
  "Vulnerability review": "مراجعة الثغرات الأمنية",
  "Architecture assessment": "تقييم المعمارية",
  "Written action plan": "خطة عمل مكتوبة",
  "Audit + execution": "التدقيق + التنفيذ",
  "Same audit, then a scoped quote to implement. You know the blast radius before anyone touches production.":
    "التدقيق نفسه، ثم عرض سعر محدد النطاق للتنفيذ. تعرف حجم التأثير قبل أن يلمس أحد بيئة التشغيل.",
  "Prioritized roadmap": "خارطة طريق مرتبة حسب الأولوية",
  "Accurate quote from the code": "عرض سعر دقيق مبني على الشيفرة",
  "Optional: we execute the plan": "اختياري: ننفذ الخطة بأنفسنا",
  "Nothing escapes the audit": "لا شيء يفلت من التدقيق",
  "Security vulnerabilities": "الثغرات الأمنية",
  "Auth, injection, secrets, exposed endpoints, missing rate limits.":
    "المصادقة، وهجمات الحقن، والبيانات السرية، ونقاط الوصول المكشوفة، وغياب حدود معدل الطلبات.",
  "Logic and edge cases": "المنطق والحالات الحدّية",
  "Paths tests never hit. Race conditions, null crashes, off-by-one.":
    "مسارات لا تصلها الاختبارات أبداً: حالات التسابق، والأعطال بسبب القيم الفارغة، وأخطاء الإزاحة بواحد.",
  "Unexpected behavior": "سلوك غير متوقع",
  "Works in dev, fails in prod. State leaks and inconsistent responses.":
    "يعمل في بيئة التطوير ويفشل في التشغيل الفعلي. تسرّب في الحالة واستجابات غير متسقة.",
  Scalability: "قابلية التوسع",
  "N+1 queries, missing indexes, unbounded loops, blocking I/O.":
    "استعلامات N+1، وفهارس مفقودة، وحلقات غير محدودة، وعمليات إدخال وإخراج معطِّلة.",
  "Data integrity": "سلامة البيانات",
  "PII exposure, missing validation, residency and access-review gaps.":
    "كشف البيانات الشخصية، وغياب التحقق من المدخلات، وثغرات في موقع استضافة البيانات ومراجعة الصلاحيات.",
  "Missing documentation": "توثيق ناقص",
  "Undocumented APIs and logic that only an old AI session knows.":
    "واجهات API ومنطق غير موثق لا يعرفه إلا جلسة ذكاء اصطناعي قديمة.",
  "Request an audit": "اطلب تدقيقاً",
  "Let us look at the system": "دعنا نفحص النظام",
  "Back to you within 24 hours. No commitment. NDA first if you need it.":
    "نعود إليك خلال 24 ساعة، دون أي التزام، مع اتفاقية عدم إفصاح أولاً إن احتجت.",
  "Request my audit": "اطلب التدقيق",
  "Current tech stack": "التقنيات الحالية",
  "e.g. React Native + Node": "مثال: React Native + Node",
  "Service needed": "الخدمة المطلوبة",
  "Codebase Audit & Health Report": "تدقيق الشيفرة وتقرير سلامتها",
  "Urgent Bug Fixes & Stability": "إصلاح عاجل للأخطاء وتحقيق الاستقرار",
  "Complete Legacy Modernization": "تحديث شامل للنظام القديم",
  "What is breaking, since when, and what you have tried.": "ما الذي يتعطل، ومنذ متى، وما الذي جربته.",

  // ── FAQ ─────────────────────────────────────────────────────
  "Questions clients ask before signing": "أسئلة يطرحها العملاء قبل التوقيع",
  "If yours is not here, email": "إن لم تجد سؤالك هنا، راسلنا على",
  "or WhatsApp": "أو عبر واتساب",
  "We reply to new enquiries within one business day.": "نرد على الاستفسارات الجديدة خلال يوم عمل واحد.",

  // ── Careers ─────────────────────────────────────────────────
  "We're hiring": "نحن نوظّف",
  "Build software with people who care about craft": "اصنع البرمجيات مع أشخاص يهتمون بإتقان الصنعة",
  "On-site and hybrid roles. Predictable hours. A studio that ships enterprise work without burnout theatre.":
    "وظائف حضورية وهجينة، وساعات عمل منتظمة، واستوديو يسلّم أعمال المؤسسات دون استنزاف أو ضغط مصطنع.",
  "Ship with confidence": "أطلق بثقة",
  "Named stages, weekly truth, and a production checklist.": "مراحل واضحة، وصراحة أسبوعية، وقائمة تحقق قبل الإطلاق.",
  "Craft over volume": "الإتقان قبل الكم",
  "One system operators can run beats ten demos.": "نظام واحد يستطيع المشغلون الاعتماد عليه أفضل من عشرة عروض تجريبية.",
  "A real team": "فريق حقيقي",
  "Standups, reviews, and a studio — not a silent roster.": "اجتماعات يومية، ومراجعات، واستوديو فعلي — لا قائمة أسماء صامتة.",
  "Always learning": "تعلّم مستمر",
  "Budget for tools, courses, and the next model release.": "ميزانية للأدوات والدورات وأحدث إصدارات النماذج.",
  "Open roles": "الوظائف المتاحة",
  All: "الكل",
  Design: "التصميم",
  Product: "المنتج",
  Operations: "العمليات",
  "Full-time": "دوام كامل",
  "Part-time": "دوام جزئي",
  "On-site / hybrid · Lahore": "حضوري / هجين · لاهور",
  "On-site · Lahore": "حضوري · لاهور",
  "4–7 years": "4–7 سنوات",
  "3–6 years": "3–6 سنوات",
  "3–5 years": "3–5 سنوات",
  "5+ years": "أكثر من 5 سنوات",
  "1–2 years": "1–2 سنة",
  Apply: "قدّم الآن",
  "Senior full-stack engineer": "مهندس Full-stack أول",
  "Own features end-to-end on enterprise platforms: data model, API, UI, and the operational details that make a release boring in a good way.":
    "تولَّ الميزات من البداية إلى النهاية على منصات المؤسسات: نموذج البيانات، وواجهات API، والواجهة، والتفاصيل التشغيلية التي تجعل كل إطلاق هادئاً بلا مفاجآت.",
  "Platform engineer": "مهندس منصات",
  "Build the landing zones, pipelines, and guardrails our delivery pods use so every product ships with environments, secrets, and telemetry.":
    "ابنِ البيئات الأساسية ومسارات النشر والضوابط التي تستخدمها فرق التنفيذ لدينا، ليُطلق كل منتج ومعه بيئاته وإدارة بياناته السرية وأدوات المراقبة.",
  Observability: "المراقبة الشاملة",
  "Product designer": "مصمم منتجات",
  "Design complex operator software. You will sit with real users, ship a system, and defend clarity when stakeholders want another dashboard.":
    "صمّم برمجيات تشغيلية معقدة. ستجلس مع مستخدمين حقيقيين، وتطلق نظاماً متكاملاً، وتدافع عن الوضوح حين يطلب أصحاب المصلحة لوحة تحكم إضافية.",
  Research: "البحث",
  "Design systems": "أنظمة التصميم",
  Prototyping: "النماذج الأولية",
  "Delivery lead": "قائد التنفيذ",
  "Run a pod: scope, weekly truth, risk, and client communication. You are the person who makes enterprise delivery feel calm.":
    "أدِر فريق تنفيذ: النطاق، والمصارحة الأسبوعية، والمخاطر، والتواصل مع العميل. أنت من يجعل تنفيذ مشاريع المؤسسات يسير بهدوء.",
  Delivery: "التنفيذ",
  Stakeholders: "أصحاب المصلحة",
  Risk: "المخاطر",
  Writing: "الكتابة",
  "Associate backend engineer": "مهندس أنظمة خلفية مبتدئ",
  "Grow inside a pod shipping production APIs. You will write tests, read logs, and learn how integrations actually fail.":
    "تطوّر داخل فريق يطلق واجهات API للتشغيل الفعلي. ستكتب الاختبارات، وتقرأ السجلات، وتتعلم كيف تفشل عمليات التكامل في الواقع.",
  Testing: "الاختبار",
  "Send your work": "أرسل أعمالك",
  "If the role is not listed, still write. We keep strong people on file.":
    "إن لم تجد الوظيفة المناسبة، راسلنا على أي حال. نحتفظ بملفات الكفاءات المميزة.",
  "Submit application": "أرسل الطلب",
  "Position applying for": "الوظيفة المتقدَّم لها",
  "e.g. Senior Flutter Engineer": "مثال: مهندس Flutter أول",
  "A few lines about you": "بضعة أسطر عنك",
  "What you have built and what you want to work on next.": "ما الذي بنيته، وما الذي تريد العمل عليه لاحقاً.",
  "Don't see the role?": "لم تجد الوظيفة المناسبة؟",
  "Send a note anyway — we hire for craft, not just openings.": "أرسل رسالة على أي حال — نوظّف للإتقان، لا لملء الشواغر فقط.",

  // ── Contact ─────────────────────────────────────────────────

  // ── Insights index ──────────────────────────────────────────
  "Software that has to survive Monday": "برمجيات يجب أن تصمد في أول يوم عمل",
  "Field notes from delivery: how we scope, ship, and rescue production systems.":
    "ملاحظات من الميدان: كيف نحدد النطاق ونطلق الأنظمة الفعلية وننقذها.",
  "How enterprise teams should buy custom software": "كيف تشتري فرق المؤسسات البرمجيات المخصصة",
  "A practical buying guide for IT and procurement — scope, SLAs, identity, and what to refuse.":
    "دليل شراء عملي لفرق تقنية المعلومات والمشتريات — النطاق، واتفاقيات مستوى الخدمة، والهوية، وما يجب رفضه.",
  "Production AI is a permissions problem": "الذكاء الاصطناعي في التشغيل الفعلي مسألة صلاحيات",
  "Why RAG and agents stall in enterprises — and the evaluation, access, and cost controls that unstick them.":
    "لماذا تتعثر تقنيات RAG والوكلاء الأذكياء في المؤسسات — وضوابط التقييم والصلاحيات والتكلفة التي تعيدها إلى المسار.",
  "Why vibe-coded apps stall at go-live": "لماذا تتعثر التطبيقات المكتوبة على عجل بالذكاء الاصطناعي عند الإطلاق",
  "The audit checklist we use when a prototype needs to become a system someone can operate.":
    "قائمة التدقيق التي نستخدمها حين يحتاج نموذج أولي أن يصبح نظاماً يمكن تشغيله فعلاً.",
  Rescue: "الإنقاذ",
  min: "دقائق",
  "min read": "دقائق للقراءة",
  By: "بقلم",

  // ── Privacy ─────────────────────────────────────────────────
  "Privacy Policy": "سياسة الخصوصية",
  "Last updated 12 September 2026. This page covers the public website only.":
    "آخر تحديث: 12 سبتمبر 2026. تغطي هذه الصفحة الموقع العام فقط.",
  "Who we are": "من نحن",
  "operates this site. Contact": "هذا الموقع. للتواصل:",
  "What we collect": "ما الذي نجمعه",
  "When you use a form we receive the fields you submit: name, email, phone, company, message, and any role, stack, plan, or track you choose. We also receive standard server logs (IP address, user agent, time) used to prevent abuse.":
    "عند استخدامك أي نموذج نستلم الحقول التي ترسلها: الاسم، والبريد الإلكتروني، والهاتف، والشركة، والرسالة، وأي دور أو تقنيات أو باقة أو مسار تختاره. كما نستلم سجلات الخادم المعتادة (عنوان IP، ونوع المتصفح، والوقت) التي نستخدمها لمنع إساءة الاستخدام.",
  "Do not send passwords, production credentials, or personal data about other people through public forms.":
    "لا ترسل كلمات المرور أو بيانات الدخول إلى أنظمة التشغيل الفعلي أو بيانات شخصية عن أشخاص آخرين عبر النماذج العامة.",
  "How we use it": "كيف نستخدمها",
  "We use enquiry data only to reply, scope work, and keep a record of the conversation. We do not sell personal data. We do not use form contents to train public AI models.":
    "نستخدم بيانات الاستفسار فقط للرد عليك، وتحديد نطاق العمل، والاحتفاظ بسجل للمحادثة. لا نبيع البيانات الشخصية، ولا نستخدم محتوى النماذج لتدريب نماذج ذكاء اصطناعي عامة.",
  "Where it goes": "أين تذهب البيانات",
  "Form submissions are emailed to {email} through our email provider (Resend) when that service is configured. Hosting and DNS providers process connection data as needed to serve the site. If analytics is enabled, page views are collected by Plausible without cookies or personal advertising profiles.":
    "تُرسل بيانات النماذج بالبريد الإلكتروني إلى {email} عبر مزوّد البريد لدينا (Resend) عند تفعيل هذه الخدمة. ويعالج مزوّدو الاستضافة وDNS بيانات الاتصال بالقدر اللازم لتقديم الموقع. وإذا كانت التحليلات مفعّلة، تُجمع مشاهدات الصفحات عبر Plausible دون ملفات تعريف ارتباط أو ملفات إعلانية شخصية.",
  Retention: "مدة الاحتفاظ",
  "Enquiry email is kept for as long as we need it to deliver or follow up on a conversation, then deleted from active inboxes in the ordinary course of business. You can ask us to delete an unused enquiry by emailing {email}.":
    "نحتفظ برسائل الاستفسار طالما احتجنا إليها لتنفيذ محادثة أو متابعتها، ثم تُحذف من صناديق البريد النشطة ضمن سير العمل المعتاد. ويمكنك أن تطلب منا حذف استفسار لم يُستخدم بمراسلتنا على {email}.",
  "Your rights": "حقوقك",
  "You may request a copy of the enquiry we hold about you, or ask us to correct or delete it, by writing to {email}. Client work is governed by the contract for that engagement, not this page.":
    "يحق لك طلب نسخة من الاستفسار الذي نحتفظ به عنك، أو طلب تصحيحه أو حذفه، بمراسلتنا على {email}. ويخضع العمل لصالح العملاء لعقد ذلك التعاقد، لا لهذه الصفحة.",

  // ── Terms ───────────────────────────────────────────────────
  "Terms of Use": "شروط الاستخدام",
  "Last updated 12 September 2026.": "آخر تحديث: 12 سبتمبر 2026.",
  "The website": "الموقع الإلكتروني",
  "This site is provided by {name} for information. Content may change without notice. Case studies may be anonymized. Metrics describe that engagement and are not a guarantee of the same result on your project.":
    "يُقدَّم هذا الموقع من {name} لأغراض المعلومات. قد يتغير المحتوى دون إشعار، وقد تُعرض دراسات الحالة دون ذكر الأسماء. وتصف الأرقام ذلك التعاقد تحديداً، ولا تمثل ضماناً لتحقيق النتيجة نفسها في مشروعك.",
  "Pricing on this site": "الأسعار على هذا الموقع",
  "Published prices are indicative starting points in USD. A binding price exists only in a signed statement of work after discovery. Third-party licences, cloud spend, and taxes are extra unless the statement of work says otherwise.":
    "الأسعار المنشورة نقاط بداية استرشادية بالدولار الأمريكي. ولا يكون السعر ملزماً إلا في بيان عمل موقّع بعد مرحلة الاستكشاف. وتُحتسب تراخيص الأطراف الثالثة وتكاليف السحابة والضرائب بشكل إضافي ما لم ينص بيان العمل على خلاف ذلك.",
  Enquiries: "الاستفسارات",
  "Sending a form or WhatsApp message is not a contract. We will reply using the contact details you provide. Do not send confidential production systems through the public form until we have agreed an NDA or engagement letter.":
    "إرسال نموذج أو رسالة واتساب لا يُعد عقداً. سنرد باستخدام بيانات التواصل التي تقدمها. لا ترسل أنظمة تشغيل سرية عبر النموذج العام قبل أن نتفق على اتفاقية عدم إفصاح أو خطاب تعاقد.",
  Engagements: "التعاقدات",
  "Delivery, IP, confidentiality, and payment are governed by a master services agreement and statement of work — not by these website terms. If those documents conflict with this page, the signed documents win.":
    "يخضع التنفيذ والملكية الفكرية والسرية والدفع لاتفاقية خدمات رئيسية وبيان عمل — لا لشروط هذا الموقع. وإذا تعارضت تلك المستندات مع هذه الصفحة، تسود المستندات الموقّعة.",
  "Acceptable use": "الاستخدام المقبول",
  "Do not abuse the forms, scrape the site in a way that degrades service, or misrepresent your identity when requesting a quote.":
    "لا تُسئ استخدام النماذج، ولا تستخرج محتوى الموقع آلياً بطريقة تضر بالخدمة، ولا تنتحل هوية غير هويتك عند طلب عرض سعر.",
  "Questions:": "للاستفسارات:",

  // ── Shared single words ─────────────────────────────────────
  Security: "الأمان",
  Monitoring: "المراقبة",
  Dashboards: "لوحات التحكم",
  Integrations: "التكاملات",
  Breadcrumb: "مسار التنقل",
};
