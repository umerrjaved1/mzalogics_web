/**
 * Arabic for the solutions pages. Same rules as dictionary-ar.ts: exact English
 * source string as the key, Gulf business register, dollar amounts unchanged.
 */
export const arSolutions: Record<string, string> = {
  // ── Solutions page chrome ───────────────────────────────────
  "fixed scope & price": "نطاق وسعر ثابتان",
  "Top projects": "أبرز المشاريع",
  "Projects we have shipped": "مشاريع أطلقناها",
  "Top apps we have shipped": "أبرز التطبيقات التي أطلقناها",
  "Top AI products we have shipped": "أبرز منتجات الذكاء الاصطناعي التي أطلقناها",
  "Top web platforms we have built": "أبرز منصات الويب التي بنيناها",
  "Top products we have designed and built": "أبرز المنتجات التي صممناها وبنيناها",
  "Products we took from idea to launch": "منتجات أخذناها من الفكرة إلى الإطلاق",
  "Top CMS sites we have built": "أبرز مواقع أنظمة إدارة المحتوى التي بنيناها",
  "Real, published projects. Open one for the details.": "مشاريع حقيقية ومنشورة. افتح أياً منها لمعرفة التفاصيل.",
  "{count} of our apps are live on Google Play. These are the ones to open first.":
    "{count} من تطبيقاتنا منشورة على Google Play. هذه هي التي ننصح بفتحها أولاً.",
  "{count} on Google Play": "{count} على Google Play",
  "On Google Play": "على Google Play",
  "Live site": "الموقع المباشر",
  "Case study": "دراسة حالة",
  "Open a project": "افتح مشروعاً",

  // ── Practices (src/content/services.ts) ─────────────────────
  Agents: "الوكلاء الأذكياء",
  Evals: "التقييمات",
  Guardrails: "الضوابط",
  "AI features with citations, permissions, and an eval suite you keep":
    "ميزات ذكاء اصطناعي مع ذكر المصادر والصلاحيات وحزمة تقييم تبقى لديك",
  "A fully manual delivery track when you need one": "مسار تسليم يدوي بالكامل عند حاجتك إليه",

  "We design, build, and submit iOS and Android apps — native (Swift, Kotlin, Java) or one Flutter or React Native codebase when that saves you money. Android is our deepest bench: 40 published apps on Google Play covering AI photo tools, media players, utilities, and scanners. You get a written scope before work starts, a build you can install every week, and store submission handled for you.":
    "نصمم تطبيقات iOS وAndroid ونبنيها ونرفعها على المتاجر — أصلية (Swift وKotlin وJava) أو بشيفرة واحدة على Flutter أو React Native عندما يوفّر ذلك عليك. Android هو أعمق خبراتنا: 40 تطبيقاً منشوراً على Google Play تشمل أدوات الصور بالذكاء الاصطناعي ومشغلات الوسائط والأدوات المساعدة والماسحات الضوئية. تحصل على نطاق مكتوب قبل بدء العمل، ونسخة قابلة للتثبيت كل أسبوع، ونتولى عنك الرفع على المتاجر.",
  "One codebase for both stores when it fits, native when it matters":
    "شيفرة واحدة للمتجرين حين يناسب ذلك، وأصلية حين يكون الأمر مهماً",
  "Store submission, review replies, and post-launch fixes handled":
    "نتولى الرفع على المتاجر والرد على المراجعات وإصلاحات ما بعد الإطلاق",

  "Dashboards, SaaS products, and internal systems your team can run all day — on Laravel, Python, or Next.js.":
    "لوحات تحكم ومنتجات SaaS وأنظمة داخلية يعمل عليها فريقك طوال اليوم — على Laravel أو Python أو Next.js.",
  "We build the web system your operation runs on: customer-facing platforms, admin dashboards, SaaS products, and the internal tools that replace spreadsheet chains. The stack — Laravel, Python (Django, FastAPI), or Next.js — is picked to fit your product and your team's skills, and the code lives in your repository from day one.":
    "نبني نظام الويب الذي تقوم عليه عملياتك: منصات موجهة للعملاء، ولوحات تحكم إدارية، ومنتجات SaaS، وأدوات داخلية تحل محل سلاسل جداول البيانات. نختار التقنية — Laravel أو Python (Django وFastAPI) أو Next.js — بما يناسب منتجك ومهارات فريقك، وتكون الشيفرة في مستودعك من اليوم الأول.",
  "Custom platforms from concept to launch": "منصات مخصصة من الفكرة حتى الإطلاق",
  "Workflow automation and real-time dashboards": "أتمتة سير العمل ولوحات تحكم لحظية",
  "Integrations with CRM, payments, and cloud": "تكامل مع أنظمة CRM والمدفوعات والسحابة",

  "Design systems": "أنظمة التصميم",
  Prototypes: "النماذج الأولية",
  "UX research": "بحث تجربة المستخدم",
  "Research-driven, conversion-focused UI": "واجهات مبنية على البحث ومركّزة على التحويل",
  "Brand-aligned design systems": "أنظمة تصميم متوافقة مع هويتك",
  "Developer-ready Figma handoff": "تسليم Figma جاهز للتطوير",

  Discovery: "الاستكشاف",
  Prototype: "النموذج الأولي",
  Launch: "الإطلاق",
  "Pitch-ready": "جاهز للعرض على المستثمرين",
  "A working product you can demo": "منتج يعمل وتستطيع عرضه",
  "Clear scope and delivery window": "نطاق واضح وموعد تسليم محدد",
  "A path from MVP to scale": "طريق واضح من المنتج الأولي إلى التوسع",

  "Monitoring, security patching, and releases on a monthly retainer — your product stays up without hiring DevOps.":
    "مراقبة وتحديثات أمنية وإصدارات باشتراك شهري — يبقى منتجك يعمل دون أن توظف فريق DevOps.",
  "We run the infrastructure so you do not have to: 24/7 monitoring, security patches, dependency updates, store and web releases, and a monthly health report in plain English. AWS, GCP, and your existing tooling — with rollback ready before every deploy.":
    "ندير البنية التحتية حتى لا تضطر لذلك: مراقبة على مدار الساعة، وتحديثات أمنية، وتحديث المكتبات، وإصدارات المتاجر والويب، وتقرير شهري عن حالة النظام بلغة واضحة. على AWS وGCP وأدواتك الحالية — مع خطة تراجع جاهزة قبل كل نشر.",
  Monitoring: "المراقبة",
  Security: "الأمان",
  "24/7 monitoring and updates": "مراقبة وتحديثات على مدار الساعة",
  "Performance and security hardening": "تحسين الأداء وتعزيز الأمان",
  "Remote recovery and deployment": "استعادة ونشر عن بُعد",

  "A CMS your team edits without calling a developer — custom modules, roles, and migration done for you in 3-8 weeks.":
    "نظام إدارة محتوى يعدّله فريقك دون الاستعانة بمطوّر — وحدات مخصصة وأدوار وترحيل للمحتوى ننجزه لك خلال 3-8 أسابيع.",
  "We build the publishing system around how your team actually works: custom content modules, role-based access, dashboards, and integrations with your CRM and marketing tools. We migrate your existing content as part of the job. A typical implementation is 3-8 weeks, and your team gets training and written docs at handover.":
    "نبني نظام النشر حول طريقة عمل فريقك فعلياً: وحدات محتوى مخصصة، وصلاحيات حسب الأدوار، ولوحات تحكم، وتكامل مع نظام CRM وأدوات التسويق لديك. وننقل محتواك الحالي ضمن المهمة نفسها. يستغرق التنفيذ عادةً 3-8 أسابيع، ويحصل فريقك على تدريب ووثائق مكتوبة عند التسليم.",
  "Custom CMS": "نظام إدارة محتوى مخصص",
  Dashboards: "لوحات التحكم",
  Integrations: "التكاملات",
  "Workflows that match your team": "سير عمل يناسب فريقك",
  "Migration from an existing CMS": "الترحيل من نظام إدارة محتوى قائم",
  "Training, docs, and long-term support": "تدريب ووثائق ودعم طويل الأمد",

  // ── AI practice (src/content/ai.ts, AiPractice) ─────────────
  "How we build with AI": "كيف نبني بالذكاء الاصطناعي",
  "Six stages, each with a human gate": "ست مراحل، ولكل منها نقطة اعتماد بشرية",
  "Gate:": "نقطة الاعتماد:",
  "Scope with AI, decide with people": "نستكشف بالذكاء الاصطناعي، ويقرر البشر",
  "We use AI to explore the problem space fast — competitor teardowns, data-model options, edge cases nobody listed. The architecture decision is made by an engineer and written down.":
    "نستخدم الذكاء الاصطناعي لاستكشاف المشكلة بسرعة — تحليل المنافسين، وخيارات نموذج البيانات، والحالات الاستثنائية التي لم يذكرها أحد. أما قرار البنية فيتخذه مهندس ويُوثَّق كتابةً.",
  "Architect signs the design doc": "المعماري يوقّع وثيقة التصميم",
  "Generate the skeleton": "توليد الهيكل الأساسي",
  "Project setup, data models, CRUD, API contracts, and typed clients are generated against our own templates rather than typed out for the hundredth time.":
    "إعداد المشروع ونماذج البيانات وعمليات CRUD وعقود API والعملاء المُنمَّطون، كلها تُولَّد وفق قوالبنا الخاصة بدلاً من كتابتها يدوياً للمرة المئة.",
  "Lead engineer reviews the scaffold": "المهندس الرئيسي يراجع الهيكل",
  "Build the parts that matter by hand": "نبني الأجزاء المهمة يدوياً",
  "Business logic, pricing rules, permissions, anything with money or safety attached — written and reasoned about by a senior engineer.":
    "منطق الأعمال وقواعد التسعير والصلاحيات وكل ما يتعلق بالمال أو السلامة — يكتبه ويدرسه مهندس خبير.",
  "Peer review, no self-merges": "مراجعة من الزملاء، ولا دمج ذاتي",
  "Draft tests with AI, harden them with QA": "مسودة الاختبارات بالذكاء الاصطناعي، وتقويتها بفريق الجودة",
  "AI proposes the happy paths and obvious edges; QA adds the cases only someone who has watched real users would think of.":
    "يقترح الذكاء الاصطناعي المسارات المعتادة والحالات الحدّية الواضحة، ويضيف فريق الجودة الحالات التي لا يفكر فيها إلا من راقب مستخدمين حقيقيين.",
  "Coverage delta must not fall": "يجب ألا تنخفض نسبة التغطية",
  "Review every diff, generated or not": "مراجعة كل تغيير، مولَّداً كان أم لا",
  "One checklist for all code: tests, dependency diff, licence scan, threat model impact, and a named human approver on the merge.":
    "قائمة تحقق واحدة لكل الشيفرة: الاختبارات، وتغييرات المكتبات، وفحص التراخيص، وأثرها على نموذج التهديدات، ومعتمِد بشري مسمّى على كل دمج.",
  "Named reviewer recorded per merge": "مراجع مسمّى يُسجَّل لكل دمج",
  "Ship, watch, and iterate": "أطلق وراقب وحسّن",
  "CI/CD, observability, and a weekly demo. Post-launch, AI helps triage logs and draft fixes — the fix still ships through the same gate.":
    "نشر مستمر (CI/CD) ومراقبة وعرض أسبوعي. بعد الإطلاق يساعد الذكاء الاصطناعي في فرز السجلات وصياغة الإصلاحات — ويمر الإصلاح عبر نقطة الاعتماد نفسها.",
  "Release sign-off by delivery lead": "اعتماد الإصدار من قائد التسليم",

  "What we commit to in writing": "ما نلتزم به كتابةً",
  "Your code and data stay yours": "شيفرتك وبياناتك تبقى ملكك",
  "We use business-tier tooling with training disabled. Client code and data are never contributed to a vendor training set, and secrets and personal data are redacted before any prompt.":
    "نستخدم أدوات بفئة الأعمال مع تعطيل التدريب. لا تُضاف شيفرة العميل أو بياناته أبداً إلى بيانات تدريب أي مزوّد، وتُحجب الأسرار والبيانات الشخصية قبل أي طلب.",
  "A human is accountable for every line": "إنسان مسؤول عن كل سطر",
  "Generated code carries no special status. It passes the same tests, review, and security checks, and a named engineer approves the merge.":
    "الشيفرة المولَّدة لا تحظى بمعاملة خاصة. تمر بالاختبارات والمراجعة والفحوص الأمنية نفسها، ويعتمد دمجها مهندس مسمّى.",
  "Licence and provenance checks": "فحص التراخيص ومصدر الشيفرة",
  "Dependency licences are scanned on every build and we keep a generation log per merge, so procurement and legal have an answer when they ask.":
    "تُفحص تراخيص المكتبات في كل بناء، ونحتفظ بسجل توليد لكل دمج، فيجد قسما المشتريات والشؤون القانونية جواباً حين يسألان.",
  "You can opt out entirely": "يمكنك الاستغناء عنه تماماً",
  "Choose the hand-crafted track and no generative tooling touches your project. You get a written attestation of a fully human-authored codebase.":
    "اختر المسار اليدوي ولن تلمس أي أداة توليدية مشروعك. وتحصل على إقرار مكتوب بأن الشيفرة كتبها بشر بالكامل.",

  "AI in your product": "الذكاء الاصطناعي في منتجك",
  "Capabilities we build for clients": "قدرات نبنيها لعملائنا",
  "Retrieval assistants (RAG)": "مساعدو الاسترجاع (RAG)",
  "Answers grounded in your own documents, with citations and permissions that respect who is asking.":
    "إجابات مستندة إلى مستنداتك أنت، مع ذكر المصادر وصلاحيات تراعي هوية السائل.",
  Citations: "ذكر المصادر",
  "Document extraction": "استخراج بيانات المستندات",
  "Invoices, contracts, and scanned paperwork turned into structured data, with a confidence threshold that routes uncertain cases to a human queue.":
    "تحويل الفواتير والعقود والأوراق الممسوحة إلى بيانات منظّمة، مع حد للثقة يحيل الحالات غير المؤكدة إلى قائمة مراجعة بشرية.",
  "Structured output": "مخرجات منظّمة",
  "Human-in-the-loop": "مراجعة بشرية ضمن المسار",
  "Workflow agents": "وكلاء سير العمل",
  "Multi-step automations that call your systems, log every action, and stop at the approval step you define.":
    "أتمتة متعددة الخطوات تتصل بأنظمتك، وتسجل كل إجراء، وتتوقف عند خطوة الموافقة التي تحددها.",
  "Tool use": "استخدام الأدوات",
  "Audit log": "سجل التدقيق",
  Approvals: "الموافقات",
  "Classification & triage": "التصنيف والفرز",
  "Routing for support tickets, leads, and claims — measured against a labelled set rather than a hunch.":
    "توجيه تذاكر الدعم والعملاء المحتملين والمطالبات — ويُقاس الأداء على بيانات مصنّفة لا على التخمين.",
  "Confidence scores": "درجات الثقة",
  "Search that understands intent": "بحث يفهم المقصود",
  "Semantic search over catalogues and knowledge bases, blended with the keyword filters your users already trust.":
    "بحث دلالي في الكتالوجات وقواعد المعرفة، مدمج مع فلاتر الكلمات المفتاحية التي يثق بها مستخدموك أصلاً.",
  "Hybrid search": "بحث هجين",
  Ranking: "الترتيب",
  "Evaluation & monitoring": "التقييم والمراقبة",
  "An eval suite built before the feature, plus dashboards for quality, latency, and cost per request after launch.":
    "حزمة تقييم تُبنى قبل الميزة، إضافة إلى لوحات تحكم للجودة وزمن الاستجابة وتكلفة كل طلب بعد الإطلاق.",
  "Eval sets": "مجموعات التقييم",
  Observability: "المراقبة التشغيلية",
  "Cost control": "ضبط التكلفة",

  "With AI or without": "بالذكاء الاصطناعي أو بدونه",
  "The same team, two delivery tracks": "الفريق نفسه، بمساري تسليم",
  "See what each track costs": "اطّلع على تكلفة كل مسار",
  "When we say no": "متى نقول لا",
  "AI is not always the answer": "الذكاء الاصطناعي ليس الحل دائماً",
  "We would rather lose the line item than ship a model where plain code belongs. These are the cases where we will tell you so on the first call.":
    "نفضّل أن نخسر البند على أن نسلّم نموذج ذكاء اصطناعي في موضع تكفيه شيفرة عادية. وهذه هي الحالات التي سنصارحك بها من المكالمة الأولى.",
  "The problem is a rules engine wearing an AI costume — deterministic code is cheaper and testable.":
    "حين تكون المشكلة محرك قواعد متنكّراً بزي الذكاء الاصطناعي — فالشيفرة الحتمية أرخص وقابلة للاختبار.",
  "There is no labelled data or evaluation set, and no appetite to build one.":
    "حين لا توجد بيانات مصنّفة أو مجموعة تقييم، ولا رغبة في بنائها.",
  "A wrong answer has no human in front of it and no way to appeal.":
    "حين لا يقف إنسان أمام الإجابة الخاطئة ولا توجد طريقة للاعتراض عليها.",
  "The value is a demo for a board meeting rather than a workflow someone will use on Monday.":
    "حين تكون القيمة عرضاً لاجتماع مجلس الإدارة لا سير عمل سيستخدمه أحد يوم الاثنين.",
  "AI-assisted versus hand-crafted delivery comparison": "مقارنة بين التسليم بمساعدة الذكاء الاصطناعي والتسليم اليدوي",

  // ── Work index (/work, WorkCatalog) ─────────────────────────
  "Published work you can check": "أعمال منشورة يمكنك التحقق منها",
  "{count} Android apps live on Google Play, plus live client sites. Open a project for the short note and, where it exists, the live link.":
    "{count} تطبيق Android منشور على Google Play، إضافة إلى مواقع عملاء مباشرة. افتح أي مشروع لقراءة نبذة مختصرة عنه، والرابط المباشر حيث يتوفر.",
  "Project types": "أنواع المشاريع",
  All: "الكل",
  Websites: "المواقع",
  Apps: "التطبيقات",
  "Best-looking sites first, then the apps by downloads.": "أجمل المواقع أولاً، ثم التطبيقات الأكثر تنزيلاً.",
  "Live sites for real businesses, best-looking first.": "مواقع مباشرة لشركات حقيقية، الأجمل أولاً.",
  "Most downloaded first.": "الأكثر تنزيلاً أولاً.",

  // ── Case-study industries ───────────────────────────────────
  "AI & photo": "الذكاء الاصطناعي والصور",
  Documents: "المستندات",
  Entertainment: "الترفيه",
  Food: "الأغذية",
  Health: "الصحة",
  Healthcare: "الرعاية الصحية",
  Hospitality: "الضيافة",
  Industrial: "الصناعة",
  Location: "تحديد المواقع",
  Maps: "الخرائط",
  Media: "الوسائط",
  Photo: "الصور",
  "Real estate": "العقارات",
  Sales: "المبيعات",
  Social: "التواصل الاجتماعي",
  "TV & casting": "التلفاز والبث",
  Travel: "السفر",
  Utilities: "أدوات مساعدة",

  // ── Case-study summaries ────────────────────────────────────
  "AI artwork from text prompts and style references.": "أعمال فنية بالذكاء الاصطناعي من أوصاف نصية ومراجع للأنماط.",
  "AI artwork, photo enhancement, and background removal.": "أعمال فنية بالذكاء الاصطناعي، وتحسين الصور، وإزالة الخلفية.",
  "AI enhancement, background erase, and collages.": "تحسين بالذكاء الاصطناعي، ومسح الخلفية، وتجميع الصور.",
  "AI image, video, and text creation.": "إنشاء الصور والفيديو والنصوص بالذكاء الاصطناعي.",
  "Arabic typing with keyboard themes and emoji.": "كتابة بالعربية مع سمات للوحة المفاتيح ورموز تعبيرية.",
  "Caller number lookup and location.": "البحث عن رقم المتصل وموقعه.",
  "Casts the phone screen to a TV.": "يعرض شاشة الهاتف على التلفاز.",
  "Clears water from the phone speaker with sound.": "يطرد الماء من سماعة الهاتف باستخدام الصوت.",
  "Clears water from the speaker and cleans the sound in one tap.": "يطرد الماء من السماعة وينقّي الصوت بلمسة واحدة.",
  "Controls a TV from the phone.": "يتحكم في التلفاز من الهاتف.",
  "Converts PDF files to Word.": "يحوّل ملفات PDF إلى Word.",
  "Finds a phone by clap or whistle.": "يعثر على الهاتف بالتصفيق أو الصفير.",
  "Forklift and warehouse equipment site.": "موقع للرافعات الشوكية ومعدات المستودعات.",
  "Frozen and prepared food site for Tempura Foods in Houston.": "موقع للأغذية المجمّدة والجاهزة لشركة Tempura Foods في هيوستن.",
  "Generates and previews tattoos.": "يصمم الوشوم ويعرض معاينة لها.",
  "HD and 4K video playback.": "تشغيل الفيديو بدقة HD و4K.",
  "HD and 4K wallpaper collections with live backgrounds.": "مجموعات خلفيات بدقة HD و4K مع خلفيات متحركة.",
  "HD media player with music and casting.": "مشغل وسائط بدقة HD مع الموسيقى والبث.",
  "Helps people find a home before it is listed on the market.": "يساعد الناس على إيجاد منزل قبل عرضه في السوق.",
  "Incoming-call themes and ringtones.": "سمات للمكالمات الواردة ونغمات رنين.",
  "Instagram DM automation with an AI agent that replies.": "أتمتة رسائل Instagram المباشرة بوكيل ذكاء اصطناعي يتولى الرد.",
  "Live flight status and tracking.": "حالة الرحلات الجوية وتتبعها لحظياً.",
  "Live product and shipping data pulled into a WordPress shop.": "بيانات المنتجات والشحن لحظياً داخل متجر WordPress.",
  "Location sharing for families.": "مشاركة الموقع بين أفراد العائلة.",
  "Logs blood pressure, heart rate, and BMI.": "يسجل ضغط الدم ونبض القلب ومؤشر كتلة الجسم.",
  "Media downloading with pause and resume.": "تنزيل الوسائط مع الإيقاف المؤقت والاستئناف.",
  "Name art, photo frames, and editing effects.": "زخرفة الأسماء وإطارات الصور ومؤثرات التحرير.",
  "On-screen spirit level.": "ميزان تسوية على الشاشة.",
  "One-time sales coaching built from real call transcripts.": "تدريب مبيعات لمرة واحدة مبني على نصوص مكالمات حقيقية.",
  "Opens documents and scans IDs.": "يفتح المستندات ويمسح بطاقات الهوية.",
  "Photo frames and patriotic templates.": "إطارات صور وقوالب وطنية.",
  "Satellite maps, traffic, a compass, famous places, and a world clock.":
    "خرائط بالأقمار الصناعية، وحركة المرور، وبوصلة، وأماكن شهيرة، وساعة عالمية.",
  "Scans and creates QR codes and barcodes.": "يمسح رموز QR والباركود وينشئها.",
  "Scans documents and builds PDFs.": "يمسح المستندات وينشئ ملفات PDF.",
  "Scans storage for deleted images, video, audio, and documents.": "يفحص الذاكرة بحثاً عن الصور والفيديو والصوتيات والمستندات المحذوفة.",
  "Selfie camera and portrait generation.": "كاميرا سيلفي وإنشاء صور شخصية.",
  "Shopify store for a beauty and lifestyle brand.": "متجر Shopify لعلامة تجارية في التجميل وأسلوب الحياة.",
  "Shopify store for a fashion and apparel brand.": "متجر Shopify لعلامة تجارية في الأزياء والملابس.",
  "Shopify storefront with a reworked layout, on-page SEO, and a faster load.":
    "واجهة متجر Shopify بتصميم مُعاد بناؤه، وتحسين لمحركات البحث داخل الصفحات، وتحميل أسرع.",
  "Sign-in portal for The Voice Actors Studio.": "بوابة تسجيل دخول لـ The Voice Actors Studio.",
  "Simulated incoming calls and video calls.": "محاكاة للمكالمات الواردة ومكالمات الفيديو.",
  "Translation across languages.": "ترجمة بين اللغات.",
  "Translation from text, voice, and photos.": "ترجمة من النصوص والصوت والصور.",
  "Video downloader published on Google Play.": "أداة تنزيل فيديو منشورة على Google Play.",
  "Voice modulation with pitch, reverb, and sharing.": "تعديل الصوت مع درجة النغمة والصدى والمشاركة.",
  "WordPress site for a B2B services company.": "موقع WordPress لشركة خدمات بين الشركات.",
  "WordPress site for a corporate legal practice.": "موقع WordPress لمكتب محاماة للشركات.",
  "WordPress site for a corporate services firm.": "موقع WordPress لشركة خدمات مؤسسية.",
  "WordPress site for a healthcare client.": "موقع WordPress لعميل في قطاع الرعاية الصحية.",
  "WordPress site for a marketing company.": "موقع WordPress لشركة تسويق.",
  "WordPress site for an education consultancy.": "موقع WordPress لشركة استشارات تعليمية.",

  // ── Added with the TF Incredible Apps + BuMayed listings ──
  Marketplace: "المتاجر الإلكترونية",
  "Record your voice, add funny effects, explore AI voices and prank sounds.": "سجّل صوتك وأضف مؤثرات طريفة واكتشف أصواتاً بالذكاء الاصطناعي وأصوات المقالب.",
  "A phone cleaner that clears junk, removes duplicate files and saves space.": "منظّف هاتف يحذف الملفات غير الضرورية والمكرّرة ويوفّر المساحة.",
  "Fast screen mirroring to a TV or PC, with video and photo casting in HD.": "عرض سريع لشاشة الهاتف على التلفاز أو الكمبيوتر، مع بث الفيديو والصور بجودة عالية.",
  "4K HD live wallpapers for the home and lock screen.": "خلفيات حية بدقة 4K للشاشة الرئيسية وشاشة القفل.",
  "Fart, horn and clipper sounds, your own prank sounds and a fake video call prank.": "أصوات مقالب وأبواق ومقصّات، مع إمكانية إضافة أصواتك ومقلب مكالمة فيديو وهمية.",
  "A UAE motors marketplace for cars, motorcycles, boats, number plates and real estate.": "سوق إلكتروني للمركبات في الإمارات للسيارات والدراجات النارية والقوارب واللوحات المميزة والعقارات.",

  // ── Solutions index and the dual-track delivery block ──────
  "Tell us what you're building — we ship it": "أخبرنا بما تريد بناءه — ونحن نُسلّمه",
  "Mobile apps, web platforms, AI features, MVPs, and the cloud they run on. Every engagement starts with a written scope and a fixed price.":
    "تطبيقات الجوال ومنصات الويب وميزات الذكاء الاصطناعي والنماذج الأولية، والبنية السحابية التي تعمل عليها. كل تعاقد يبدأ بنطاق عمل مكتوب وسعر ثابت.",
  "{title}, built by MZA Logics": "{title}، من تطوير MZA Logics",
  "Dual-Track Delivery Engine": "منظومة تسليم بمسارين",
  "Two Ways to Ship.": "طريقتان للتسليم.",
  "Zero Compromise on Quality.": "دون أي تنازل عن الجودة.",
  "Pick speed with senior review, or a fully hand-written track when policy forbids LLMs.":
    "اختر السرعة مع مراجعة مهندسين كبار، أو مساراً مكتوباً يدوياً بالكامل حين تمنع سياساتكم استخدام نماذج اللغة الكبيرة.",
  "AI-Driven (Speed & Value)": "بالذكاء الاصطناعي (سرعة وقيمة)",
  "100% Hand-Crafted (Enterprise)": "يدوي ١٠٠٪ (للمؤسسات)",
  "Recommended for Startups & Fast Growth": "موصى به للشركات الناشئة وسريعة النمو",
  "AI-Driven Development Pod": "فريق تطوير مدعوم بالذكاء الاصطناعي",
  "AI drafts. Senior architects review every line. You ship faster without giving up ownership.":
    "الذكاء الاصطناعي يكتب المسودة، والمعماريون الكبار يراجعون كل سطر. تُطلق أسرع دون أن تتنازل عن الملكية.",
  "2x to 3x Sprint Velocity": "سرعة إنجاز أعلى بمرتين إلى ثلاث مرات في كل دورة",
  "Automated Unit & E2E Testing": "اختبارات آلية للوحدات ومن البداية إلى النهاية",
  "100% Senior Human Code Review": "مراجعة بشرية ١٠٠٪ من مهندسين كبار",
  "Full IP Ownership from Day 1": "ملكية فكرية كاملة لك من اليوم الأول",
  "View AI Pod Pricing": "اطّلع على أسعار فريق الذكاء الاصطناعي",
  "Strict Enterprise Compliance & IP Isolation": "امتثال مؤسسي صارم وعزل للملكية الفكرية",
  "Hand-Crafted Engineering Pod": "فريق هندسي بكتابة يدوية",
  "No generated code. Written by named engineers. Built for regulated healthcare and finance.":
    "لا شيفرة مولّدة آلياً. يكتبها مهندسون معروفون بالاسم، ومصمم لقطاعي الرعاية الصحية والمالية الخاضعين للتنظيم.",
  "Zero AI LLM Assistance": "دون أي استعانة بنماذج اللغة الكبيرة",
  "Strict IP & NDA Isolation": "عزل صارم للملكية الفكرية واتفاقيات عدم الإفصاح",
  "HIPAA & SOC-2 Type II Ready": "جاهز لمتطلبات HIPAA وSOC-2 Type II",
  "Formal Verification Architecture": "بنية قائمة على التحقق الرسمي",
  "View Enterprise Pricing": "اطّلع على أسعار المؤسسات",
  "Human-Authored Clean Code": "شيفرة نظيفة مكتوبة بأيدٍ بشرية",
  "External AI Model Data Leakage": "تسرّب للبيانات إلى نماذج ذكاء اصطناعي خارجية",
  "Rigorous Quality & Security": "جودة وأمان صارمان",
  Dedicated: "مخصص",
  "Senior engineers": "مهندسون كبار",
  "Our Automated Quality Gates": "بوابات الجودة الآلية لدينا",
  "Faster first delivery on the AI track": "تسليم أول أسرع في مسار الذكاء الاصطناعي",
  "Merges with a named human reviewer": "دمج للشيفرة بمراجع بشري معروف بالاسم",
  "Client datasets used for vendor training": "بيانات عملاء استُخدمت لتدريب نماذج الموردين",
  "Delivery tracks — with AI or fully manual": "مسارا تسليم — بالذكاء الاصطناعي أو يدوي بالكامل",

  // ── Home page image descriptions ({title} is the project name) ──
  "{title} app for Android, built by MZA Logics": "تطبيق {title} لنظام Android، من تطوير MZA Logics",
  "{title} AI app, built by MZA Logics": "تطبيق {title} بالذكاء الاصطناعي، من تطوير MZA Logics",
  "{title} product, built by MZA Logics": "منتج {title}، من تطوير MZA Logics",
  "{title} — website by MZA Logics": "{title} — موقع من تطوير MZA Logics",
  "{title} — Android app by MZA Logics": "{title} — تطبيق Android من تطوير MZA Logics",
  "{title} — AI app by MZA Logics": "{title} — تطبيق ذكاء اصطناعي من تطوير MZA Logics",
};
