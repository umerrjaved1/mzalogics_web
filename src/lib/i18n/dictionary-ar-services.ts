/**
 * Arabic for the services pages. Same rules as dictionary-ar.ts: exact English
 * source string as the key, Gulf business register, dollar amounts unchanged.
 */
export const arServices: Record<string, string> = {
  // ── Shared across service and market pages ───────────────────
  "Have a Product or Engineering Challenge?": "هل لديك تحدٍّ في المنتج أو الهندسة؟",
  "Let's understand your requirements and identify the right technical approach.":
    "دعنا نفهم متطلباتك ونحدد النهج التقني المناسب.",
  "{count} on Google Play": "{count} على Google Play",
  "{count} of our apps are live on Google Play. These are the ones to open first.":
    "{count} من تطبيقاتنا منشورة على Google Play. هذه هي التطبيقات التي ننصح بفتحها أولاً.",
  "REST and GraphQL APIs": "واجهات REST وGraphQL البرمجية",
  "REST APIs": "واجهات REST البرمجية",
  "Post-launch fixes as agreed": "إصلاحات ما بعد الإطلاق حسب الاتفاق",
  "Store submission": "النشر في المتاجر",
  "Clickable prototype": "نموذج أولي تفاعلي",
  Breadcrumb: "مسار التنقل",
  "AI products we have shipped": "منتجات ذكاء اصطناعي أطلقناها",
  "Web platforms we have built": "منصات ويب بنيناها",
  "Products we have designed and built": "منتجات صممناها وبنيناها",
  "Products we took from idea to launch": "منتجات نقلناها من الفكرة إلى الإطلاق",
  "Work from the engineers you would hire": "أعمال المهندسين الذين ستتعاقد معهم",

  // ── Android App Development ─────────────────────────────────
  "Android App Development Company": "شركة تطوير تطبيقات Android",
  "Android apps built in Kotlin or Java with a written scope, weekly builds and store submission handled. Published Google Play work you can open and check.":
    "تطبيقات Android مبنية بلغة Kotlin أو Java بنطاق عمل مكتوب ونسخ أسبوعية، مع تولّي النشر في المتجر. أعمال منشورة على Google Play يمكنك فتحها والتحقق منها.",
  "Android is where MZA Logics has the most published work. We build native Android apps, plan for the range of screen sizes and OS versions your audience uses, and handle Play Console setup, review replies and post-launch fixes as part of the engagement. You get a build you can install at every agreed milestone.":
    "يمثّل Android المجال الذي تملك فيه MZA Logics أكبر عدد من الأعمال المنشورة. نبني تطبيقات Android أصلية، ونخطط لمختلف أحجام الشاشات وإصدارات النظام التي يستخدمها جمهورك، ونتولى إعداد Play Console والرد على المراجعات وإصلاحات ما بعد الإطلاق ضمن نطاق التعاقد. تحصل على نسخة قابلة للتثبيت عند كل مرحلة متفق عليها.",
  "A consumer app that has to run well on mid-range and older devices":
    "تطبيق للمستهلكين يجب أن يعمل بكفاءة على الأجهزة المتوسطة والأقدم",
  "A companion app for an existing web product or hardware device":
    "تطبيق مرافق لمنتج ويب قائم أو لجهاز مادي",
  "A utility or media app with offline use, background work or permissions-heavy features":
    "تطبيق خدمي أو وسائط يعمل دون اتصال أو في الخلفية أو يعتمد على صلاحيات كثيرة",
  "A rebuild of an Android app that has become hard to change":
    "إعادة بناء تطبيق Android أصبح تعديله صعباً",
  "Written scope covering features, screens, integrations and assumptions":
    "نطاق عمل مكتوب يغطي الميزات والشاشات والتكاملات والافتراضات",
  "Native Android build with an installable build for each agreed milestone":
    "تطوير Android أصلي مع نسخة قابلة للتثبيت لكل مرحلة متفق عليها",
  "Backend or API integration for the features in scope":
    "تكامل مع الخادم أو الواجهات البرمجية للميزات المشمولة في النطاق",
  "Google Play listing preparation, submission and review replies":
    "تجهيز صفحة التطبيق على Google Play ونشره والرد على المراجعات",
  "Hand-over of source code and build instructions under the signed agreement":
    "تسليم الشيفرة المصدرية وتعليمات البناء وفق الاتفاقية الموقعة",
  "We start by agreeing which Android versions and device classes matter for your users, then build the riskiest features first so surprises show up early. Each milestone produces an installable build you can test yourselves.":
    "نبدأ بالاتفاق على إصدارات Android وفئات الأجهزة المهمة لمستخدميك، ثم نبني الميزات الأعلى مخاطرة أولاً حتى تظهر المفاجآت مبكراً. وتنتج كل مرحلة نسخة قابلة للتثبيت يمكنكم اختبارها بأنفسكم.",
  "Scope and device-support decisions": "النطاق وقرارات دعم الأجهزة",
  "Design of the core flows": "تصميم المسارات الأساسية",
  "Feature milestones with installable builds": "مراحل الميزات مع نسخ قابلة للتثبيت",
  "Testing on real devices": "الاختبار على أجهزة حقيقية",
  "Play Console submission": "النشر عبر Play Console",
  "Native Android, or Flutter and React Native?": "Android أصلي، أم Flutter وReact Native؟",
  "If Android is your only target, or you need deep hardware and OS integration, native is usually the cleaner choice. If you need iOS as well, we compare native against a shared codebase on your specific features before recommending one.":
    "إذا كان Android هدفك الوحيد، أو كنت تحتاج إلى تكامل عميق مع العتاد ونظام التشغيل، فالتطوير الأصلي هو الخيار الأنظف عادةً. وإذا كنت تحتاج إلى iOS أيضاً، نقارن بين التطوير الأصلي والشيفرة المشتركة على ميزاتك تحديداً قبل أن نوصي بأحدهما.",
  "Do you publish the app to Google Play for us?": "هل تنشرون التطبيق على Google Play نيابةً عنا؟",
  "Yes, submission and review replies are part of the work. The Play developer account should stay in your organisation's name so you own the listing.":
    "نعم، النشر والرد على المراجعات جزء من العمل. ويجب أن يبقى حساب المطوّر على Play باسم مؤسستك حتى تملك صفحة التطبيق.",
  "Can you take over an existing Android app?": "هل يمكنكم تولّي تطبيق Android قائم؟",
  "We can review the code first and tell you in writing whether it is maintainable, needs targeted repair, or is cheaper to rebuild.":
    "يمكننا مراجعة الشيفرة أولاً وإبلاغك كتابياً ما إذا كانت قابلة للصيانة، أو تحتاج إلى إصلاح موجّه، أو أن إعادة بنائها أقل تكلفة.",

  // ── iOS App Development ─────────────────────────────────────
  "iOS App Development Services": "خدمات تطوير تطبيقات iOS",
  "iPhone and iPad apps built in Swift with a written scope, TestFlight builds at each milestone and App Store submission support.":
    "تطبيقات iPhone وiPad مبنية بلغة Swift بنطاق عمل مكتوب، ونسخ TestFlight عند كل مرحلة، ودعم للنشر على App Store.",
  "A customer-facing app where polish and platform conventions matter":
    "تطبيق موجّه للعملاء تهمّ فيه جودة التفاصيل والالتزام بأعراف المنصة",
  "A field or staff app distributed through TestFlight or Apple Business Manager":
    "تطبيق للفرق الميدانية أو الموظفين يُوزَّع عبر TestFlight أو Apple Business Manager",
  "An iOS version of a product that already exists on the web or Android":
    "نسخة iOS لمنتج موجود بالفعل على الويب أو Android",
  "Apps that use camera, location, notifications, payments or on-device features":
    "تطبيقات تستخدم الكاميرا أو الموقع أو الإشعارات أو المدفوعات أو ميزات الجهاز",
  "Written scope with the iOS versions and devices supported":
    "نطاق عمل مكتوب يحدد إصدارات iOS والأجهزة المدعومة",
  "Native Swift/SwiftUI build with TestFlight distribution":
    "تطوير أصلي بـ Swift/SwiftUI مع التوزيع عبر TestFlight",
  "API and backend integration for the features in scope":
    "تكامل مع الواجهات البرمجية والخادم للميزات المشمولة في النطاق",
  "App Store Connect setup, submission and review support":
    "إعداد App Store Connect والنشر ودعم المراجعة",
  "Source code hand-over under the signed agreement": "تسليم الشيفرة المصدرية وفق الاتفاقية الموقعة",
  "We design to Apple's interface conventions, get a testable build into TestFlight early, and treat App Store review requirements (privacy declarations, permissions wording, in-app purchase rules) as scope items rather than last-minute surprises.":
    "نصمم وفق أعراف واجهات Apple، ونوفّر نسخة قابلة للاختبار على TestFlight مبكراً، ونتعامل مع متطلبات مراجعة App Store (إفصاحات الخصوصية، وصياغة طلبات الصلاحيات، وقواعد الشراء داخل التطبيق) كبنود في النطاق لا كمفاجآت في اللحظة الأخيرة.",
  "Scope, devices and privacy decisions": "النطاق والأجهزة وقرارات الخصوصية",
  "Interface design and prototype": "تصميم الواجهة والنموذج الأولي",
  "Feature milestones via TestFlight": "مراحل الميزات عبر TestFlight",
  "Testing and review preparation": "الاختبار والتحضير للمراجعة",
  "App Store submission": "النشر على App Store",
  "Do you have iOS apps you can show?": "هل لديكم تطبيقات iOS يمكنكم عرضها؟",
  "Our published, publicly verifiable mobile work is mostly on Google Play. We do not list iOS projects here until they are approved for public display; ask us for relevant references on a call.":
    "معظم أعمالنا المنشورة للجوال والقابلة للتحقق علناً موجودة على Google Play. لا نعرض مشاريع iOS هنا قبل الموافقة على نشرها؛ اطلب منا مراجع ذات صلة خلال المكالمة.",
  "Who owns the Apple developer account?": "من يملك حساب المطوّر لدى Apple؟",
  "It should be registered to your organisation so the app and its listing stay under your control. We can guide the setup.":
    "يجب تسجيله باسم مؤسستك حتى يبقى التطبيق وصفحته تحت سيطرتك. ويمكننا إرشادك في الإعداد.",
  "Can the same team build Android as well?": "هل يمكن للفريق نفسه بناء نسخة Android أيضاً؟",
  "Yes. We will tell you whether two native apps or one shared codebase fits your feature list better.":
    "نعم. وسنخبرك أيهما يناسب قائمة ميزاتك أكثر: تطبيقان أصليان أم شيفرة مشتركة واحدة.",

  // ── Flutter App Development ─────────────────────────────────
  "Flutter App Development Company": "شركة تطوير تطبيقات Flutter",
  "One Flutter codebase for iOS and Android when it fits your product. Honest guidance on when Flutter is the right choice and when native is better.":
    "شيفرة Flutter واحدة لـ iOS وAndroid عندما تناسب منتجك. ونصيحة صريحة متى يكون Flutter الخيار الصحيح ومتى يكون التطوير الأصلي أفضل.",
  "A startup that needs both stores from one budget": "شركة ناشئة تحتاج إلى المتجرين بميزانية واحدة",
  "Apps with custom, branded interfaces and animation": "تطبيقات بواجهات مخصصة تحمل هوية العلامة مع حركات تفاعلية",
  "Internal or customer apps where feature parity across platforms matters more than platform-specific polish":
    "تطبيقات داخلية أو للعملاء يكون فيها تطابق الميزات بين المنصات أهم من اللمسات الخاصة بكل منصة",
  "Moving a prototype to a maintainable production codebase":
    "نقل نموذج أولي إلى شيفرة إنتاجية قابلة للصيانة",
  "Written scope and a platform-parity list": "نطاق عمل مكتوب وقائمة بتطابق الميزات بين المنصتين",
  "Single Flutter codebase for iOS and Android": "شيفرة Flutter واحدة لـ iOS وAndroid",
  "Native modules where a feature genuinely needs them": "وحدات أصلية حيث تحتاجها الميزة فعلاً",
  "Backend integration, store submission and hand-over": "التكامل مع الخادم والنشر في المتاجر والتسليم",
  "Before committing, we check your required features against what Flutter handles well. If a critical feature needs heavy native code, we say so in the scope rather than discovering it mid-build.":
    "قبل الالتزام، نطابق ميزاتك المطلوبة مع ما يتقنه Flutter. وإذا احتاجت ميزة أساسية إلى شيفرة أصلية كثيفة، نذكر ذلك في النطاق بدلاً من اكتشافه في منتصف التطوير.",
  "Riverpod / Bloc": "Riverpod / Bloc",
  "Platform channels": "قنوات المنصة (Platform channels)",
  "Feature fit check and scope": "التحقق من ملاءمة الميزات وتحديد النطاق",
  "Design system and prototype": "نظام التصميم والنموذج الأولي",
  "Shared-codebase feature milestones": "مراحل الميزات على الشيفرة المشتركة",
  "Testing on both platforms": "الاختبار على المنصتين",
  "Store submissions": "النشر في المتاجر",
  "When is Flutter the wrong choice?": "متى يكون Flutter خياراً خاطئاً؟",
  "When the product depends on deep, platform-specific hardware or OS features, or when your team already has strong native or React expertise you want to reuse.":
    "حين يعتمد المنتج على ميزات عميقة خاصة بعتاد المنصة أو نظام التشغيل، أو حين يملك فريقك خبرة قوية في التطوير الأصلي أو React وتريد الاستفادة منها.",
  "Is performance as good as native?": "هل الأداء بجودة التطبيقات الأصلية؟",
  "For most business and consumer apps it is entirely adequate. For graphics-intensive or hardware-bound products we would test a critical screen first and share the result.":
    "لمعظم تطبيقات الأعمال والمستهلكين يكون الأداء كافياً تماماً. أما المنتجات كثيفة الرسوميات أو المرتبطة بالعتاد، فنختبر شاشة حرجة أولاً ونشاركك النتيجة.",

  // ── React Native Development ────────────────────────────────
  "React Native Development Services": "خدمات تطوير تطبيقات React Native",
  "React Native apps for teams that already use React and TypeScript on the web. Share logic and skills across web and mobile.":
    "تطبيقات React Native للفرق التي تستخدم React وTypeScript على الويب. شارك المنطق والمهارات بين الويب والجوال.",
  "Extending an existing React web app to iOS and Android": "توسيع تطبيق ويب قائم مبني بـ React إلى iOS وAndroid",
  "Products where web and mobile share API clients and business logic":
    "منتجات يتشارك فيها الويب والجوال عملاء الواجهات البرمجية ومنطق الأعمال",
  "Teams that want in-house developers to be able to maintain the mobile app":
    "فرق تريد أن يتمكن مطوروها الداخليون من صيانة تطبيق الجوال",
  "Written scope and shared-code strategy": "نطاق عمل مكتوب واستراتيجية للشيفرة المشتركة",
  "TypeScript React Native app for iOS and Android": "تطبيق React Native بـ TypeScript لـ iOS وAndroid",
  "API integration and authentication": "التكامل مع الواجهات البرمجية والمصادقة",
  "OTA update setup where appropriate, store submission, hand-over":
    "إعداد التحديثات عبر الهواء (OTA) حيث يناسب، والنشر في المتاجر، والتسليم",
  "We agree up front which code is shared with the web product and which is mobile-specific, keep dependencies deliberately small, and document native modules so your team is not locked out of upgrades.":
    "نتفق مسبقاً على الشيفرة المشتركة مع منتج الويب وتلك الخاصة بالجوال، ونُبقي الاعتماديات قليلة عن قصد، ونوثّق الوحدات الأصلية حتى لا يُحرم فريقك من الترقيات.",
  "Shared-code and platform scope": "نطاق الشيفرة المشتركة والمنصات",
  "Navigation and design system": "التنقل ونظام التصميم",
  "Feature milestones with test builds": "مراحل الميزات مع نسخ اختبارية",
  "Device testing": "الاختبار على الأجهزة",
  "Can you work with our existing React team?": "هل يمكنكم العمل مع فريق React الحالي لدينا؟",
  "Yes. We can build alongside your engineers, follow your repository conventions and hand over with documentation they can run.":
    "نعم. يمكننا البناء جنباً إلى جنب مع مهندسيك، واتباع أعراف مستودعك، والتسليم مع توثيق يمكنهم العمل به.",
  "Expo or bare React Native?": "Expo أم React Native المجرّد؟",
  "We choose per project. Expo speeds up most apps; bare workflows are used when a native dependency requires them. The trade-off is explained in the scope.":
    "نختار حسب كل مشروع. يسرّع Expo معظم التطبيقات، ونلجأ إلى سير العمل المجرّد حين تتطلبه اعتمادية أصلية. ونشرح المفاضلة في النطاق.",

  // ── Custom Web Application Development ──────────────────────
  "Portals, dashboards and internal systems built to fit how your business works, with source code in your repository from day one.":
    "بوابات ولوحات تحكم وأنظمة داخلية مبنية لتناسب طريقة عمل نشاطك، والشيفرة المصدرية في مستودعك من اليوم الأول.",
  "A customer or partner portal with logins and role-based access":
    "بوابة للعملاء أو الشركاء مع تسجيل دخول وصلاحيات حسب الأدوار",
  "An internal dashboard replacing spreadsheet-based reporting":
    "لوحة تحكم داخلية تحل محل التقارير القائمة على جداول البيانات",
  "A workflow or approval system for operations teams": "نظام لسير العمل أو الموافقات لفرق العمليات",
  "A marketplace or booking platform with payments": "سوق إلكتروني أو منصة حجوزات مع مدفوعات",
  "Written scope with roles, workflows and integrations": "نطاق عمل مكتوب يحدد الأدوار وسير العمل والتكاملات",
  "Responsive web application and admin interface": "تطبيق ويب متجاوب وواجهة إدارة",
  "Authentication and permissions designed for your roles": "مصادقة وصلاحيات مصممة وفق أدوار فريقك",
  "Integrations with the systems in scope (payments, CRM, email)":
    "تكاملات مع الأنظمة المشمولة في النطاق (المدفوعات، وإدارة علاقات العملاء، والبريد الإلكتروني)",
  "Code in your repository, deployment support and hand-over": "الشيفرة في مستودعك، ودعم النشر، والتسليم",
  "We map your real workflow before choosing technology, build the highest-value path first, and put it in front of the people who will use it before the rest is built.":
    "نرسم سير عملك الحقيقي قبل اختيار التقنية، ونبني المسار الأعلى قيمة أولاً، ونضعه أمام من سيستخدمه قبل بناء البقية.",
  "Python (Django, FastAPI)": "Python (Django، FastAPI)",
  "Workflow mapping and written scope": "رسم سير العمل ونطاق العمل المكتوب",
  "Design and clickable prototype": "التصميم ونموذج أولي تفاعلي",
  "Core workflow build and review": "بناء سير العمل الأساسي ومراجعته",
  "Remaining features and integrations": "الميزات والتكاملات المتبقية",
  "Testing and launch": "الاختبار والإطلاق",
  "Support period as agreed": "فترة الدعم حسب الاتفاق",
  "Which technology will you use?": "ما التقنية التي ستستخدمونها؟",
  "The one that fits your product and the team who will maintain it: typically Next.js, Laravel or Python. We explain the reasoning in the scope.":
    "التقنية التي تناسب منتجك والفريق الذي سيتولى صيانته: عادةً Next.js أو Laravel أو Python. ونشرح الأسباب في النطاق.",
  "Can we start with a small first release?": "هل يمكننا البدء بإصدار أول صغير؟",
  "Yes, and we recommend it. A prioritised first release gets real feedback before you commit to the full scope.":
    "نعم، وننصح بذلك. فالإصدار الأول المرتّب حسب الأولويات يجمع ملاحظات حقيقية قبل أن تلتزم بالنطاق الكامل.",
  "Can you integrate with our existing systems?": "هل يمكنكم التكامل مع أنظمتنا الحالية؟",
  "Usually yes, if they expose an API or database access. We confirm what is feasible during scoping.":
    "غالباً نعم، إذا كانت توفر واجهة برمجية أو وصولاً إلى قاعدة البيانات. ونؤكد ما هو ممكن أثناء تحديد النطاق.",

  // ── SaaS Development ────────────────────────────────────────
  "SaaS Product Development Partner": "شريك تطوير منتجات SaaS",
  "Multi-tenant SaaS products engineered for subscriptions, accounts, permissions and growth, from first release to scale-up.":
    "منتجات SaaS متعددة المستأجرين مصممة للاشتراكات والحسابات والصلاحيات والنمو، من الإصدار الأول حتى التوسع.",
  "A new SaaS product moving from validated idea to a paid first release":
    "منتج SaaS جديد ينتقل من فكرة مُثبتة إلى إصدار أول مدفوع",
  "An existing tool being turned into a multi-customer subscription product":
    "أداة قائمة تتحول إلى منتج اشتراكات لعملاء متعددين",
  "A SaaS product whose early codebase now slows every release":
    "منتج SaaS أصبحت شيفرته المبكرة تبطئ كل إصدار",
  "Written scope including tenancy, roles and billing approach":
    "نطاق عمل مكتوب يشمل نموذج المستأجرين والأدوار وطريقة الفوترة",
  "Account, authentication and permission foundations": "أسس الحسابات والمصادقة والصلاحيات",
  "Subscription and payment integration": "تكامل الاشتراكات والمدفوعات",
  "Admin tooling and basic usage reporting": "أدوات الإدارة وتقارير الاستخدام الأساسية",
  "Hand-over documentation and deployment pipeline": "توثيق التسليم ومسار النشر",
  "We decide the data and tenancy model first, because it is the hardest thing to change later. Features are then built in order of customer value, with release-by-release scope agreements.":
    "نحدد نموذج البيانات والمستأجرين أولاً، لأنه أصعب ما يمكن تغييره لاحقاً. ثم تُبنى الميزات حسب قيمتها للعملاء، مع اتفاقيات نطاق لكل إصدار.",
  "Product and tenancy definition": "تعريف المنتج ونموذج المستأجرين",
  "Foundations: accounts, roles, billing": "الأسس: الحسابات والأدوار والفوترة",
  "Core feature milestones": "مراحل الميزات الأساسية",
  "Beta with real users": "نسخة تجريبية مع مستخدمين حقيقيين",
  "Launch and monitoring set-up": "الإطلاق وإعداد المراقبة",
  "Do you help define the product, or only build it?": "هل تساعدون في تعريف المنتج أم تبنونه فقط؟",
  "Both. If the scope is still open, a scope and prototype stage comes first so the build is based on decisions, not guesses.":
    "الأمران معاً. إذا كان النطاق لا يزال مفتوحاً، تأتي مرحلة النطاق والنموذج الأولي أولاً حتى يقوم البناء على قرارات لا على تخمينات.",
  "Who owns the SaaS code and data?": "من يملك شيفرة منتج SaaS وبياناته؟",
  "Ownership of approved deliverables is set out in the signed agreement. Your customer data stays in infrastructure you control.":
    "تحدد الاتفاقية الموقعة ملكية المخرجات المعتمدة. وتبقى بيانات عملائك في بنية تحتية تتحكم بها أنت.",

  // ── MVP Development ─────────────────────────────────────────
  "MVP Development for Founders and Product Teams": "تطوير الحد الأدنى من المنتج للمؤسسين وفرق المنتجات",
  "Define the smallest product that can test your idea, then build it. Prioritised first-release scope, prototype and a build estimate you can plan around.":
    "حدّد أصغر منتج يمكنه اختبار فكرتك، ثم ابنِه. نطاق للإصدار الأول مرتّب حسب الأولويات، ونموذج أولي، وتقدير للتطوير يمكنك التخطيط على أساسه.",
  "A founder validating a product before raising or spending more":
    "مؤسس يتحقق من منتجه قبل جمع التمويل أو إنفاق المزيد",
  "A company testing a new internal or customer-facing product":
    "شركة تختبر منتجاً جديداً داخلياً أو موجّهاً للعملاء",
  "A prototype that now needs to become something real users can use":
    "نموذج أولي يحتاج الآن إلى أن يصبح منتجاً يستخدمه مستخدمون حقيقيون",
  "Prioritised first-release scope with exclusions made explicit":
    "نطاق للإصدار الأول مرتّب حسب الأولويات مع توضيح الاستثناءات صراحةً",
  "Key user flows and design for the agreed screens": "مسارات المستخدم الرئيسية وتصميم الشاشات المتفق عليها",
  "Build milestones with a written estimate": "مراحل التطوير مع تقدير مكتوب",
  "A working first release when you decide to proceed": "إصدار أول يعمل فعلاً حين تقرر المضي قدماً",
  "We cut scope aggressively, write down what is deliberately left out, and get a clickable prototype in front of real users before engineering begins.":
    "نقلّص النطاق بحزم، ونوثّق ما استُبعد عن قصد، ونضع نموذجاً أولياً تفاعلياً أمام مستخدمين حقيقيين قبل بدء الهندسة.",
  "Product definition": "تعريف المنتج",
  "Prototype of agreed screens": "نموذج أولي للشاشات المتفق عليها",
  "Estimate and milestone plan": "التقدير وخطة المراحل",
  "Build of the first release": "بناء الإصدار الأول",
  "Launch and feedback loop": "الإطلاق ودورة الملاحظات",
  "What is the scope and prototype sprint?": "ما هي دورة النطاق والنموذج الأولي؟",
  "A product-definition and prototype engagement, not a complete software development project. See the pricing page for the current approved terms, exclusions and conditions.":
    "تعاقد لتعريف المنتج وبناء نموذج أولي، وليس مشروع تطوير برمجيات متكاملاً. راجع صفحة الأسعار للاطلاع على الشروط والاستثناءات والأحكام المعتمدة حالياً.",
  "How long does an MVP take?": "كم يستغرق بناء الحد الأدنى من المنتج؟",
  "That depends on the approved scope, so we do not quote timelines before one exists. The estimate and milestones come out of the definition stage.":
    "يعتمد ذلك على النطاق المعتمد، لذا لا نحدد جداول زمنية قبل وجوده. ويخرج التقدير والمراحل من مرحلة التعريف.",
  "Can the prototype be reused in the build?": "هل يمكن إعادة استخدام النموذج الأولي في التطوير؟",
  "The designs usually carry straight into development. Whether prototype code is reused depends on how it was built; we tell you honestly.":
    "تنتقل التصاميم عادةً مباشرةً إلى التطوير. أما إعادة استخدام شيفرة النموذج الأولي فتعتمد على طريقة بنائه، وسنخبرك بصراحة.",

  // ── AI Product Development ──────────────────────────────────
  "AI Product Development Company": "شركة تطوير منتجات الذكاء الاصطناعي",
  "Add AI capabilities to your product with permissions, citations, evaluation and human review designed in, not bolted on afterwards.":
    "أضف قدرات الذكاء الاصطناعي إلى منتجك مع صلاحيات واستشهاد بالمصادر وتقييم ومراجعة بشرية مدمجة في التصميم، لا مضافة لاحقاً.",
  "An assistant that answers questions from your documents and shows sources":
    "مساعد يجيب عن الأسئلة من مستنداتك ويعرض المصادر",
  "Extracting structured data from forms, invoices or emails with a review queue":
    "استخراج بيانات منظمة من النماذج أو الفواتير أو رسائل البريد مع قائمة مراجعة",
  "AI image or media features inside a consumer app": "ميزات صور أو وسائط بالذكاء الاصطناعي داخل تطبيق للمستهلكين",
  "Adding AI search or summaries to an existing product": "إضافة بحث أو ملخصات بالذكاء الاصطناعي إلى منتج قائم",
  "Use-case definition and a decision on whether AI is the right tool":
    "تحديد حالة الاستخدام وقرار ما إذا كان الذكاء الاصطناعي هو الأداة المناسبة",
  "Model and architecture selection with reasons": "اختيار النموذج والبنية مع ذكر الأسباب",
  "Evaluation set so you can measure quality over time": "مجموعة تقييم لقياس الجودة بمرور الوقت",
  "Permissions, logging and human-review paths where needed": "الصلاحيات والسجلات ومسارات المراجعة البشرية عند الحاجة",
  "Integration into your product and hand-over": "الدمج في منتجك والتسليم",
  "We begin with the evaluation criteria: what a good answer looks like and what a failure costs. That determines the architecture, not the other way round. AI-assisted engineering is reviewed by a named engineer before anything merges.":
    "نبدأ بمعايير التقييم: كيف تبدو الإجابة الجيدة وكم يكلّف الإخفاق. فهذا ما يحدد البنية، لا العكس. ويراجع مهندس محدد بالاسم أي عمل هندسي بمساعدة الذكاء الاصطناعي قبل دمجه.",
  "LLM APIs": "واجهات LLM البرمجية",
  "Retrieval (RAG)": "الاسترجاع (RAG)",
  "Vector databases": "قواعد البيانات المتجهية",
  "Evaluation tooling": "أدوات التقييم",
  "Use case and success criteria": "حالة الاستخدام ومعايير النجاح",
  "Prototype against real sample data": "نموذج أولي على عينات بيانات حقيقية",
  "Evaluation and iteration": "التقييم والتحسين المتكرر",
  "Integration, permissions and logging": "الدمج والصلاحيات والسجلات",
  "Launch with monitoring": "الإطلاق مع المراقبة",
  "How do you handle accuracy and hallucination?": "كيف تتعاملون مع الدقة والهلوسة؟",
  "We design for it: answers cite sources, uncertain cases go to a person, and an evaluation set tracks quality. We do not promise perfect accuracy.":
    "نصمم لذلك مسبقاً: تستشهد الإجابات بمصادرها، وتُحال الحالات غير المؤكدة إلى شخص، وتتابع مجموعة تقييم الجودة. ولا نعد بدقة مثالية.",
  "Where does our data go?": "أين تذهب بياناتنا؟",
  "That depends on the model provider and hosting you choose. We document the data flow so your own security and legal review can assess it. We do not make compliance claims on your behalf.":
    "يعتمد ذلك على مزوّد النموذج والاستضافة اللذين تختارهما. نوثّق مسار البيانات حتى تتمكن فرق الأمن والشؤون القانونية لديك من تقييمه. ولا نقدّم ادعاءات امتثال نيابةً عنك.",
  "Is AI always the right answer?": "هل الذكاء الاصطناعي هو الحل الصحيح دائماً؟",
  "No. If a rules-based or conventional approach solves the problem more reliably, we will say so.":
    "لا. إذا كان نهج قائم على القواعد أو نهج تقليدي يحل المشكلة بموثوقية أعلى، فسنقول ذلك.",

  // ── AI Automation and Agentic AI ────────────────────────────
  "AI Automation and Agentic AI Development": "تطوير الأتمتة بالذكاء الاصطناعي والوكلاء الأذكياء",
  "Automate repetitive business operations with AI agents and workflows that log every action and hand uncertain cases to a person.":
    "أتمت العمليات المتكررة بوكلاء ذكاء اصطناعي وسير عمل يسجّل كل إجراء ويحيل الحالات غير المؤكدة إلى شخص.",
  "Triage and routing of inbound requests, emails or tickets": "فرز الطلبات أو رسائل البريد أو التذاكر الواردة وتوجيهها",
  "Moving and reconciling data across disconnected systems": "نقل البيانات ومطابقتها بين أنظمة غير مترابطة",
  "Drafting responses or reports that a person approves": "صياغة ردود أو تقارير يعتمدها شخص",
  "Back-office processes that currently depend on manual checks":
    "عمليات المكاتب الخلفية التي تعتمد حالياً على التدقيق اليدوي",
  "Process mapping to find what is safe and worthwhile to automate":
    "رسم العمليات لتحديد ما هو آمن ومجدٍ أتمتته",
  "Agent or workflow built against your systems and APIs": "وكيل أو سير عمل مبني على أنظمتك وواجهاتك البرمجية",
  "Defined permissions and an action log": "صلاحيات محددة وسجل للإجراءات",
  "Human approval steps where the cost of error is high": "خطوات موافقة بشرية حيث تكون تكلفة الخطأ مرتفعة",
  "Monitoring and hand-over documentation": "المراقبة وتوثيق التسليم",
  "We automate a narrow process end to end first, measure it against how your team does it today, and widen only when it holds up. Agents get the least access they need.":
    "نؤتمت أولاً عملية محدودة من البداية إلى النهاية، ونقيسها مقارنةً بطريقة أداء فريقك لها اليوم، ولا نوسّع النطاق إلا حين تثبت جدواها. ويحصل الوكلاء على أدنى صلاحيات يحتاجونها.",
  "Workflow engines": "محركات سير العمل",
  "REST APIs and webhooks": "واجهات REST البرمجية وwebhooks",
  Queues: "طوابير المهام",
  "Process mapping and risk review": "رسم العمليات ومراجعة المخاطر",
  "Narrow automation pilot": "تجربة أتمتة محدودة النطاق",
  "Measurement against current process": "القياس مقارنةً بالعملية الحالية",
  "Extension and integration": "التوسعة والتكامل",
  "Monitoring and hand-over": "المراقبة والتسليم",
  "What stops an agent from doing something harmful?": "ما الذي يمنع الوكيل من القيام بعمل ضار؟",
  "Scoped permissions, action logging, approval steps for sensitive actions, and limits on what systems it can touch. Autonomy is added gradually.":
    "صلاحيات محددة النطاق، وتسجيل للإجراءات، وخطوات موافقة للإجراءات الحساسة، وحدود للأنظمة التي يمكنه الوصول إليها. وتُمنح الاستقلالية تدريجياً.",
  "Which processes are good candidates?": "ما العمليات المرشحة للأتمتة؟",
  "High-volume, rule-based work with clear inputs and outputs, where an occasional escalation to a person is acceptable.":
    "الأعمال كثيرة التكرار والقائمة على القواعد بمدخلات ومخرجات واضحة، حيث يكون التصعيد العرضي إلى شخص مقبولاً.",

  // ── Backend and API Development ─────────────────────────────
  "Backend and API Development Services": "خدمات تطوير الخوادم والواجهات البرمجية",
  "APIs and backend systems that connect your applications and data reliably, documented so your team and partners can build on them.":
    "واجهات برمجية وأنظمة خوادم تربط تطبيقاتك وبياناتك بموثوقية، وموثّقة حتى يتمكن فريقك وشركاؤك من البناء عليها.",
  "A backend for a new mobile or web product": "خادم لمنتج جديد على الجوال أو الويب",
  "Connecting CRM, accounting, payments and operations tools":
    "ربط أنظمة إدارة علاقات العملاء والمحاسبة والمدفوعات وأدوات العمليات",
  "A public or partner API for your platform": "واجهة برمجية عامة أو للشركاء لمنصتك",
  "Refactoring a slow or fragile backend": "إعادة هيكلة خادم بطيء أو هش",
  "API design and written specification": "تصميم الواجهة البرمجية ومواصفات مكتوبة",
  "Implementation with automated tests": "التنفيذ مع اختبارات آلية",
  "Authentication, authorisation and rate limiting": "المصادقة والتفويض وتحديد معدل الطلبات",
  "Integration with third-party services": "التكامل مع خدمات الأطراف الخارجية",
  "Documentation and deployment pipeline": "التوثيق ومسار النشر",
  "We agree the API contract first so front-end and mobile teams can work in parallel, then build with tests around the behaviour you depend on.":
    "نتفق على عقد الواجهة البرمجية أولاً حتى تعمل فرق الواجهات الأمامية والجوال بالتوازي، ثم نبني مع اختبارات تغطي السلوك الذي تعتمد عليه.",
  "Node.js / TypeScript": "Node.js / TypeScript",
  "Laravel (PHP)": "Laravel (PHP)",
  "Requirements and API contract": "المتطلبات وعقد الواجهة البرمجية",
  "Core endpoints and data model": "نقاط الوصول الأساسية ونموذج البيانات",
  Integrations: "التكاملات",
  "Testing and security review of the code we write": "اختبار الشيفرة التي نكتبها ومراجعتها أمنياً",
  "Deployment and documentation": "النشر والتوثيق",
  "Can you work with a backend we already have?": "هل يمكنكم العمل على خادم لدينا بالفعل؟",
  "Yes. We review it, document what we find and extend or refactor it as agreed.":
    "نعم. نراجعه، ونوثّق ما نجده، ثم نوسّعه أو نعيد هيكلته حسب الاتفاق.",
  "REST or GraphQL?": "REST أم GraphQL؟",
  "REST is our default for simplicity; we recommend GraphQL where clients genuinely need flexible queries.":
    "نعتمد REST افتراضياً لبساطته، ونوصي بـ GraphQL حين يحتاج العملاء فعلاً إلى استعلامات مرنة.",

  // ── UI/UX Design ────────────────────────────────────────────
  "UI/UX Design for Apps and Web Platforms": "تصميم واجهات وتجربة المستخدم للتطبيقات ومنصات الويب",
  "Research, user flows and developer-ready Figma designs for web and mobile products, built to be implemented rather than admired.":
    "بحث ومسارات مستخدم وتصاميم Figma جاهزة للمطورين لمنتجات الويب والجوال، مصممة لتُنفَّذ لا لتُعرض فقط.",
  "Designing a new product before development starts": "تصميم منتج جديد قبل بدء التطوير",
  "Redesigning an existing interface that confuses users": "إعادة تصميم واجهة قائمة تُربك المستخدمين",
  "Creating a design system so a growing product stays consistent": "إنشاء نظام تصميم ليبقى المنتج المتنامي متسقاً",
  "User flows and wireframes": "مسارات المستخدم والمخططات الأولية",
  "High-fidelity designs for the agreed screens": "تصاميم عالية الدقة للشاشات المتفق عليها",
  "Component-based Figma files with states": "ملفات Figma قائمة على المكوّنات مع حالاتها",
  "Design system basics: colour, type, spacing, components": "أساسيات نظام التصميم: الألوان والخطوط والمسافات والمكوّنات",
  "We design the main flows first, test them with a clickable prototype, and only then polish. Designers and engineers review together so nothing is designed that cannot be built.":
    "نصمم المسارات الرئيسية أولاً، ونختبرها بنموذج أولي تفاعلي، ثم نصقلها بعد ذلك. ويراجع المصممون والمهندسون معاً حتى لا يُصمَّم ما لا يمكن بناؤه.",
  "Design systems": "أنظمة التصميم",
  Prototyping: "النماذج الأولية",
  "Accessibility review": "مراجعة سهولة الوصول",
  "Responsive design": "التصميم المتجاوب",
  "Goals, users and flows": "الأهداف والمستخدمون والمسارات",
  "Wireframes and review": "المخططات الأولية والمراجعة",
  "High-fidelity design": "تصميم عالي الدقة",
  "Developer handoff": "التسليم للمطورين",
  "Can we hire you for design only?": "هل يمكننا التعاقد معكم للتصميم فقط؟",
  "Yes. Designs are delivered in Figma and can be built by your own team or another vendor.":
    "نعم. تُسلَّم التصاميم على Figma ويمكن أن يبنيها فريقك أو أي مزوّد آخر.",
  "Do you design for right-to-left languages?": "هل تصممون للغات التي تُكتب من اليمين إلى اليسار؟",
  "We can design RTL layouts. Arabic copy itself should be written or reviewed by a fluent speaker.":
    "يمكننا تصميم واجهات من اليمين إلى اليسار. أما النصوص العربية نفسها فيجب أن يكتبها أو يراجعها متحدث متمكن.",

  // ── Dedicated Engineering Teams ─────────────────────────────
  "Dedicated Software Engineers and Teams": "مهندسو برمجيات وفرق مخصصة",
  "Add named engineers to your team on a monthly basis, working in your repository, tools and rituals, with direct communication.":
    "أضف مهندسين محددين بالاسم إلى فريقك على أساس شهري، يعملون في مستودعك وأدواتك واجتماعاتك، بتواصل مباشر.",
  "Extending a product team during a build-heavy period": "توسيع فريق المنتج خلال فترة تطوير مكثفة",
  "Adding mobile, backend or QA skills you lack in-house":
    "إضافة مهارات الجوال أو الخوادم أو ضمان الجودة التي لا تتوفر داخلياً",
  "An agency needing reliable delivery capacity for client work": "وكالة تحتاج إلى قدرة تنفيذ موثوقة لأعمال عملائها",
  "Named engineers with agreed skills and seniority": "مهندسون محددون بالاسم بمهارات وخبرة متفق عليها",
  "Work in your repositories, tickets and communication channels": "العمل في مستودعاتك وتذاكرك وقنوات تواصلك",
  "Regular progress updates and a single point of contact": "تحديثات منتظمة عن التقدم ونقطة تواصل واحدة",
  "Replacement and continuity arrangements as agreed in the contract":
    "ترتيبات الاستبدال واستمرارية العمل حسب ما يتفق عليه العقد",
  "We start with a defined first project or sprint so working practices are proven before the engagement grows. Roles, overlap hours and review expectations are written down.":
    "نبدأ بمشروع أول أو دورة عمل محددة حتى تثبت أساليب العمل قبل أن يتوسع التعاقد. وتُوثَّق الأدوار وساعات العمل المشتركة وتوقعات المراجعة كتابياً.",
  "Mobile (Android, iOS, Flutter, React Native)": "الجوال (Android، iOS، Flutter، React Native)",
  "Web (React, Next.js, Laravel, Python)": "الويب (React، Next.js، Laravel، Python)",
  "Backend and API": "الخوادم والواجهات البرمجية",
  "QA and test automation": "ضمان الجودة وأتمتة الاختبارات",
  "Skills and overlap-hours agreement": "الاتفاق على المهارات وساعات العمل المشتركة",
  "Onboarding to your tools": "الانضمام إلى أدواتك",
  "First delivery sprint": "أول دورة تسليم",
  "Ongoing review and adjustment": "مراجعة وتعديل مستمران",
  "Can your engineers work our time zone hours?": "هل يمكن لمهندسيكم العمل وفق ساعات منطقتنا الزمنية؟",
  "We work Pakistan Standard Time (UTC+5) and agree overlap hours with your team. Overlap depends on your time zone and is set during onboarding.":
    "نعمل بتوقيت باكستان الرسمي (UTC+5) ونتفق مع فريقك على ساعات عمل مشتركة. وتعتمد هذه الساعات على منطقتك الزمنية وتُحدَّد أثناء بدء العمل.",
  "How is pricing set?": "كيف تُحدَّد الأسعار؟",
  "Rates depend on role and seniority. See the talent page for the currently published rates, or ask for a written quote.":
    "تعتمد الأسعار على الدور ومستوى الخبرة. راجع صفحة المواهب للاطلاع على الأسعار المنشورة حالياً، أو اطلب عرض سعر مكتوباً.",

  // ── Application Maintenance and DevOps ──────────────────────
  "Application Maintenance and DevOps Support": "دعم صيانة التطبيقات وعمليات DevOps",
  "Keep live applications updated, monitored and deployable: bug fixes, OS and dependency updates, CI/CD pipelines and cloud infrastructure.":
    "حافظ على تطبيقاتك العاملة محدّثة ومراقَبة وقابلة للنشر: إصلاح الأعطال، وتحديثات النظام والاعتماديات، ومسارات CI/CD، والبنية السحابية.",
  "An app that needs updates for new Android or iOS releases": "تطبيق يحتاج إلى تحديثات لإصدارات Android أو iOS الجديدة",
  "A web product with no automated deployment or monitoring": "منتج ويب دون نشر آلي أو مراقبة",
  "A business-critical system whose original developer has left": "نظام حيوي للأعمال غادر مطوّره الأصلي",
  "Initial review of the code, infrastructure and risks": "مراجعة أولية للشيفرة والبنية التحتية والمخاطر",
  "Bug fixes and dependency and platform updates": "إصلاح الأعطال وتحديث الاعتماديات والمنصات",
  "CI/CD pipeline and repeatable deployments": "مسار CI/CD وعمليات نشر قابلة للتكرار",
  "Monitoring and error reporting set-up": "إعداد المراقبة والإبلاغ عن الأخطاء",
  "Written maintenance scope agreed in advance": "نطاق صيانة مكتوب متفق عليه مسبقاً",
  "We begin with a written review of what we have inherited, fix the highest-risk issues first, and then agree a maintenance scope that matches how much change your product actually needs.":
    "نبدأ بمراجعة مكتوبة لما تسلّمناه، ونصلح المشكلات الأعلى خطورة أولاً، ثم نتفق على نطاق صيانة يتناسب مع حجم التغيير الذي يحتاجه منتجك فعلاً.",
  "Linux hosting": "استضافة Linux",
  "Sentry-style error monitoring": "مراقبة الأخطاء على غرار Sentry",
  "Review and risk report": "المراجعة وتقرير المخاطر",
  "Priority fixes": "الإصلاحات ذات الأولوية",
  "Pipeline and monitoring set-up": "إعداد المسار والمراقبة",
  "Ongoing maintenance as agreed": "صيانة مستمرة حسب الاتفاق",
  "Can you maintain an application someone else built?": "هل يمكنكم صيانة تطبيق بناه طرف آخر؟",
  "Yes. We review it first and tell you what condition it is in before agreeing a maintenance scope.":
    "نعم. نراجعه أولاً ونبلغك بحالته قبل الاتفاق على نطاق الصيانة.",
  "Do you offer uptime guarantees?": "هل تقدمون ضمانات لوقت التشغيل؟",
  "Any service levels are defined in a written agreement for a specific system; we do not publish generic uptime promises.":
    "تُحدَّد أي مستويات خدمة في اتفاقية مكتوبة لنظام بعينه، ولا ننشر وعوداً عامة بوقت التشغيل.",

  // ── Illustration text (DeviceMockup scenes on service pages) ─
  "Total Balance": "إجمالي الرصيد",
  "this month": "هذا الشهر",
  Send: "إرسال",
  Request: "طلب",
  "Top up": "شحن الرصيد",
  More: "المزيد",
  "Recent activity": "آخر العمليات",
  "See all": "عرض الكل",
  "Cloud Services": "خدمات سحابية",
  "Studio Retainer": "عقد استوديو شهري",
  Inbound: "وارد",
  Subscription: "اشتراك",
  "Claims assistant": "مساعد المطالبات",
  "What is the waiting period on policy NF-2041?": "ما فترة الانتظار في الوثيقة NF-2041؟",
  "14 days after issue. Cited from §3.2 of the policy pack.": "14 يوماً من تاريخ الإصدار. مقتبس من البند §3.2 في ملف الوثيقة.",
  "Human review on low confidence": "مراجعة بشرية عند انخفاض الثقة",
  "Illustration of an online storefront": "رسم توضيحي لمتجر إلكتروني",
  "Illustration of a company website": "رسم توضيحي لموقع شركة",
  "Illustration of a mobile banking app on a phone": "رسم توضيحي لتطبيق مصرفي على الهاتف",
  "Illustration of a web operations dashboard": "رسم توضيحي للوحة تحكم تشغيلية على الويب",
  "Illustration of an AI assistant answering with citations": "رسم توضيحي لمساعد ذكاء اصطناعي يجيب مع ذكر المصادر",
  "Illustration of a design system board with palette, type scale, and components":
    "رسم توضيحي للوحة نظام تصميم تضم الألوان وتدرج الخطوط والمكوّنات",
  "Illustration of a two-week MVP plan: spec, build, launch":
    "رسم توضيحي لخطة منتج أولي لمدة أسبوعين: المواصفات، فالبناء، فالإطلاق",
  "Illustration of a multi-region cloud status view": "رسم توضيحي لعرض حالة السحابة عبر عدة مناطق",
  "Illustration of a CMS editor with a publish button": "رسم توضيحي لمحرر نظام إدارة محتوى مع زر النشر",
  "Illustration of a software product interface": "رسم توضيحي لواجهة منتج برمجي",
  "Illustration of the two kinds of product MZA Logics builds: a web operations dashboard and a mobile banking app":
    "رسم توضيحي لنوعَي المنتجات التي تبنيها MZA Logics: لوحة تحكم تشغيلية على الويب وتطبيق مصرفي على الجوال",

  // ── Markets ─────────────────────────────────────────────────
  "United Arab Emirates": "الإمارات العربية المتحدة",
  // Bottom navigation in the banking-app illustration.
  Home: "الرئيسية",
  Cards: "البطاقات",
  Stats: "الإحصاءات",
  You: "حسابي",
  Cited: "موثّق بالمصدر",
};
