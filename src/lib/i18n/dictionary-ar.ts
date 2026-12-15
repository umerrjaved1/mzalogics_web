/**
 * Arabic (Modern Standard, Gulf business register) keyed by the exact English
 * source string. Anything missing falls back to English, so a page can be
 * translated one surface at a time without breaking.
 *
 * Prices stay as "$1,234" tokens on purpose: the money layer rewrites them
 * into the visitor's currency after translation.
 *
 * Proper nouns (MZA Logics, Flutter, Next.js, Figma, Android…) stay in Latin
 * script, which is how Gulf technology buyers read them.
 */
import { arServices } from "./dictionary-ar-services.ts";
import { arSolutions } from "./dictionary-ar-solutions.ts";
import { arCompany } from "./dictionary-ar-company.ts";
import { arWork } from "./dictionary-ar-work.ts";

export const ar: Record<string, string> = {
  // Page bodies live in their own files so each area can be reviewed on its own.
  // They come first, so an entry below always wins over a duplicate there.
  ...arServices,
  ...arSolutions,
  ...arCompany,
  ...arWork,

  // ── Navigation ──────────────────────────────────────────────
  Solutions: "الحلول",
  Work: "أعمالنا",
  Pricing: "الأسعار",
  About: "من نحن",
  Contact: "تواصل معنا",
  Team: "الفريق",
  Careers: "الوظائف",
  Insights: "مقالات ورؤى",
  "Book a Call": "احجز مكالمة",
  Book: "احجز",
  "Book a call": "احجز مكالمة",
  "Book a Discovery Call": "احجز مكالمة استكشافية",
  "Book a discovery call": "احجز مكالمة استكشافية",
  "All solutions": "جميع الحلول",
  "Work with us": "اعمل معنا",
  "Standout client sites": "أبرز مواقع العملاء",
  "Most downloaded apps": "التطبيقات الأكثر تنزيلاً",
  downloads: "تنزيل",
  "Live on Google Play": "متاح على Google Play",
  "See what we have shipped": "شاهد ما أنجزناه",
  "Real apps and client sites you can open and review.": "تطبيقات حقيقية ومواقع عملاء يمكنك فتحها ومراجعتها.",
  "All practices": "جميع التخصصات",
  "Skip to content": "انتقل إلى المحتوى",
  "Open menu": "فتح القائمة",
  "Close menu": "إغلاق القائمة",
  Language: "اللغة",
  Region: "المنطقة",
  "Country and currency": "الدولة والعملة",

  "Mobile app development": "تطوير تطبيقات الجوال",
  "iOS and Android, native or Flutter": "iOS وAndroid، أصلي أو Flutter",
  "Custom web development": "تطوير مواقع ومنصات الويب المخصصة",
  "Dashboards and platforms that scale": "لوحات تحكم ومنصات قابلة للتوسع",
  "AI-driven development": "التطوير المدعوم بالذكاء الاصطناعي",
  "LLM features with a human gate": "ميزات الذكاء الاصطناعي بمراجعة بشرية",
  "UI/UX design": "تصميم واجهات وتجربة المستخدم",
  "Research, flows, and design systems": "بحث ومسارات المستخدم وأنظمة التصميم",
  "MVP & prototyping": "النماذج الأولية والحد الأدنى من المنتج",
  "Validate the idea in weeks": "اختبر فكرتك خلال أسابيع",
  "Maintenance & DevOps": "الصيانة وعمليات DevOps",
  "CI/CD, observability, and SLAs": "النشر المستمر والمراقبة واتفاقيات مستوى الخدمة",
  "CMS development": "تطوير أنظمة إدارة المحتوى",
  "Editable sites your team owns": "مواقع يديرها فريقك بنفسه",
  "Hire our engineers": "وظّف مهندسينا",
  "Dedicated specialists, billed monthly": "مختصون مخصصون بفوترة شهرية",
  "Project rescue": "إنقاذ المشاريع",
  "Audit and stabilise a stalled build": "تدقيق وتثبيت مشروع متعثر",
  "Pricing & plans": "الأسعار والباقات",
  FAQ: "الأسئلة الشائعة",
  Privacy: "الخصوصية",
  Terms: "الشروط",
  Sitemap: "خريطة الموقع",

  // ── Brand / footer ──────────────────────────────────────────
  "Mobile apps, web platforms, and AI features — built by senior engineers.":
    "تطبيقات جوال ومنصات ويب وميزات ذكاء اصطناعي — يبنيها مهندسون كبار.",
  "AI-driven or fully hand-crafted delivery — your call, same standards.":
    "تنفيذ مدعوم بالذكاء الاصطناعي أو مكتوب يدوياً بالكامل — القرار لك، والمعايير واحدة.",
  Company: "الشركة",
  Resources: "المصادر",
  "Our Email": "البريد الإلكتروني",
  "Our Phone": "الهاتف",
  WhatsApp: "واتساب",
  "Message us": "راسلنا",
  "Our Address": "العنوان",
  Hours: "ساعات العمل",
  "Mon-Fri, 9:00-18:00 PKT (UTC+5)": "الاثنين–الجمعة، 9:00–18:00 بتوقيت باكستان (UTC+5)",
  "All rights reserved.": "جميع الحقوق محفوظة.",
  "Now booking new product builds": "نستقبل الآن مشاريع منتجات جديدة",
  "144 G Block, D.H.A. Main Blvd, Sector G DHA Phase 1": "144 G Block, D.H.A. Main Blvd, Sector G DHA Phase 1",

  // ── Home: hero ──────────────────────────────────────────────
  "Ship your app, web platform, or AI feature": "أطلق تطبيقك أو منصة الويب أو ميزة الذكاء الاصطناعي",
  "in weeks": "خلال أسابيع",
  "MZA Logics is a software development agency building mobile apps, web applications, and AI-powered solutions — with defined scopes, transparent delivery, and code ownership from day one.":
    "MZA Logics شركة تطوير برمجيات تبني تطبيقات الجوال وتطبيقات الويب وحلول الذكاء الاصطناعي — بنطاق عمل واضح، وتسليم شفاف، وملكية كاملة للشيفرة منذ اليوم الأول.",
  "See the work": "شاهد أعمالنا",
  "Products shipped": "منتج تم إطلاقه",
  "Building since": "نعمل منذ",
  "Reply within": "الرد خلال",

  // ── Home: solutions ─────────────────────────────────────────
  "What we build": "ما الذي نبنيه",
  "Apps, platforms, and AI — shipped in weeks": "تطبيقات ومنصات وذكاء اصطناعي — تُطلق خلال أسابيع",
  "Mobile apps, web platforms, AI features, MVPs, and the cloud they run on. Open any one to see what you get, how long it takes, and what it costs.":
    "تطبيقات جوال ومنصات ويب وميزات ذكاء اصطناعي ونماذج أولية والسحابة التي تعمل عليها. افتح أي تخصص لتعرف ما ستحصل عليه ومدته وتكلفته.",
  "Mobile apps": "تطبيقات الجوال",
  "40 of our apps are live on Google Play.": "40 من تطبيقاتنا منشورة على Google Play.",
  "Web platforms": "منصات الويب",
  "Dashboards and stores your team runs all day.": "لوحات تحكم ومتاجر يعتمد عليها فريقك طوال اليوم.",
  "AI in the product": "الذكاء الاصطناعي داخل المنتج",
  "Answers with citations, a human on doubt.": "إجابات موثّقة بالمصادر، ومراجعة بشرية عند الشك.",
  "MVP in 2–4 weeks": "نموذج أولي خلال 2–4 أسابيع",
  "Spec, build, launch — one fixed price.": "تحديد النطاق، البناء، الإطلاق — بسعر ثابت واحد.",
  "Cloud & SLA": "السحابة واتفاقيات الخدمة",
  "Regions live. Rollback ready.": "مناطق تعمل. والتراجع جاهز.",
  "Industries we ship in:": "القطاعات التي نعمل فيها:",
  "Healthcare & life sciences": "الرعاية الصحية وعلوم الحياة",
  "E-commerce & retail": "التجارة الإلكترونية والتجزئة",
  "SaaS & B2B platforms": "منصات SaaS وB2B",
  "Education & eLearning": "التعليم والتعلّم الإلكتروني",

  // ── CTA band / dock / trust ─────────────────────────────────
  "Tell us what you want to build": "أخبرنا بما تريد أن تبنيه",
  "Book a 20-minute call or send a short brief. You get a written scope and a fixed price — we reply within one business day.":
    "احجز مكالمة مدتها 20 دقيقة أو أرسل ملخصاً موجزاً. ستحصل على نطاق عمل مكتوب وسعر ثابت — ونرد خلال يوم عمل واحد.",
  "Book a 20-minute call": "احجز مكالمة 20 دقيقة",
  "Fixed written scope and price": "نطاق عمل مكتوب وسعر ثابت",
  "NDA before project details": "اتفاقية سرية قبل تفاصيل المشروع",
  "You own the code and IP": "أنت تملك الشيفرة والملكية الفكرية",
  "Reply within one business day": "الرد خلال يوم عمل واحد",
  "Lock the reduced rate. 20 minutes. No deck required.": "ثبّت السعر المخفض. 20 دقيقة. دون عرض تقديمي.",
  "Talk to an engineer. 20 minutes. No deck required.": "تحدث مع مهندس. 20 دقيقة. دون عرض تقديمي.",
  "Dismiss lead offer": "إغلاق العرض",
  "Offer · 30% off through 31 Mar": "العرض · خصم 30% حتى 31 مارس",
  "Talk to an engineer": "تحدث مع مهندس",
  "Lock the reduced rate": "ثبّت السعر المخفض",
  "20-minute call. No deck required.": "مكالمة مدتها 20 دقيقة. دون عرض تقديمي.",

  // ── Promo ───────────────────────────────────────────────────
  "30% off": "خصم 30%",
  "30% off till 31 Mar": "خصم 30% حتى 31 مارس",
  "Limited-time offer": "عرض لفترة محدودة",
  "30% off studio rates through 31 Mar 2027": "خصم 30% على أسعار الاستوديو حتى 31 مارس 2027",
  "Same engineers and the same review gates. Sign by 31 March and lock the reduced starting rate on any plan.":
    "المهندسون أنفسهم وبوابات المراجعة نفسها. وقّع قبل 31 مارس وثبّت سعر البداية المخفض على أي باقة.",
  "Ends 31 Mar 2027": "ينتهي في 31 مارس 2027",
  "Lock this rate": "ثبّت هذا السعر",
  "Free 30-minute discovery call": "مكالمة استكشافية مجانية مدتها 30 دقيقة",
  "Extra 30 days of fixes on Launch and Growth": "30 يوماً إضافية من الإصلاحات في باقتي الإطلاق والنمو",
  "No lock-in after the first milestone": "لا التزام بعد المرحلة الأولى",
  "See the plans": "اطّلع على الباقات",

  // ── Pricing: page chrome ────────────────────────────────────
  "Choose how your software gets built": "اختر كيف يُبنى برنامجك",
  "Every engagement runs on the same team and the same review gates. The only decision is whether AI handles the repetitive work — which changes the timeline and the hours, not the standard.":
    "كل مشروع يعمل به الفريق نفسه وبوابات المراجعة نفسها. القرار الوحيد هو هل يتولى الذكاء الاصطناعي الأعمال المتكررة — وهذا يغيّر المدة والساعات، لا المعيار.",
  "You get a fixed quote against a written scope after a free discovery call.":
    "ستحصل على عرض سعر ثابت مقابل نطاق عمل مكتوب بعد مكالمة استكشافية مجانية.",
  "Before any work starts": "قبل بدء أي عمل",
  "Your written scope": "نطاق عملك المكتوب",
  "Fixed price": "سعر ثابت",
  "Named deliverables, screen by screen": "مخرجات محددة بالاسم، شاشة بشاشة",
  "Timeline with weekly demos": "جدول زمني مع عروض أسبوعية",
  "One fixed number — no hourly drift": "رقم ثابت واحد — دون انحراف بالساعات",
  "Changes quoted in writing first": "أي تغيير يُسعَّر كتابياً أولاً",
  "Signed by both sides — then the build starts.": "يوقّعه الطرفان — ثم يبدأ البناء.",
  "Pricing: Plans, Pods & Sprint Rates": "الأسعار: الباقات والفرق المخصصة وأسعار السبرنت",
  "Included on both tracks": "مشمول في المسارين",
  "Never a line item, always in the box": "ليس بنداً إضافياً، بل مشمول دائماً",
  "Track comparison": "مقارنة المسارين",
  "With AI or without, line by line": "مع الذكاء الاصطناعي أو بدونه، بنداً بنداً",
  "Add-ons & retainers": "الإضافات والاشتراكات الشهرية",
  "Ongoing capacity, priced monthly": "طاقة عمل مستمرة بتسعير شهري",
  "Not sure which track fits?": "لست متأكداً أي مسار يناسبك؟",
  "Send us the scope. We will tell you honestly whether AI saves you money on this particular project — and quote both ways if it is close.":
    "أرسل لنا نطاق المشروع. سنخبرك بصدق هل يوفّر الذكاء الاصطناعي عليك في هذا المشروع تحديداً — وسنقدّم عرضين إذا كان الفارق صغيراً.",
  "Two ways to build. You pick.": "طريقتان للبناء. والاختيار لك.",
  "Same engineers, same standards, same review gates. The difference is whether AI does the repetitive work — and what that saves you in time and budget.":
    "المهندسون أنفسهم والمعايير نفسها وبوابات المراجعة نفسها. الفرق هو هل يتولى الذكاء الاصطناعي الأعمال المتكررة — وكم يوفّر ذلك من الوقت والميزانية.",
  "See full pricing": "عرض الأسعار كاملة",
  "Talk through your scope": "ناقش نطاق مشروعك",
  "Delivery track": "مسار التنفيذ",
  "Most chosen": "الأكثر اختياراً",
  Timeline: "المدة",
  "Best for:": "الأنسب لـ:",
  "Start this plan": "ابدأ هذه الباقة",
  "Cost to the visitor": "التكلفة",

  // ── Pricing: tracks ─────────────────────────────────────────
  "With AI": "مع الذكاء الاصطناعي",
  "Without AI": "بدون الذكاء الاصطناعي",
  "Fastest to launch": "الأسرع إطلاقاً",
  "Maximum control": "أقصى درجات التحكم",
  "Hand-crafted development": "التطوير المكتوب يدوياً",
  "Our engineers lead; AI does the repetitive work. Scaffolding, boilerplate, test drafts, migrations, and documentation are generated inside our pipeline, then reviewed line by line by a named senior engineer before anything merges. You get the same standard of code in fewer hours.":
    "مهندسونا يقودون، والذكاء الاصطناعي يتولى الأعمال المتكررة. الهياكل الأولية والشيفرة المتكررة ومسودات الاختبارات وعمليات الترحيل والتوثيق تُولَّد داخل خط عملنا، ثم يراجعها سطراً بسطر مهندس أول معروف بالاسم قبل أي دمج. تحصل على المستوى نفسه من الجودة في ساعات أقل.",
  "~30-40% fewer billable hours on comparable scope": "ساعات عمل أقل بنحو 30-40% لنطاق مماثل",
  "Working prototype in the first week on most projects": "نموذج عمل أولي في الأسبوع الأول لمعظم المشاريع",
  "Generated code passes the same tests, review, and threat model": "الشيفرة المولَّدة تجتاز الاختبارات والمراجعة ونموذج التهديدات نفسها",
  "Full audit trail of what was generated and who approved it": "سجل تدقيق كامل لما جرى توليده ومن اعتمده",
  "Every line written by an MZA engineer, no code generation in the pipeline. Choose this when policy, procurement, licensing, or IP rules require it — or when you simply want a human author for every file. Same team, same standards, more hours on the clock.":
    "كل سطر يكتبه مهندس من MZA، ودون أي توليد آلي للشيفرة في خط العمل. اختر هذا المسار عندما تفرضه السياسات أو المشتريات أو التراخيص أو قواعد الملكية الفكرية — أو عندما تريد ببساطة كاتباً بشرياً لكل ملف. الفريق نفسه والمعايير نفسها، مع ساعات أكثر.",
  "No generative tooling anywhere in the delivery pipeline": "لا أدوات توليد آلي في أي مرحلة من خط التسليم",
  "Written attestation of a fully human-authored codebase": "إقرار كتابي بأن الشيفرة مكتوبة بشرياً بالكامل",
  "Clean-room IP provenance for legal and procurement review": "توثيق نظيف لمصدر الملكية الفكرية للمراجعة القانونية والمشتريات",
  "Typically 30-40% longer and priced accordingly": "أطول عادةً بنسبة 30-40% ويُسعَّر وفق ذلك",

  // ── Pricing: tiers ──────────────────────────────────────────
  Launch: "الإطلاق",
  Growth: "النمو",
  Enterprise: "المؤسسات",
  "MVPs, pilots, and single-purpose apps": "نماذج أولية وتجارب تشغيلية وتطبيقات لغرض واحد",
  "Production platforms with real users": "منصات إنتاجية بمستخدمين حقيقيين",
  "Multi-team systems and AI products": "أنظمة متعددة الفرق ومنتجات ذكاء اصطناعي",
  "Multi-team, audit-heavy systems": "أنظمة متعددة الفرق وعالية متطلبات التدقيق",
  "Fixed scope, starting at": "نطاق ثابت، ابتداءً من",
  "Typical engagement, starting at": "المشروع المعتاد، ابتداءً من",
  "Quoted after architecture review": "يُسعَّر بعد مراجعة البنية",
  "2-4 weeks": "2-4 أسابيع",
  "6-10 weeks": "6-10 أسابيع",
  "12 weeks+": "12 أسبوعاً أو أكثر",
  "4-6 weeks": "4-6 أسابيع",
  "10-16 weeks": "10-16 أسبوعاً",
  "16 weeks+": "16 أسبوعاً أو أكثر",
  "Founders validating an idea with real users": "مؤسسون يختبرون فكرتهم مع مستخدمين حقيقيين",
  "Teams replacing spreadsheets or scaling a live product": "فرق تستبدل جداول البيانات أو توسّع منتجاً قائماً",
  "Operators with compliance, scale, or AI feature needs": "جهات تشغيلية لديها متطلبات امتثال أو توسع أو ميزات ذكاء اصطناعي",
  "Founders with IP or policy constraints from day one": "مؤسسون لديهم قيود ملكية فكرية أو سياسات منذ البداية",
  "Regulated teams that need human-authored code on record": "فرق خاضعة للتنظيم تحتاج شيفرة موثّقة بأنها بشرية",
  "Enterprises with strict vendor and audit requirements": "مؤسسات لديها متطلبات صارمة للموردين والتدقيق",
  "1 senior engineer + designer, part-time delivery lead": "مهندس أول + مصمم، ومدير تسليم بدوام جزئي",
  "2-3 engineers, designer, QA, delivery lead": "2-3 مهندسين، مصمم، ضمان جودة، مدير تسليم",
  "Dedicated pod: 4+ engineers, AI lead, QA, DevOps, delivery": "فريق مخصص: 4+ مهندسين، قائد ذكاء اصطناعي، ضمان جودة، DevOps، تسليم",
  "Dedicated pod: 4+ engineers, QA, DevOps, delivery lead": "فريق مخصص: 4+ مهندسين، ضمان جودة، DevOps، مدير تسليم",
  "Discovery workshop and written scope": "ورشة استكشاف ونطاق عمل مكتوب",
  "Up to 8 core screens, UI/UX included": "حتى 8 شاشات أساسية، مع التصميم",
  "AI-assisted build with human review on every diff": "بناء بمساعدة الذكاء الاصطناعي مع مراجعة بشرية لكل تعديل",
  "Auth, essential backend, and one integration": "تسجيل الدخول والخلفية الأساسية وتكامل واحد",
  "Store or web launch + 30 days of fixes": "إطلاق على المتجر أو الويب + 30 يوماً من الإصلاحات",
  "Everything in Launch": "كل ما في باقة الإطلاق",
  "Custom modules, dashboards, and role-based access": "وحدات مخصصة ولوحات تحكم وصلاحيات حسب الدور",
  "Automated test suite and CI/CD pipeline": "اختبارات آلية وخط نشر مستمر CI/CD",
  "Third-party integrations (CRM, payments, cloud)": "تكاملات مع أطراف ثالثة (CRM، مدفوعات، سحابة)",
  "Performance budget and observability dashboards": "ميزانية أداء ولوحات مراقبة",
  "90 days of priority support": "90 يوماً من الدعم ذي الأولوية",
  "Everything in Growth": "كل ما في باقة النمو",
  "Custom architecture and threat model": "بنية مخصصة ونموذج تهديدات",
  "AI features: retrieval, agents, evals, guardrails": "ميزات الذكاء الاصطناعي: الاسترجاع والوكلاء والتقييم وضوابط الأمان",
  "SSO, audit logging, and data-residency options": "تسجيل دخول موحد وسجلات تدقيق وخيارات إقامة البيانات",
  "Load testing and disaster-recovery rehearsal": "اختبار الأحمال وتجربة التعافي من الكوارث",
  "SLA-backed maintenance and roadmap planning": "صيانة بضمان اتفاقية مستوى الخدمة وتخطيط خارطة الطريق",
  "Fully hand-written codebase with attestation": "شيفرة مكتوبة يدوياً بالكامل مع إقرار كتابي",
  "Hand-written test suite and CI/CD pipeline": "اختبارات مكتوبة يدوياً وخط نشر مستمر CI/CD",
  "Architecture decision records for every major choice": "سجلات قرارات معمارية لكل خيار رئيسي",
  "Custom architecture, threat model, and security review": "بنية مخصصة ونموذج تهديدات ومراجعة أمنية",
  "Contributor-level provenance records for the full codebase": "سجلات منشأ على مستوى كل مساهم لكامل الشيفرة",

  // ── Pricing: track comparison table ─────────────────────────
  "Who writes the code": "من يكتب الشيفرة",
  "Engineers direct AI, then review and refactor every diff": "المهندسون يوجّهون الذكاء الاصطناعي ثم يراجعون ويحسّنون كل تعديل",
  "MZA engineers, every line, no generation": "مهندسو MZA، كل سطر، دون توليد آلي",
  "Typical timeline": "المدة المعتادة",
  "2-10 weeks for most scopes": "2-10 أسابيع لمعظم النطاقات",
  "4-16 weeks for the same scope": "4-16 أسبوعاً للنطاق نفسه",
  "Indicative cost": "التكلفة التقريبية",
  Baseline: "الأساس",
  "Roughly 1.4x the AI track": "نحو 1.4 ضعف مسار الذكاء الاصطناعي",
  "Hourly rate": "السعر بالساعة",
  "$10 / hour blended": "$10 / ساعة (متوسط)",
  "Human review": "المراجعة البشرية",
  "Mandatory named reviewer on every merge": "مراجع معروف بالاسم إلزامياً عند كل دمج",
  "Standard peer review on every merge": "مراجعة أقران معتادة عند كل دمج",
  "Test coverage target": "هدف تغطية الاختبارات",
  "Same target, tests drafted by AI and hardened by QA": "الهدف نفسه، اختبارات يصوغها الذكاء الاصطناعي ويحكمها فريق الجودة",
  "Same target, tests written by QA": "الهدف نفسه، اختبارات يكتبها فريق الجودة",
  "IP provenance": "منشأ الملكية الفكرية",
  "Generation log per merge, licence scan on dependencies": "سجل توليد لكل دمج وفحص تراخيص للمكتبات",
  "Clean-room attestation, contributor-level records": "إقرار بيئة نظيفة وسجلات على مستوى المساهمين",
  "Your data in AI tools": "بياناتك في أدوات الذكاء الاصطناعي",
  "Never used for vendor training; redaction before any prompt": "لا تُستخدم أبداً لتدريب مزوّد؛ وتُحجب البيانات الحساسة قبل أي طلب",
  "Not applicable — no AI tooling used": "غير منطبق — لا نستخدم أدوات ذكاء اصطناعي",
  "Best when": "الأنسب عندما",
  "Speed and budget matter and you want AI features in the product": "السرعة والميزانية مهمتان وتريد ميزات ذكاء اصطناعي في المنتج",
  "Policy, procurement, or licensing rules out generated code": "تمنع السياسات أو المشتريات أو التراخيص الشيفرة المولَّدة",
  Dimension: "البند",
  "AI track": "مسار الذكاء الاصطناعي",
  "Hand-crafted track": "مسار الكتابة اليدوية",

  // ── Pricing: included on every engagement ───────────────────
  "A written scope with named deliverables before work starts": "نطاق عمل مكتوب بمخرجات محددة قبل بدء العمل",
  "Weekly demo, written status note, and access to the board": "عرض أسبوعي وملاحظة حالة مكتوبة وصلاحية الاطلاع على لوحة المهام",
  "Source code in your repository from day one": "الشيفرة المصدرية في مستودعك منذ اليوم الأول",
  "Automated tests and CI/CD on every project": "اختبارات آلية ونشر مستمر في كل مشروع",
  "Accessibility and performance checks before launch": "فحوصات إتاحة وأداء قبل الإطلاق",
  "Full IP transfer on final payment": "نقل الملكية الفكرية كاملةً عند الدفعة الأخيرة",
  "Your 20% start payment back if the first milestone misses the written scope":
    "استرداد دفعة البداية (20%) إذا لم تطابق المرحلة الأولى النطاق المكتوب",

  // ── Pricing: add-ons ────────────────────────────────────────
  "Dedicated engineer": "مهندس مخصص",
  "$1,010 / month": "$1,010 / شهرياً",
  "$1,440 / month": "$1,440 / شهرياً",
  "One senior engineer embedded in your team, full-time, minimum one month. Add the AI-assisted pipeline at no extra rate.":
    "مهندس أول واحد ضمن فريقك بدوام كامل، لمدة شهر على الأقل. ويمكن إضافة خط العمل المدعوم بالذكاء الاصطناعي دون أي زيادة في السعر.",
  "Dedicated pod": "فريق مخصص",
  "From $3,590 / month": "ابتداءً من $3,590 / شهرياً",
  "From $5,130 / month": "ابتداءً من $5,130 / شهرياً",
  "Three to five people — engineering, design, QA, delivery — running your roadmap as a unit with a fixed monthly cost.":
    "من ثلاثة إلى خمسة أشخاص — هندسة وتصميم وجودة وتسليم — ينفّذون خارطة طريقك كوحدة واحدة بتكلفة شهرية ثابتة.",
  "Maintenance & DevOps retainer": "اشتراك الصيانة وDevOps",
  "From $210 / month": "ابتداءً من $210 / شهرياً",
  "From $300 / month": "ابتداءً من $300 / شهرياً",
  "Monitoring, security patching, dependency updates, store releases, and a monthly health report.":
    "مراقبة وتحديثات أمنية وتحديث المكتبات وإصدارات المتاجر وتقرير صحي شهري.",
  "AI feature sprint": "سبرنت ميزة ذكاء اصطناعي",
  "$1,570 / 3 weeks": "$1,570 / 3 أسابيع",
  "$2,240 / 3 weeks": "$2,240 / 3 أسابيع",
  "A scoped AI capability in your existing product: retrieval, assistant, extraction, or classification — with an eval suite you keep.":
    "قدرة ذكاء اصطناعي محددة النطاق داخل منتجك القائم: استرجاع أو مساعد أو استخراج أو تصنيف — مع مجموعة تقييم تحتفظ بها.",
  "Product design sprint": "سبرنت تصميم المنتج",
  "$700 / 2 weeks": "$700 / أسبوعان",
  "$1,000 / 2 weeks": "$1,000 / أسبوعان",
  "Research, flows, and a clickable high-fidelity prototype you can put in front of users or investors.":
    "بحث ومسارات استخدام ونموذج أولي عالي الدقة قابل للنقر يمكنك عرضه على المستخدمين أو المستثمرين.",
  "Code & architecture audit": "تدقيق الشيفرة والبنية",
  "$340 fixed": "$340 سعر ثابت",
  "$490 fixed": "$490 سعر ثابت",
  "A written review of an existing codebase: risks, security findings, effort estimate, and a prioritised remediation plan.":
    "مراجعة مكتوبة لشيفرة قائمة: المخاطر والملاحظات الأمنية وتقدير الجهد وخطة معالجة مرتبة بالأولوية.",

  // ── Starter sprint ──────────────────────────────────────────
  "Scope & prototype sprint": "سبرنت النطاق والنموذج الأولي",
  "1 week": "أسبوع واحد",
  "1-week": "لمدة أسبوع",
  "A written scope, a clickable prototype of your key screens, and a fixed quote for the full build.":
    "نطاق عمل مكتوب ونموذج أولي قابل للنقر لشاشاتك الرئيسية وعرض سعر ثابت للبناء الكامل.",
  "Credited in full against your build if you go ahead.": "يُخصم بالكامل من تكلفة البناء إذا قررت المتابعة.",
  "Starter deal": "عرض البداية",
  "Not ready to commit to a full build?": "لست مستعداً لالتزام ببناء كامل؟",
  "Book the sprint": "احجز السبرنت",
  "100% credited to your build": "يُخصم 100% من تكلفة بنائك",
  "Fixed-scope projects are billed 20% to start, 40% at the mid-point demo, and 40% on delivery.":
    "تُفوتر المشاريع ذات النطاق الثابت: 20% عند البدء، و40% عند العرض في منتصف المشروع، و40% عند التسليم.",
  "If the first milestone does not match the written scope, we refund the 20% start payment.":
    "إذا لم تطابق المرحلة الأولى النطاق المكتوب، نردّ دفعة البداية (20%).",
  "A written scope and a clickable prototype in 1 week": "نطاق مكتوب ونموذج أولي قابل للنقر خلال أسبوع",
  "Written scope and a clickable prototype in 1 week": "نطاق مكتوب ونموذج أولي قابل للنقر خلال أسبوع",
  "for 1 week": "لمدة أسبوع",

  // ── Pricing notes ───────────────────────────────────────────
  "Retainers and dedicated engagements are billed monthly in advance, with 30 days notice to end.":
    "تُفوتر الاشتراكات والفرق المخصصة شهرياً مقدماً، مع إشعار 30 يوماً للإنهاء.",
  "Final quotes follow a free discovery call — the scope drives the number, not the tier you picked.":
    "العروض النهائية تأتي بعد مكالمة استكشافية مجانية — النطاق هو ما يحدد الرقم، لا الباقة التي اخترتها.",

  // ── Talent deck ─────────────────────────────────────────────
  "Senior / Lead": "أول / قائد",
  "Mid-Level Specialist": "مختص متوسط الخبرة",
  "Junior / Associate": "مبتدئ / مساعد",
  "Flagship Talent": "كفاءات متميزة",
  "High Velocity": "سرعة عالية",
  "Cost-Efficient Builder": "بناء اقتصادي",
  "/ hour": "/ ساعة",
  "/ month (Full-Time)": "/ شهرياً (دوام كامل)",
  "6+ years": "أكثر من 6 سنوات",
  "3–5 Years Experience": "خبرة 3–5 سنوات",
  "1–2 Years Experience": "خبرة 1–2 سنة",
  "Architects & Technical Leads": "مهندسو الحلول والقادة التقنيون",
  "Full-Stack & DevOps Engineers": "مهندسو Full-Stack وDevOps",
  "Frontend & QA Specialists": "مختصو الواجهات والجودة",
  "Pick & Hire Specialists": "اختر ووظّف مختصين",
  "by Seniority": "حسب الخبرة",
  Hourly: "بالساعة",
  Monthly: "شهرياً",

  // ── FAQ chrome + home FAQs ──────────────────────────────────
  "Straight answers before you sign": "إجابات واضحة قبل أن توقّع",
  "The questions every buyer asks us — on cost, ownership, and how the work actually runs.":
    "الأسئلة التي يطرحها علينا كل عميل — عن التكلفة والملكية وكيف يسير العمل فعلياً.",
  "Do you build with AI, or by hand?": "هل تبنون بالذكاء الاصطناعي أم يدوياً؟",
  "Both — you choose. On the AI-driven track our engineers direct AI through scaffolding, migrations, test drafts, and documentation, then review every diff before it merges; that usually means 30-40% fewer hours for the same scope. On the hand-crafted track no generative tooling touches your project and you get a written attestation of a fully human-authored codebase. Same team and same standards either way.":
    "كلاهما — والاختيار لك. في المسار المدعوم بالذكاء الاصطناعي يوجّه مهندسونا الذكاء الاصطناعي في الهياكل الأولية وعمليات الترحيل ومسودات الاختبارات والتوثيق، ثم يراجعون كل تعديل قبل دمجه؛ وهذا يعني عادةً ساعات أقل بنسبة 30-40% للنطاق نفسه. وفي المسار اليدوي لا تلمس أي أداة توليد مشروعك وتحصل على إقرار كتابي بأن الشيفرة بشرية بالكامل. الفريق نفسه والمعايير نفسها في الحالتين.",
  "What does it cost?": "كم التكلفة؟",
  "What does MZA Logics actually build?": "ماذا تبني MZA Logics فعلياً؟",
  "Custom software, mobile apps (Android, iOS, Flutter, React Native), web and CMS platforms, cloud and DevOps, UI/UX, and QA. We are technology-agnostic and pick the stack that fits your product.":
    "برمجيات مخصصة، وتطبيقات جوال (Android وiOS وFlutter وReact Native)، ومنصات ويب وأنظمة إدارة محتوى، وسحابة وDevOps، وتصميم UI/UX، وضمان الجودة. لا نتقيد بتقنية بعينها ونختار ما يناسب منتجك.",
  "How do you run a project?": "كيف تديرون المشروع؟",
  "Written scope first, then design and prototype, then build and test. You get a weekly demo, a written status note, and access to the board and the repository — so you always know exactly where the build is.":
    "نطاق مكتوب أولاً، ثم التصميم والنموذج الأولي، ثم البناء والاختبار. تحصل على عرض أسبوعي وملاحظة حالة مكتوبة وصلاحية الاطلاع على لوحة المهام والمستودع — لتعرف دائماً أين وصل العمل.",
  "How fast can we launch an MVP?": "ما أسرع وقت لإطلاق نموذج أولي؟",
  "Tightly defined MVP concepts can include basic setup, focused screens, UI/UX, and basic backend in a short window (starter packages often 7–10 days). Broader products follow a scoped roadmap.":
    "يمكن للنماذج المحددة بدقة أن تشمل الإعداد الأساسي وشاشات مركّزة وتصميماً وخلفية أساسية في مدة قصيرة (غالباً 7–10 أيام في الباقات الأولية). أما المنتجات الأوسع فتتبع خارطة طريق محددة النطاق.",
  "Can you work with our existing team and tools?": "هل تعملون مع فريقنا وأدواتنا الحالية؟",
  "Yes. We integrate with CRMs, payments, cloud, and the tools you already use, and we can work as an extension of your team.":
    "نعم. نتكامل مع أنظمة CRM والمدفوعات والسحابة والأدوات التي تستخدمها، ويمكننا العمل كامتداد لفريقك.",
  "Do you provide support after launch?": "هل تقدمون دعماً بعد الإطلاق؟",
  "Yes. Maintenance and DevOps cover monitoring, security updates, store and web updates, and ongoing optimization so the product keeps running.":
    "نعم. تشمل الصيانة وDevOps المراقبة والتحديثات الأمنية وتحديثات المتاجر والويب والتحسين المستمر ليبقى المنتج يعمل.",

  // Pricing FAQs
  "Why is the AI-driven track cheaper?": "لماذا مسار الذكاء الاصطناعي أرخص؟",
  "The hourly rate is identical. AI removes hours, not people — scaffolding, migrations, test drafts, and documentation stop being typed by hand, so the same scope needs roughly 30-40% fewer billable hours. You pay for the hours we actually work.":
    "السعر بالساعة متطابق. الذكاء الاصطناعي يختصر الساعات لا الأشخاص — فالهياكل الأولية وعمليات الترحيل ومسودات الاختبارات والتوثيق لم تعد تُكتب يدوياً، فيحتاج النطاق نفسه إلى ساعات أقل بنحو 30-40%. أنت تدفع مقابل الساعات التي نعمل فيها فعلاً.",
  "Is the quality lower on the AI track?": "هل الجودة أقل في مسار الذكاء الاصطناعي؟",
  "It is held to the same bar. Generated code has no special status: it passes the same test suite, the same peer review, the same dependency and licence scan, and a named engineer signs the merge. Business logic, permissions, and anything touching money or safety are written by hand on both tracks.":
    "المعيار نفسه. الشيفرة المولَّدة ليس لها وضع خاص: تجتاز مجموعة الاختبارات نفسها ومراجعة الأقران نفسها وفحص المكتبات والتراخيص نفسه، ويوقّع الدمج مهندس معروف بالاسم. أما منطق العمل والصلاحيات وكل ما يمس الأموال أو السلامة فيُكتب يدوياً في المسارين.",
  "Why would I choose the hand-crafted track?": "لماذا أختار المسار اليدوي؟",
  "Policy, procurement, licensing, or IP rules. Some clients cannot accept generated code in their supply chain, and some auditors want contributor-level provenance for every file. If that is you, the manual track exists precisely for it — no arguing required.":
    "بسبب السياسات أو المشتريات أو التراخيص أو قواعد الملكية الفكرية. بعض العملاء لا يقبلون شيفرة مولَّدة في سلسلة توريدهم، وبعض المدققين يطلبون منشأ كل ملف على مستوى المساهم. إن كنت منهم فهذا المسار صُمم لك تحديداً — دون جدال.",
  "Are these prices fixed?": "هل هذه الأسعار ثابتة؟",
  "They are indicative starting points. We quote a fixed price against a written scope after a free discovery call. If scope changes mid-project you get a written change note with cost and schedule impact before anyone starts work.":
    "هي أسعار بداية تقريبية. نقدّم سعراً ثابتاً مقابل نطاق مكتوب بعد مكالمة استكشافية مجانية. وإذا تغيّر النطاق أثناء المشروع تحصل على مذكرة تغيير مكتوبة توضّح أثره على التكلفة والجدول قبل أن يبدأ أي عمل.",
  "How does payment work?": "كيف يتم الدفع؟",
  "Fixed-scope projects are billed 20% to start, 40% at the mid-point demo, and 40% on delivery. If the first milestone does not match the written scope, we refund the 20% start payment. Retainers and dedicated engagements are billed monthly in advance with 30 days notice to end. All figures are USD and exclude taxes and third-party cloud or licence costs.":
    "تُفوتر المشاريع ذات النطاق الثابت: 20% عند البدء، و40% عند العرض في منتصف المشروع، و40% عند التسليم. وإذا لم تطابق المرحلة الأولى النطاق المكتوب نردّ دفعة البداية (20%). تُفوتر الاشتراكات والفرق المخصصة شهرياً مقدماً مع إشعار 30 يوماً للإنهاء. جميع الأرقام الأساسية بالدولار الأمريكي ولا تشمل الضرائب أو تكاليف السحابة والتراخيص لدى أطراف ثالثة.",
  "Who owns the code?": "من يملك الشيفرة؟",
  "You do. Source lives in your repository from day one and full IP transfers to you on final payment — on both tracks.":
    "أنت. الشيفرة المصدرية في مستودعك منذ اليوم الأول وتنتقل إليك الملكية الفكرية كاملةً عند الدفعة الأخيرة — في المسارين.",

  // ── Lead form ───────────────────────────────────────────────
  "Get a written scope": "احصل على نطاق عمل مكتوب",
  "Send enquiry": "أرسل الاستفسار",
  "Send Enquiry": "أرسل الاستفسار",
  "Fixed written scope and price before work starts": "نطاق عمل مكتوب وسعر ثابت قبل بدء العمل",
  "NDA signed before any project details": "توقيع اتفاقية سرية قبل أي تفاصيل للمشروع",
  "Need an immediate answer?": "تحتاج إجابة فورية؟",
  "Message us directly on WhatsApp.": "راسلنا مباشرة عبر واتساب.",
  "Only 20% to start — refunded if the first milestone misses the scope":
    "20% فقط عند البدء — وتُردّ إذا لم تطابق المرحلة الأولى النطاق",
  "Code in your repository from day one — you keep full IP":
    "الشيفرة في مستودعك منذ اليوم الأول — وتحتفظ بالملكية الفكرية كاملة",
  "You talk to the engineers, not a salesperson": "تتحدث مع المهندسين لا مع مندوب مبيعات",
  "What are you building?": "ماذا تريد أن تبني؟",
  "Pick the closest — you can explain below.": "اختر الأقرب — ويمكنك الشرح أدناه.",
  "How do we reach you?": "كيف نتواصل معك؟",
  "About the project": "عن المشروع",
  "About you": "عنك",
  "Tell us about it": "أخبرنا عنه",
  "What is going wrong?": "ما المشكلة؟",
  "A real person replies within one business day.": "يرد عليك شخص حقيقي خلال يوم عمل واحد.",
  "(optional)": "(اختياري)",
  Name: "الاسم",
  Email: "البريد الإلكتروني",
  Phone: "الهاتف",
  "Your company": "اسم شركتك",
  "Not sure yet": "لست متأكداً بعد",
  Flexible: "مرن",
  "Monthly retainer": "اشتراك شهري",
  "As soon as possible": "في أقرب وقت",
  "In 1–3 months": "خلال 1–3 أشهر",
  "In 3–6 months": "خلال 3–6 أشهر",
  "Just exploring": "أستكشف فقط",
  "Under $5,000": "أقل من $5,000",
  "$5,000 – $15,000": "$5,000 – $15,000",
  "$15,000 – $40,000": "$15,000 – $40,000",
  "$40,000+": "$40,000+",
  "What it should do, who it is for, and any deadline. A few lines is plenty.":
    "ما الذي يجب أن يفعله، ولمن، وأي موعد نهائي. بضعة أسطر تكفي.",
  "Attach a brief or RFP": "أرفق ملخصاً أو كراسة شروط",
  "Mobile app": "تطبيق جوال",
  "Web platform": "منصة ويب",
  "AI feature": "ميزة ذكاء اصطناعي",
  MVP: "نموذج أولي",
  "Dedicated team": "فريق مخصص",
  Budget: "الميزانية",
  Timing: "التوقيت",

  // ── Estimator / misc ────────────────────────────────────────
  "All figures are in USD and exclude applicable taxes and third-party licence or cloud costs.":
    "الأرقام الأساسية بالدولار الأمريكي ولا تشمل الضرائب المطبقة أو تكاليف التراخيص والسحابة لدى أطراف ثالثة.",
  "Dedicated-pod starting point. We confirm capacity on the call.": "نقطة بداية للفريق المخصص. نؤكد الطاقة المتاحة خلال المكالمة.",
  "Typical starting point for a scoped AI feature.": "نقطة بداية معتادة لميزة ذكاء اصطناعي محددة النطاق.",
  "monthly": "شهرياً",
  "3 weeks": "3 أسابيع",

  // ── Services (solutions index / nav) ────────────────────────
  "Fixed scope and price": "نطاق وسعر ثابتان",
  "UI/UX included": "التصميم مشمول",
  "Custom features": "ميزات مخصصة",
  "Integrations & CI/CD": "تكاملات ونشر مستمر",
  "Custom architecture": "بنية مخصصة",

  // ── Solutions: engagement models, talent, FAQ page ──────────
  "For MVPs, pilots, and single-purpose apps. Discovery, focused screens, UI/UX, and the essential backend — enough to put something real in front of users.":
    "للنماذج الأولية والتجارب التشغيلية والتطبيقات ذات الغرض الواحد. استكشاف وشاشات مركّزة وتصميم وخلفية أساسية — بما يكفي لوضع منتج حقيقي أمام المستخدمين.",
  "For production platforms with real users: custom modules, dashboards, role-based access, integrations, and an automated test suite.":
    "للمنصات الإنتاجية ذات المستخدمين الحقيقيين: وحدات مخصصة ولوحات تحكم وصلاحيات حسب الدور وتكاملات ومجموعة اختبارات آلية.",
  "For large-scale systems: custom architecture, a dedicated pod, AI features, SSO and audit logging, and long-term support under an SLA.":
    "للأنظمة واسعة النطاق: بنية مخصصة وفريق مخصص وميزات ذكاء اصطناعي وتسجيل دخول موحد وسجلات تدقيق ودعم طويل الأمد باتفاقية مستوى خدمة.",
  "Every plan runs on your choice of delivery track — AI-driven for speed, or fully hand-written when policy rules generated code out. The hand-crafted track is typically 1.4x the cost and takes longer.":
    "تعمل كل باقة على المسار الذي تختاره — مدعوم بالذكاء الاصطناعي للسرعة، أو مكتوب يدوياً بالكامل عندما تمنع السياسات الشيفرة المولَّدة. المسار اليدوي يكلّف عادةً 1.4 ضعف ويستغرق وقتاً أطول.",
  "See full pricing for both tracks →": "اطّلع على الأسعار الكاملة للمسارين ←",
  "Mid-Level": "متوسط الخبرة",
  "/ hr": "/ ساعة",
  "Hire Dedicated Specialists & Engineering Pods": "وظّف مختصين ومهندسين مخصصين",
  "Working with us": "العمل معنا",
  "Pricing & contracts": "الأسعار والعقود",
  "Rescue & migration": "الإنقاذ والترحيل",
  "Can you migrate or rebuild an existing app?": "هل يمكنكم ترحيل تطبيق قائم أو إعادة بنائه؟",
  "Yes. We often rebuild outdated native apps into a unified cross-platform codebase, and we migrate CMS content, databases, and design.":
    "نعم. كثيراً ما نعيد بناء التطبيقات الأصلية القديمة في شيفرة موحدة متعددة المنصات، ونرحّل محتوى أنظمة إدارة المحتوى وقواعد البيانات والتصميم.",
  "Will a cross-platform app feel native?": "هل سيبدو التطبيق متعدد المنصات أصلياً؟",
  "We deliver native-like speed and design with Flutter and React Native. For most products it is faster and more affordable, with the large majority of features working identically on both stores.":
    "نقدّم سرعة وتصميماً قريبين من الأصلي بـ Flutter وReact Native. وهو لمعظم المنتجات أسرع وأوفر، وتعمل الغالبية العظمى من الميزات بالطريقة نفسها على المتجرين.",
  "How long does CMS or UI work take?": "كم يستغرق العمل على نظام إدارة المحتوى أو الواجهات؟",
  "CMS implementation is typically 3–8 weeks depending on complexity. UI projects are typically 2–6 weeks depending on screens. We design in Figma and can redesign existing products.":
    "يستغرق تنفيذ نظام إدارة المحتوى عادةً 3–8 أسابيع حسب التعقيد، ومشاريع الواجهات 2–6 أسابيع حسب عدد الشاشات. نصمم في Figma ويمكننا إعادة تصميم المنتجات القائمة.",
  "Will our code or data be used to train an AI model?": "هل ستُستخدم شيفرتنا أو بياناتنا لتدريب نموذج ذكاء اصطناعي؟",
  "No. We use business-tier tooling with training disabled, and secrets and personal data are redacted before any prompt. Client code and data are never contributed to a vendor training set.":
    "لا. نستخدم أدوات بفئة الأعمال مع تعطيل التدريب، ونحجب الأسرار والبيانات الشخصية قبل أي طلب. ولا تُقدَّم شيفرة العميل وبياناته أبداً لمجموعة تدريب لدى أي مزوّد.",
  "Who is accountable when AI writes something wrong?": "من المسؤول عندما يخطئ الذكاء الاصطناعي في الكتابة؟",
  "We are. Every merge carries a named human reviewer, and generated code goes through the same tests, threat-model check, and licence scan as anything typed by hand. The generation log tells you what was produced and who approved it.":
    "نحن. كل دمج يحمل اسم مراجع بشري، وتمر الشيفرة المولَّدة بالاختبارات نفسها وفحص نموذج التهديدات وفحص التراخيص كأي شيفرة مكتوبة يدوياً. ويخبرك سجل التوليد بما أُنتج ومن اعتمده.",
  "Can you add AI features to our existing product?": "هل يمكنكم إضافة ميزات ذكاء اصطناعي إلى منتجنا القائم؟",
  "Yes — retrieval assistants over your own documents, extraction from paperwork, workflow agents, classification and triage, and semantic search. We build the evaluation set before the feature so quality is measured, not assumed.":
    "نعم — مساعدات استرجاع فوق مستنداتك، واستخراج البيانات من الأوراق، ووكلاء لسير العمل، والتصنيف والفرز، والبحث الدلالي. نبني مجموعة التقييم قبل الميزة لتُقاس الجودة ولا تُفترض.",
  "When would you tell us not to use AI?": "متى ستنصحوننا بعدم استخدام الذكاء الاصطناعي؟",
  "When the problem is really a rules engine, when there is no labelled data or appetite to build an eval set, when a wrong answer reaches a customer with no human in between, or when the goal is a board demo rather than a workflow someone uses on Monday. We would rather say so early.":
    "عندما تكون المشكلة في حقيقتها محرك قواعد، أو حين لا توجد بيانات موسومة ولا رغبة في بناء مجموعة تقييم، أو حين تصل إجابة خاطئة إلى العميل دون إنسان بينهما، أو حين يكون الهدف عرضاً لمجلس الإدارة لا سير عمل يستخدمه أحدهم يوم الاثنين. نفضّل قولها مبكراً.",

  // ── Contact, booking, thank-you ─────────────────────────────
  "Web / SaaS": "ويب / SaaS",
  "Fixed scope, starting at. This is a starting range, not a quote.": "نطاق ثابت، ابتداءً من. هذا نطاق بداية تقريبي وليس عرض سعر.",
  "Typical engagement, starting at. This is a starting range, not a quote.": "المشروع المعتاد، ابتداءً من. هذا نطاق بداية تقريبي وليس عرض سعر.",
  "Quoted after architecture review. This is a starting range, not a quote.": "يُسعَّر بعد مراجعة البنية. هذا نطاق بداية تقريبي وليس عرض سعر.",
  "Book a free 20-minute call, message us on WhatsApp, or send a short brief. NDA before project details; reply within one business day.":
    "احجز مكالمة مجانية مدتها 20 دقيقة، أو راسلنا على واتساب، أو أرسل ملخصاً موجزاً. اتفاقية سرية قبل تفاصيل المشروع، والرد خلال يوم عمل واحد.",
  "Prefer to send a brief?": "تفضّل إرسال ملخص؟",
  "A short note is enough. We will read it and come back with a written scope.": "يكفي بضعة أسطر. سنقرؤها ونعود إليك بنطاق عمل مكتوب.",
  "Send the brief": "أرسل الملخص",
  "Send a brief": "أرسل ملخصاً",
  "Use the form below": "استخدم النموذج أدناه",
  "Call the studio": "اتصل بالاستوديو",
  "Book a 20-minute discovery call": "احجز مكالمة استكشافية مدتها 20 دقيقة",
  "Straight to an engineer. No sales deck, no obligation.": "مباشرةً مع مهندس. دون عروض مبيعات ودون التزام.",
  "20 min": "20 دقيقة",
  "Pick whichever is fastest for you — we answer WhatsApp during studio hours and reply to everything else within one business day.":
    "اختر الأسرع لك — نرد على واتساب خلال ساعات عمل الاستوديو، ونرد على بقية القنوات خلال يوم عمل واحد.",
  "What happens on the call": "ماذا يحدث في المكالمة",
  "You talk, we listen": "تتحدث ونحن نصغي",
  "Ten minutes on the problem, who uses it, and what breaking looks like.": "عشر دقائق عن المشكلة، ومن يستخدمها، وما الذي يعنيه تعطّلها.",
  "We react honestly": "نجيبك بصدق",
  "Rough shape, rough range, and whether AI-accelerated delivery saves you money here.": "التصور العام والنطاق التقريبي، وهل يوفّر التنفيذ المدعوم بالذكاء الاصطناعي عليك المال هنا.",
  "You get it in writing": "تحصل عليه مكتوباً",
  "A written scope and fixed quote within two business days. No obligation.": "نطاق عمل مكتوب وعرض سعر ثابت خلال يومي عمل. دون التزام.",
  "NDA signed before detailed architecture talk": "توقيع اتفاقية سرية قبل مناقشة البنية بالتفصيل",
  "You keep full IP from day one": "تحتفظ بالملكية الفكرية كاملة منذ اليوم الأول",
  "Thanks — we have your enquiry": "شكراً — وصلنا استفسارك",
  "Your enquiry reached MZA Logics. We reply within one business day.": "وصل استفسارك إلى MZA Logics. نرد خلال يوم عمل واحد.",
  "Thanks — your enquiry is in": "شكراً — وصل استفسارك",
  "We have it, and we reply within one business day. Need an answer sooner? Message us on WhatsApp and you will usually get a human straight away.":
    "وصلنا استفسارك ونرد خلال يوم عمل واحد. تحتاج إجابة أسرع؟ راسلنا على واتساب وغالباً ستتحدث مع شخص حقيقي فوراً.",
  "Read a case study": "اقرأ دراسة حالة",
  "We read it properly": "نقرؤه بعناية",
  "An engineer reads your brief — not a sales rep. If anything is unclear we ask before quoting.": "يقرأ ملخصك مهندس — لا مندوب مبيعات. وإن كان شيء غير واضح نسأل قبل التسعير.",
  "You hear back within one business day": "يصلك الرد خلال يوم عمل واحد",
  "We reply to the email you gave us. Studio hours are Mon-Fri, 9:00-18:00 PKT (UTC+5).": "نرد على البريد الذي زوّدتنا به. ساعات الاستوديو: الاثنين–الجمعة، 9:00–18:00 بتوقيت باكستان (UTC+5).",
  "You get a written scope": "تحصل على نطاق عمل مكتوب",
  "After a short call we send a written scope and a fixed quote. No obligation to proceed.": "بعد مكالمة قصيرة نرسل نطاق عمل مكتوباً وعرض سعر ثابتاً. دون أي التزام بالمتابعة.",
  "Discovery call request": "طلب مكالمة استكشافية",

  // ── Home: proof, testimonials, founder ──────────────────────
  "Proof, not pitch decks": "أدلة لا عروض تقديمية",
  "Published work you can open right now": "أعمال منشورة يمكنك فتحها الآن",
  "All work": "جميع الأعمال",
  "Website for the Laugh Factory comedy clubs.": "موقع نوادي الكوميديا Laugh Factory.",
  "Luxury resort site for Grace Bay in Turks and Caicos.": "موقع منتجع Grace Bay الفاخر في جزر تركس وكايكوس.",
  "Healthcare experience group site for brands and patients.": "موقع مجموعة تجارب الرعاية الصحية للعلامات التجارية والمرضى.",
  "Material handling, warehouse automation, and fleet support.": "مناولة المواد وأتمتة المستودعات ودعم الأساطيل.",
  "Client stories": "قصص العملاء",
  "People who shipped with us": "عملاء أطلقوا منتجاتهم معنا",
  "Named where the client agreed to go on the record.": "بالأسماء حيث وافق العميل على ذكر اسمه.",
  "Anonymized notes from confidential engagements.": "ملاحظات مجهولة المصدر من مشاريع سرية.",
  Visit: "زيارة",
  "They sat with dispatchers for weeks before writing code. The exception queue replaced our spreadsheet-and-WhatsApp mesh, and leadership finally sees the same numbers the floor uses.":
    "جلسوا مع مسؤولي الإرسال أسابيع قبل كتابة أي شيفرة. وحلّت قائمة الاستثناءات محل خليط الجداول وواتساب لدينا، وأصبحت الإدارة ترى أخيراً الأرقام نفسها التي يستخدمها فريق الميدان.",
  "Operations lead": "قائد العمليات",
  "Regional freight operator": "مشغّل شحن إقليمي",
  "Procurement needed a fully human-authored codebase. MZA offered a hand-written track with an attestation — no negotiation, no workaround. That decided the vendor.":
    "احتاجت المشتريات إلى شيفرة بشرية بالكامل. وقدّمت MZA مساراً مكتوباً يدوياً مع إقرار كتابي — دون تفاوض ودون حلول التفافية. وهذا ما حسم اختيار المورّد.",
  "Head of IT": "رئيس تقنية المعلومات",
  "Multi-entity services group": "مجموعة خدمات متعددة الكيانات",
  "Front office stopped jumping between three vendor tools. Access reviews are exportable, and we can add a clinic without another implementation project.":
    "توقف الاستقبال عن التنقل بين ثلاث أدوات من موردين مختلفين. ومراجعات الصلاحيات قابلة للتصدير، ويمكننا إضافة عيادة دون مشروع تنفيذ جديد.",
  "Care-ops manager": "مدير عمليات الرعاية",
  "Multi-site clinic operator": "مشغّل عيادات متعددة المواقع",
  "AI-driven track": "مسار الذكاء الاصطناعي",
  "Who reads your enquiry": "من يقرأ استفسارك",
  "You talk to the engineer who scopes it — not a salesperson.": "تتحدث مع المهندس الذي يحدد نطاق مشروعك — لا مع مندوب مبيعات.",
  "Building Android apps": "في بناء تطبيقات Android",
  "AI features on Claude & GPT": "في ميزات الذكاء الاصطناعي على Claude وGPT",
  "Since 2021": "منذ 2021",
  "Running MZA Logics": "في إدارة MZA Logics",
  "8+ years": "أكثر من 8 سنوات",
  "LinkedIn profile": "الملف على LinkedIn",
  Entertainment: "الترفيه",
  Hospitality: "الضيافة",
  Industrial: "الصناعة",
  Healthcare: "الرعاية الصحية",

  // ── Strings assembled from promo config at build time ───────
  "While the limited-time offer runs (ends 31 Mar 2027), prices start at $940 on the AI-driven track and $1,420 hand-crafted — 30% off the standard $1,340 / $2,030. Production platforms typically start at $2,770 and $3,970, and dedicated engineers at $1,010 per month. The final number always follows a discovery call, not a tier.":
    "خلال العرض لفترة محدودة (ينتهي في 31 مارس 2027) تبدأ الأسعار من $940 لمسار الذكاء الاصطناعي ومن $1,420 للمسار المكتوب يدوياً — بخصم 30% عن السعر المعتاد $1,340 / $2,030. وتبدأ المنصات الإنتاجية عادةً من $2,770 و$3,970، والمهندسون المخصصون من $1,010 شهرياً. الرقم النهائي يأتي دائماً بعد مكالمة استكشافية لا من الباقة.",
  "Projects start at $1,340 on the AI-driven track and $2,030 hand-crafted. Production platforms typically start at $3,960 and $5,670, and dedicated engineers at $1,440 per month. The final number always follows a discovery call, not a tier.":
    "تبدأ المشاريع من $1,340 لمسار الذكاء الاصطناعي ومن $2,030 للمسار المكتوب يدوياً. وتبدأ المنصات الإنتاجية عادةً من $3,960 و$5,670، والمهندسون المخصصون من $1,440 شهرياً. الرقم النهائي يأتي دائماً بعد مكالمة استكشافية لا من الباقة.",
  "Limited-time offer prices are 30% off our standard starting rates and apply to statements of work signed by the end of the offer (ends 31 Mar 2027).":
    "أسعار العرض لفترة محدودة أقل بنسبة 30% من أسعار البداية المعتادة، وتسري على عقود النطاق الموقّعة قبل نهاية العرض (ينتهي في 31 مارس 2027).",
  "The scope & prototype sprint ($390) is credited in full against the build that follows it.":
    "يُخصم سبرنت النطاق والنموذج الأولي ($390) بالكامل من تكلفة البناء الذي يليه.",
  "From $940 with AI": "ابتداءً من $940 مع الذكاء الاصطناعي",
  "From $2,770 with AI": "ابتداءً من $2,770 مع الذكاء الاصطناعي",
  "From $6,740 with AI": "ابتداءً من $6,740 مع الذكاء الاصطناعي",
  "From $1,340 with AI": "ابتداءً من $1,340 مع الذكاء الاصطناعي",
  "From $3,960 with AI": "ابتداءً من $3,960 مع الذكاء الاصطناعي",
  "From $9,630 with AI": "ابتداءً من $9,630 مع الذكاء الاصطناعي",
  "Launch from $940": "الإطلاق ابتداءً من $940",

  // ── Talent rate deck ────────────────────────────────────────
  "People-Powered Delivery • Direct Talent Hire": "تنفيذ بأيدي الخبراء • توظيف مباشر للكفاءات",
  "Prefer adding individual engineers to your existing team instead of a managed pod? Work with our engineers directly, with transparent pricing by level.":
    "تفضّل إضافة مهندسين أفراد إلى فريقك الحالي بدلاً من فريق مُدار؟ اعمل مع مهندسينا مباشرةً بأسعار شفافة حسب المستوى.",
  "Choose Billing Mode": "اختر نمط الفوترة",
  "Hourly Rate": "السعر بالساعة",
  "Monthly Dedicated": "شهري مخصص",
  "Save 15%": "وفّر 15%",
  "Billed weekly against logged sprint tickets": "تُفوتر أسبوعياً وفق تذاكر السبرنت المسجلة",
  "160 hours / month exclusive allocation": "تخصيص حصري 160 ساعة شهرياً",
  "On the team at this level": "في الفريق عند هذا المستوى",
  "No lock-in": "دون التزام طويل الأمد",
  "100% Client IP Ownership": "ملكية فكرية كاملة للعميل 100%",
  "Meet the team": "تعرّف على الفريق",
  "Senior engineers who own system design, review every pull request, and work alongside your existing team.":
    "مهندسون كبار يتولون تصميم الأنظمة ويراجعون كل طلب دمج ويعملون جنباً إلى جنب مع فريقك الحالي.",
  "Independent engineers for feature work and API integrations, in two-week sprints.":
    "مهندسون مستقلون لتطوير الميزات وتكاملات الواجهات البرمجية، في سبرنتات مدتها أسبوعان.",
  "For styling, QA and bug triage, supervised by a senior lead.": "للتنسيق والاختبار وفرز الأخطاء، تحت إشراف قائد أول.",
  "Architectural autonomy & high-stakes decisions": "استقلالية معمارية وقرارات عالية الأهمية",
  "Android (Kotlin, Java), AI and LLM integration": "Android (Kotlin وJava) وتكامل الذكاء الاصطناعي والنماذج اللغوية",
  "Direct daily strategic syncs & sprint governance": "اجتماعات استراتيجية يومية مباشرة وإدارة السبرنت",
  "100% code review & pull request gatekeeping": "مراجعة 100% للشيفرة والتحكم في طلبات الدمج",
  "Autonomous feature shipping & API integrations": "تسليم ميزات باستقلالية وتكامل الواجهات البرمجية",
  "Full-stack Next.js, Node.js, Cloud CI/CD": "Full-stack بـ Next.js وNode.js ونشر سحابي مستمر",
  "UI component systems & pixel-perfect execution": "أنظمة مكونات واجهة وتنفيذ دقيق للتصميم",
  "Daily standups, Slack rituals & Jira velocity": "اجتماعات يومية وتواصل عبر Slack ومتابعة السرعة في Jira",
  "Directly supervised by Senior Technical Lead": "تحت إشراف مباشر من قائد تقني أول",
  "Rapid UI styling, Tailwind CSS & bug triage": "تنسيق واجهات سريع وTailwind CSS وفرز الأخطاء",
  "QA test suite creation & automated regression": "بناء مجموعات اختبار وانحدار آلي",
  "Maximum cost efficiency for scaling engineering": "أعلى كفاءة في التكلفة لتوسيع الفريق الهندسي",

  // ── Metadata (home / pricing) ───────────────────────────────
  "MZA Logics | Mobile Apps, Web Platforms & AI Studio": "MZA Logics | استوديو تطبيقات الجوال ومنصات الويب والذكاء الاصطناعي",
  "Transparent studio rates. AI-track builds from $1,340, hand-crafted from $2,030, dedicated engineers from $1,440/mo. Fixed quote after a free call.":
    "أسعار استوديو شفافة. مشاريع مسار الذكاء الاصطناعي من $1,340، والمكتوبة يدوياً من $2,030، والمهندسون المخصصون من $1,440 شهرياً. عرض سعر ثابت بعد مكالمة مجانية.",
  "MZA Logics | Software Engineering & AI Product Development": "MZA Logics | هندسة البرمجيات وتطوير منتجات الذكاء الاصطناعي",
  "Software engineering and AI product partner for international businesses: mobile apps, web platforms, SaaS and AI automation, with written scope and milestones.":
    "شريك في هندسة البرمجيات وتطوير منتجات الذكاء الاصطناعي للشركات حول العالم: تطبيقات الجوال ومنصات الويب وSaaS وأتمتة الذكاء الاصطناعي، بنطاق عمل مكتوب ومراحل واضحة.",

  // ── Services menu ───────────────────────────────────────────
  Services: "الخدمات",
  "All services": "جميع الخدمات",
  "All 13 services": "جميع الخدمات الـ13",
  "Android App Development": "تطوير تطبيقات Android",
  "Native Kotlin and Java apps for Google Play": "تطبيقات أصلية بلغتي Kotlin وJava لمتجر Google Play",
  "iOS App Development": "تطوير تطبيقات iOS",
  "Native Swift apps for the App Store": "تطبيقات أصلية بلغة Swift لمتجر App Store",
  "Flutter App Development": "تطوير تطبيقات Flutter",
  "One codebase for Android and iOS": "شيفرة واحدة لنظامي Android وiOS",
  "React Native Development": "تطوير تطبيقات React Native",
  "Cross-platform apps for React teams": "تطبيقات متعددة المنصات لفرق React",
  "Custom Web Applications": "تطبيقات ويب مخصصة",
  "Portals, dashboards and internal systems": "بوابات ولوحات تحكم وأنظمة داخلية",
  "SaaS Development": "تطوير منتجات SaaS",
  "Multi-tenant products with subscriptions": "منتجات متعددة المستأجرين بنظام الاشتراكات",
  "MVP Development": "تطوير النسخة الأولى من المنتج (MVP)",
  "A defined first release to test the idea": "إصدار أول محدد النطاق لاختبار الفكرة",
  "AI Product Development": "تطوير منتجات الذكاء الاصطناعي",
  "AI features with evaluation and review": "ميزات ذكاء اصطناعي مع تقييم ومراجعة",
  "AI Automation & Agents": "الأتمتة والوكلاء الأذكياء",
  "Workflows and agents that log and escalate": "سير عمل ووكلاء يسجّلون كل إجراء ويصعّدون عند الحاجة",
  "Backend & API Engineering": "هندسة الأنظمة الخلفية وواجهات API",
  "APIs and integrations between your systems": "واجهات API وتكاملات بين أنظمتك",
  "UI/UX Design": "تصميم واجهات وتجربة المستخدم",
  "Flows, prototypes and developer-ready design": "مسارات ونماذج أولية وتصميم جاهز للتطوير",
  "Dedicated Engineering Teams": "فرق هندسية مخصصة",
  "Named engineers inside your process": "مهندسون محددون بالاسم يعملون ضمن آلية عملك",
  "Support, upgrades, CI/CD and monitoring": "دعم وتحديثات وCI/CD ومراقبة",

  // ── Home hero and showcase ──────────────────────────────────
  "Engineering Digital Products That Move Businesses Forward.": "نهندس منتجات رقمية تدفع أعمالك إلى الأمام.",
  "From mobile applications and SaaS platforms to AI-powered products and intelligent automation, MZA Logics helps businesses turn complex ideas into reliable software.":
    "من تطبيقات الجوال ومنصات SaaS إلى المنتجات المدعومة بالذكاء الاصطناعي والأتمتة الذكية، تساعد MZA Logics الشركات على تحويل الأفكار المعقدة إلى برمجيات موثوقة.",
  "Discuss Your Project": "ناقش مشروعك",
  "Explore Our Work": "استكشف أعمالنا",
  "Focused services": "خدمة متخصصة",
  "Products developed": "منتج تم تطويره",
  "Published work": "أعمال منشورة",
  "Apps · Web · AI": "تطبيقات · ويب · ذكاء اصطناعي",
  "Fixed scope · Weekly demos · Your code + IP": "نطاق ثابت · عروض أسبوعية · الشيفرة والملكية لك",
  "Fixed scope": "نطاق ثابت",
  "Weekly demos": "عروض أسبوعية",
  "Your code + IP": "الشيفرة والملكية لك",
  Project: "مشروع",
  Android: "Android",
  "AI app": "تطبيق ذكاء اصطناعي",
  "see the case study": "اطّلع على دراسة الحالة",
  "Global cluster": "شبكة خوادم عالمية",
  "Step 1": "الخطوة 1",
  "Step 2": "الخطوة 2",
  "Step 3": "الخطوة 3",
  Spec: "المواصفات",
  Build: "البناء",
  "Apps, platforms, and AI — built to a written scope": "تطبيقات ومنصات وذكاء اصطناعي — وفق نطاق عمل مكتوب",
  "Mobile apps, web platforms, AI features, MVPs, and the cloud they run on. Open any one to see what you get, how it is delivered, and what it costs.":
    "تطبيقات الجوال ومنصات الويب وميزات الذكاء الاصطناعي والنسخ الأولى والسحابة التي تعمل عليها. افتح أياً منها لترى ما تحصل عليه وكيف يُسلَّم وكم يكلّف.",
  "MVP from a written spec": "نسخة أولى (MVP) من مواصفات مكتوبة",
  "Founder & CEO, AI Product Engineer": "المؤسس والرئيس التنفيذي، مهندس منتجات ذكاء اصطناعي",

  // ── Lead form and estimate ──────────────────────────────────
  Country: "الدولة",
  "e.g. United Arab Emirates": "مثال: الإمارات العربية المتحدة",
  "Preferred contact method": "طريقة التواصل المفضلة",
  "Phone call": "مكالمة هاتفية",
  "Video call": "مكالمة فيديو",
  "Please don't include confidential details yet. We can sign an NDA before you share them.":
    "يرجى عدم مشاركة تفاصيل سرية الآن. يمكننا توقيع اتفاقية عدم إفصاح قبل أن تشاركها.",
  "I agree that MZA Logics may use these details to reply to this enquiry, as described in the":
    "أوافق على أن تستخدم MZA Logics هذه البيانات للرد على هذا الاستفسار، كما هو موضح في",
  "privacy policy": "سياسة الخصوصية",
  "Could not send that. Try the full form below.": "تعذّر الإرسال. جرّب النموذج الكامل أدناه.",
  "Could not reach the server. Try the full form below.": "تعذّر الاتصال بالخادم. جرّب النموذج الكامل أدناه.",
  "Sent — check your inbox. We will follow up within one business day.": "تم الإرسال — تحقق من بريدك. سنتابع معك خلال يوم عمل واحد.",
  "Email me this estimate": "أرسل لي هذا التقدير بالبريد",
  "Where should we send it?": "إلى أين نرسله؟",
  "Just the estimate and what it covers. No obligation, no sequence.": "التقدير وما يشمله فقط. بلا التزام ولا رسائل متتابعة.",
  "Sending…": "جارٍ الإرسال…",
  "After the written scope": "بعد اعتماد نطاق العمل المكتوب",
  "Fewer billable hours on comparable scope, because repetitive work is drafted with AI and then reviewed":
    "ساعات أقل للنطاق المماثل، لأن العمل المتكرر يُصاغ بالذكاء الاصطناعي ثم يُراجَع",
  "A prototype you can try once the written scope is approved": "نموذج أولي يمكنك تجربته بعد اعتماد نطاق العمل المكتوب",
  "More hours than the AI-assisted track, and priced for those hours": "ساعات أكثر من المسار المدعوم بالذكاء الاصطناعي، ويُسعَّر وفق تلك الساعات",
  "Our engineers lead; AI does the repetitive work. Scaffolding, boilerplate, test drafts, migrations, and documentation are generated inside our pipeline, then reviewed line by line by a named senior engineer before anything merges. You get the same review standard, with engineers spending their time on your business logic.":
    "يقود مهندسونا العمل، ويتولى الذكاء الاصطناعي المهام المتكررة. تُولَّد الهياكل الأولية والشيفرة الاعتيادية ومسودات الاختبارات وعمليات الترحيل والتوثيق داخل مسارنا، ثم يراجعها مهندس أول محدد بالاسم سطراً بسطر قبل أي دمج. تحصل على معيار المراجعة نفسه، ويقضي المهندسون وقتهم في منطق عملك.",
  "Both — you choose. On the AI-driven track our engineers direct AI through scaffolding, migrations, test drafts, and documentation, then review every diff before it merges. On the hand-crafted track no generative tooling touches your project and you get a written attestation of a fully human-authored codebase. Same team and same standards either way. Any difference in hours is confirmed in the written scope.":
    "كلاهما — والاختيار لك. في المسار المدعوم بالذكاء الاصطناعي يوجّه مهندسونا الذكاء الاصطناعي في الهياكل الأولية وعمليات الترحيل ومسودات الاختبارات والتوثيق، ثم يراجعون كل تعديل قبل دمجه. وفي المسار اليدوي لا تلمس أي أداة توليد مشروعك وتحصل على إقرار كتابي بأن الشيفرة بشرية بالكامل. الفريق نفسه والمعايير نفسها في الحالتين، وأي فرق في الساعات يُثبَّت في نطاق العمل المكتوب.",
  "The hourly rate is identical. AI removes hours, not people — scaffolding, migrations, test drafts, and documentation stop being typed by hand, so the same scope takes fewer billable hours. You pay for the hours we actually work, and the exact figure is set in the written scope.":
    "السعر بالساعة متطابق. الذكاء الاصطناعي يختصر الساعات لا الأشخاص — فالهياكل الأولية وعمليات الترحيل ومسودات الاختبارات والتوثيق لم تعد تُكتب يدوياً، فيأخذ النطاق نفسه ساعات أقل. تدفع مقابل الساعات التي نعمل فيها فعلاً، ويُحدَّد الرقم في نطاق العمل المكتوب.",
  "AI features in your product, and an AI-assisted build with a named engineer reviewing every line.":
    "ميزات ذكاء اصطناعي في منتجك، وبناء بمساعدة الذكاء الاصطناعي مع مهندس محدد بالاسم يراجع كل سطر.",
  "Two things live here. What we build for you: assistants that answer from your own documents with citations, extraction from paperwork with a human queue for anything uncertain, and workflow agents that log every action — each shipped with an eval suite you keep. And how we build: AI drafts the scaffolding, tests, and documentation so our engineers spend their hours on your business logic. If policy rules out generated code, the hand-crafted track uses no AI tooling at all and comes with a written attestation.":
    "هنا أمران. ما نبنيه لك: مساعدون يجيبون من مستنداتك مع ذكر المصادر، واستخراج من الأوراق مع مراجعة بشرية لكل ما فيه شك، ووكلاء سير عمل يسجّلون كل إجراء — وكل ذلك مع مجموعة تقييم تحتفظ بها. وكيف نبني: يصوغ الذكاء الاصطناعي الهياكل الأولية والاختبارات والتوثيق ليقضي مهندسونا وقتهم في منطق عملك. وإذا منعت السياسة الشيفرة المولَّدة، فالمسار اليدوي لا يستخدم أي أداة ذكاء اصطناعي ويأتي مع إقرار كتابي.",
  "Your app on iOS, Android, or both — native, Flutter, or React Native. Our published work includes 40 Android apps live on Google Play.":
    "تطبيقك على iOS أو Android أو كليهما — أصلي أو Flutter أو React Native. من أعمالنا المنشورة 40 تطبيق Android على Google Play.",
  "An installable build at each agreed milestone": "نسخة قابلة للتثبيت عند كل مرحلة متفق عليها",
  "Research, flows, and a clickable Figma prototype — developer-ready designs your engineers build from directly.":
    "بحث ومسارات ونموذج Figma قابل للنقر — تصاميم جاهزة يبني منها المهندسون مباشرة.",
  "We design the screens before anyone pays for code. User research, wireframes, high-fidelity Figma designs, and a clickable prototype you can put in front of customers or investors. Timing depends on the screens in the written scope. Handoff is developer-ready: components, states, and a design system, not a folder of pictures.":
    "نصمّم الشاشات قبل أن يدفع أحد مقابل الشيفرة. بحث مع المستخدمين وإطارات وتصاميم Figma عالية الدقة ونموذج قابل للنقر يمكنك عرضه على العملاء أو المستثمرين. التوقيت يعتمد على الشاشات في نطاق العمل المكتوب. التسليم جاهز للمطور: مكوّنات وحالات ونظام تصميم، لا مجلد صور.",
  "A working MVP from a written spec: the core screens, UI/UX, and backend — fixed price, ready to demo to users or investors.":
    "نسخة أولى عاملة من مواصفات مكتوبة: الشاشات الأساسية وواجهة المستخدم والنظام الخلفي — بسعر ثابت، وجاهزة للعرض على المستخدمين أو المستثمرين.",
  "We cut your idea to the smallest version worth paying for, then build it: focused screens, UI/UX, essential backend, and launch. The written scope sets what is included and when it is delivered. You get a product real users can touch, not a slide deck.":
    "نختصر فكرتك إلى أصغر نسخة تستحق الدفع، ثم نبنيها: شاشات مركّزة وواجهة ونظام خلفي أساسي وإطلاق. نطاق العمل المكتوب يحدد ما هو مشمول ومتى يُسلَّم. تحصل على منتج يلمسه مستخدمون حقيقيون، لا على عرض تقديمي.",
  "AI product development": "تطوير منتجات الذكاء الاصطناعي",
  "MVP development": "تطوير النسخة الأولى (MVP)",
  "Dedicated engineering teams": "فرق هندسية مخصصة",
  "Send it": "أرسله",
  "PDF, Word, image, or text — up to 4MB": "PDF أو Word أو صورة أو نص — حتى 4MB",

  // ── Footer ──────────────────────────────────────────────────
  "Agency partnerships": "شراكات الوكالات",
  "Learn more": "اعرف المزيد",
  Mobile: "الجوال",
  "Web and product": "الويب والمنتج",
  AI: "الذكاء الاصطناعي",
  Engineering: "الهندسة",
  "Engineering for products that have to work": "هندسة لمنتجات يجب أن تعمل",
  "Thirteen focused services across mobile, web, AI and engineering capacity. Each page explains the problem it solves, what is included and how the work is run.":
    "ثلاث عشرة خدمة متخصصة في الجوال والويب والذكاء الاصطناعي والطاقة الهندسية. تشرح كل صفحة المشكلة التي تحلها وما يشمله العمل وكيف يُدار.",
  "Software Engineering and AI Services": "خدمات هندسة البرمجيات والذكاء الاصطناعي",
  "Android, iOS, Flutter and React Native apps, web platforms, SaaS, MVPs, AI products and automation, backend, UI/UX design and dedicated engineering teams.":
    "تطبيقات Android وiOS وFlutter وReact Native، ومنصات ويب ومنتجات SaaS ونسخ أولى، ومنتجات ذكاء اصطناعي وأتمتة، وهندسة أنظمة خلفية، وتصميم واجهات، وفرق هندسية مخصصة.",
  "The problem this solves": "المشكلة التي يحلها هذا",
  "Typical use cases": "حالات الاستخدام المعتادة",
  "What is included": "ما هو مشمول",
  "Exact deliverables, exclusions and any timeline are set out in a written scope that you approve before work starts.":
    "المخرجات الدقيقة والاستثناءات وأي جدول زمني تُحدَّد في نطاق عمل مكتوب تعتمده قبل بدء العمل.",
  "How we approach it": "كيف نتعامل معه",
  "Relevant technology": "التقنيات ذات الصلة",
  "Process and milestones": "العملية والمراحل",
  "Relevant published work": "أعمال منشورة ذات صلة",
  "Published projects that relate to this service. Each page says what we built and which details stay confidential.":
    "مشاريع منشورة تتعلق بهذه الخدمة. توضح كل صفحة ما بنيناه وما يبقى سرياً.",
  "We have not yet published a project page specific to this service. Ask on a call and we will share relevant, approved references where they exist.":
    "لم ننشر بعد صفحة مشروع خاصة بهذه الخدمة. اسألنا في مكالمة وسنشارك مراجع معتمدة حيث توجد.",
  "Related services": "خدمات ذات صلة",
  "Problems we help with": "المشكلات التي نساعد فيها",
  "Working across time zones": "العمل عبر المناطق الزمنية",
  "We work remotely and do not operate an office in": "نعمل عن بُعد وليس لدينا مكتب في",
  "Relevant services": "الخدمات ذات الصلة",
  See: "اطّلع على",
  "our published work": "أعمالنا المنشورة",
  "for projects you can open and review.": "لمشاريع يمكنك فتحها ومراجعتها.",
  "You need an Android app that behaves on the device mix your customers actually use, and a partner who can take it through Google Play review rather than hand over a build file.":
    "تحتاج تطبيق Android يعمل على تشكيلة الأجهزة التي يستخدمها عملاؤك فعلاً، وشريك يمر به عبر مراجعة Google Play بدلاً من تسليمك ملف بناء فقط.",
  "Android is where MZA Logics has the most published work. We build native Android apps, plan for the range of screen sizes and OS versions your audience uses, and handle Play Console setup, review replies and post-launch fixes as part of the engagement.":
    "Android هو المجال الذي لـ MZA Logics فيه أكثر الأعمال المنشورة. نبني تطبيقات Android أصلية، ونخطط لتنوع أحجام الشاشات وإصدارات النظام التي يستخدمها جمهورك، ونتولى إعداد Play Console والرد على المراجعة وإصلاحات ما بعد الإطلاق ضمن الاتفاق.",
  "You need an iPhone app that passes App Store review, feels native, and does not depend on a single freelancer who knows the code.":
    "تحتاج تطبيق iPhone يجتاز مراجعة App Store ويشعر بأنه أصلي، ولا يعتمد على مستقل واحد يعرف الشيفرة.",
  "We build iOS apps in Swift and SwiftUI, with TestFlight builds at each milestone so your team and stakeholders can use the product while it is still being built.":
    "نبني تطبيقات iOS بـ Swift وSwiftUI، مع نسخ TestFlight عند كل مرحلة ليتمكن فريقك وأصحاب المصلحة من استخدام المنتج أثناء بنائه.",
  "You want iOS and Android without paying for two separate builds, but you are unsure what you give up by sharing one codebase.":
    "تريد iOS وAndroid دون دفع تكلفة بنائين منفصلين، لكنك غير متأكد مما تتنازل عنه عند مشاركة شيفرة واحدة.",
  "Flutter lets one team ship consistent interfaces on both platforms. We use it where the product is interface-driven and tell you plainly where native code would serve you better.":
    "يتيح Flutter لفريق واحد إطلاق واجهات متسقة على المنصتين. نستخدمه حيث يكون المنتج قائماً على الواجهة، ونقول لك بوضوح أين تكون الشيفرة الأصلية أفضل.",
  "Your team already works in React and TypeScript and wants a mobile app that shares skills, and where sensible code, with the web product.":
    "فريقك يعمل أصلاً بـ React وTypeScript ويريد تطبيق جوال يشارك المهارات، وحيث يكون ذلك مناسباً الشيفرة، مع منتج الويب.",
  "React Native fits when mobile is an extension of a React web product or when you want to hire and maintain with one JavaScript skill set. We build it with TypeScript and proper native-module discipline.":
    "يناسب React Native حين يكون الجوال امتداداً لمنتج ويب بـ React، أو حين تريد التوظيف والصيانة بمهارة JavaScript واحدة. نبنيه بـ TypeScript وبانضباط صحيح للوحدات الأصلية.",
  "Your operation runs on spreadsheets, email chains and tools that almost fit. You need a web system that matches your actual workflow.":
    "يعمل تشغيلك على جداول وبريد وأدوات تكاد تناسبك. تحتاج نظام ويب يطابق سير عملك الفعلي.",
  "We build the web applications a business runs on: customer portals, admin dashboards, booking and order systems, and internal tools. The stack is chosen for your team's ability to maintain it afterwards.":
    "نبني تطبيقات الويب التي يعمل عليها النشاط: بوابات العملاء ولوحات الإدارة وأنظمة الحجز والطلبات والأدوات الداخلية. نختار التقنية حسب قدرة فريقك على صيانتها لاحقاً.",
  "A SaaS product has requirements a normal web app does not: tenants, billing, roles, onboarding and an upgrade path. Getting these wrong early is expensive later.":
    "لمنتج SaaS متطلبات لا يملكها تطبيق ويب عادي: المستأجرون والفوترة والأدوار والانضمام ومسار الترقية. والخطأ فيها مبكراً يكلف لاحقاً.",
  "We engineer SaaS products with the account, subscription and permission foundations in place from the first release, so adding features does not mean re-architecting.":
    "نهندس منتجات SaaS بحيث تكون أسس الحساب والاشتراك والصلاحيات موجودة من الإصدار الأول، فلا تعني إضافة الميزات إعادة تصميم البنية.",
  "You have an idea but not a defined first release. The risk is building too much, too early, on assumptions nobody has tested.":
    "لديك فكرة لكن ليس إصداراً أولاً محدداً. الخطر هو بناء الكثير مبكراً على افتراضات لم يختبرها أحد.",
  "We help founders and product teams decide what the first release must contain, and then build it. When the scope is still open, the scope and prototype sprint is the recommended starting point.":
    "نساعد المؤسسين وفرق المنتج على تحديد ما يجب أن يحتويه الإصدار الأول، ثم نبنيه. وحين يكون النطاق ما زال مفتوحاً، يكون سبرنت النطاق والنموذج الأولي نقطة البداية المناسبة.",
  "You want AI in your product, but you need it to be accurate enough to trust, respect who can see what, and be measurable rather than a demo.":
    "تريد الذكاء الاصطناعي في منتجك، لكنك تحتاجه دقيقاً بما يكفي للثقة، ويحترم من يرى ماذا، وقابلاً للقياس لا مجرد عرض.",
  "We build AI features into real products: assistants that answer from your own documents, extraction from paperwork, summarisation, and image or media tools. Each comes with an evaluation set so quality is measured, not assumed.":
    "نبني ميزات الذكاء الاصطناعي داخل منتجات حقيقية: مساعدون يجيبون من مستنداتك، واستخراج من الأوراق، وتلخيص، وأدوات صور ووسائط. ويأتي كل منها مع مجموعة تقييم حتى تُقاس الجودة ولا تُفترَض.",
  "Skilled people spend hours on repetitive, rule-heavy work: triaging requests, re-keying data between systems, drafting standard replies. You want it automated without losing control.":
    "يقضي الأشخاص المهرة ساعات في عمل متكرر محكوم بالقواعد: فرز الطلبات وإعادة إدخال البيانات وصياغة ردود نمطية. تريد أتمتته دون فقدان السيطرة.",
  "We build workflow automation and AI agents that connect to your existing systems, act within defined permissions, log what they do, and escalate to a person when they are unsure.":
    "نبني أتمتة لسير العمل ووكلاء ذكاء اصطناعي تتصل بأنظمتك الحالية، وتعمل ضمن صلاحيات محددة، وتسجّل ما تفعله، وتصعّد إلى شخص حين لا تكون متأكدة.",
  "Your systems do not talk to each other, your mobile app needs a proper backend, or a legacy API has become a bottleneck for every new feature.":
    "أنظمتك لا تتحدث مع بعضها، أو تطبيقك يحتاج نظاماً خلفياً حقيقياً، أو أصبحت واجهة قديمة عنق زجاجة لكل ميزة جديدة.",
  "We design and build APIs and backend services, and integrate fragmented business systems, with documentation and tests that make them safe to change.":
    "نصمّم ونبني واجهات API والخدمات الخلفية، ونربط الأنظمة المتفرقة، مع توثيق واختبارات تجعل تغييرها آمناً.",
  "You need to see and test the product before paying for code, and you need designs your developers can actually build from.":
    "تحتاج أن ترى المنتج وتختبره قبل الدفع مقابل الشيفرة، وتحتاج تصاميم يستطيع مطوروك البناء منها فعلاً.",
  "We design web and mobile products: user flows, wireframes, high-fidelity screens and clickable prototypes, structured as components so handoff to engineering is clean.":
    "نصمّم منتجات الويب والجوال: مسارات المستخدم والإطارات والشاشات عالية الدقة والنماذج القابلة للنقر، منظمة كمكونات ليكون التسليم للهندسة نظيفاً.",
  "Your roadmap is bigger than your team, and hiring locally is slow or expensive. You need engineers who can work as part of your team, not as a separate vendor.":
    "خارطة طريقك أكبر من فريقك، والتوظيف المحلي بطيء أو مكلف. تحتاج مهندسين يعملون كجزء من فريقك لا كمورّد منفصل.",
  "We provide named engineers who join your tools, repositories and meetings. You direct the work; we handle contracts, equipment and continuity.":
    "نوفّر مهندسين محددين بالاسم ينضمون إلى أدواتك ومستودعاتك واجتماعاتك. أنت توجّه العمل، ونتولى نحن العقود والمعدات والاستمرارية.",
  "Your application works but nobody owns it: dependencies age, OS updates break features, releases are manual and risky.":
    "تطبيقك يعمل لكن لا أحد يملكه: التبعيات تتقادم، وتحديثات النظام تكسر الميزات، والإصدارات يدوية ومحفوفة بالمخاطر.",
  "We maintain and operate existing applications, including ones we did not build, and set up the pipelines that make releases routine.":
    "نصون وندير التطبيقات القائمة، بما فيها ما لم نبنه نحن، ونجهّز مسارات تجعل الإصدارات أمراً روتينياً.",
  "Custom Web Application Development": "تطوير تطبيقات الويب المخصصة",
  "AI Automation and Agentic AI": "أتمتة الذكاء الاصطناعي والوكلاء",
  "Backend and API Development": "تطوير الأنظمة الخلفية وواجهات API",
  "Application Maintenance and DevOps": "صيانة التطبيقات وعمليات DevOps",
  "Software Development Partner for UAE Businesses": "شريك تطوير برمجيات للشركات في الإمارات",
  "Mobile apps, web platforms and AI products for UAE businesses, engineered remotely with written scope, shared working hours and clear milestones.":
    "تطبيقات جوال ومنصات ويب ومنتجات ذكاء اصطناعي للشركات في الإمارات، تُهندَس عن بُعد بنطاق مكتوب وساعات عمل مشتركة ومراحل واضحة.",
  "Software engineering for UAE businesses": "هندسة برمجيات للشركات في الإمارات",
  "MZA Logics is a software engineering and AI product development partner. We work with UAE founders, product teams and agencies remotely, with a written scope, scheduled calls and a build you can test at every milestone.":
    "MZA Logics شريك في هندسة البرمجيات وتطوير منتجات الذكاء الاصطناعي. نعمل مع المؤسسين وفرق المنتج والوكالات في الإمارات عن بُعد، بنطاق مكتوب ومكالمات مجدولة ونسخة يمكنك اختبارها عند كل مرحلة.",
  "The UAE is on Gulf Standard Time (UTC+4); we work on Pakistan Standard Time (UTC+5), one hour ahead.":
    "الإمارات على توقيت الخليج (UTC+4)، ونحن نعمل بتوقيت باكستان (UTC+5)، أي بفارق ساعة واحدة.",
  "With a one-hour difference, our normal working hours (Monday to Friday, 9:00–18:00 PKT) overlap almost entirely with the UAE working day.":
    "بفارق ساعة واحدة، تتقاطع ساعات عملنا الاعتيادية (الاثنين إلى الجمعة، 9:00–18:00 بتوقيت باكستان) مع يوم العمل في الإمارات بالكامل تقريباً.",
  "A mobile app or customer platform needed faster than local hiring allows": "تطبيق جوال أو منصة عملاء مطلوبة بأسرع مما يسمح به التوظيف المحلي",
  "Fragmented systems that need connecting into one workflow": "أنظمة متفرقة تحتاج الربط في سير عمل واحد",
  "AI features that must be accurate and reviewable before they reach customers": "ميزات ذكاء اصطناعي يجب أن تكون دقيقة وقابلة للمراجعة قبل أن تصل إلى العملاء",
  "Extra engineering capacity for a product or agency client project": "طاقة هندسية إضافية لمشروع منتج أو لعميل وكالة",
  "We are not in the same country. How do we collaborate?": "لسنا في البلد نفسه. كيف نتعاون؟",
  "Scheduled calls, a shared board, written progress updates and a build or demo at every milestone. The small time difference makes live collaboration straightforward.":
    "مكالمات مجدولة ولوحة مشتركة وتحديثات مكتوبة ونسخة أو عرض عند كل مرحلة. فارق التوقيت الصغير يجعل التعاون المباشر سهلاً.",
  "Do you have a UAE office?": "هل لديكم مكتب في الإمارات؟",
  "No. MZA Logics does not have a UAE office; we work with UAE clients remotely.": "لا. ليس لدى MZA Logics مكتب في الإمارات، ونعمل مع عملاء الإمارات عن بُعد.",
  "Arabic and right-to-left interfaces?": "الواجهات العربية ومن اليمين إلى اليسار؟",
  "We can build right-to-left layouts. Arabic copy should be written or reviewed by a fluent speaker, and we will say so in the scope.":
    "يمكننا بناء واجهات من اليمين إلى اليسار. ينبغي أن يكتب النص العربي أو يراجعه متحدث طليق، ونذكر ذلك في النطاق.",
  "Which currency will we be quoted in?": "بأي عملة سيكون عرض السعر؟",
  "Quotes are written per project. Tell us the currency you need on the discovery call and it will be stated in the written scope.":
    "تُكتب عروض الأسعار لكل مشروع. أخبرنا بالعملة التي تحتاجها في مكالمة الاستكشاف وستُذكر في نطاق العمل المكتوب.",
  "Can we meet in person?": "هل يمكننا اللقاء شخصياً؟",
  "Our default is video calls. In-person meetings can be discussed for larger engagements but are not assumed.":
    "الأصل لدينا مكالمات الفيديو. يمكن مناقشة اللقاءات الشخصية للاتفاقات الأكبر، لكنها ليست مفترضة.",
  "Are there regulatory requirements we should raise early?": "هل هناك متطلبات تنظيمية ينبغي أن نطرحها مبكراً؟",
  "Raise any data-residency or sector requirements at the start. We document how data flows so your own advisers can assess it; we do not give compliance assurances.":
    "اطرح أي متطلبات لإقامة البيانات أو للقطاع في البداية. نوثّق كيف تتدفق البيانات ليقيّمها مستشاروك، ولا نقدم ضمانات امتثال.",
  "Discuss a UAE project": "ناقش مشروع الإمارات",
  "Software Development Partner for Saudi Businesses": "شريك تطوير برمجيات للشركات في السعودية",
  "Mobile, web and AI engineering for businesses in Saudi Arabia delivered remotely: written scope, clear milestones and agreed overlap hours.":
    "هندسة للجوال والويب والذكاء الاصطناعي للشركات في السعودية تُسلَّم عن بُعد: نطاق مكتوب ومراحل واضحة وساعات تداخل متفق عليها.",
  "Software engineering for Saudi businesses": "هندسة برمجيات للشركات في السعودية",
  "We work with Saudi founders, digital teams and agencies remotely. Projects start with a written scope and run in milestones you can review.":
    "نعمل مع المؤسسين والفرق الرقمية والوكالات في السعودية عن بُعد. تبدأ المشاريع بنطاق مكتوب وتسير في مراحل يمكنك مراجعتها.",
  "Saudi Arabia is on Arabia Standard Time (UTC+3); we work on Pakistan Standard Time (UTC+5), two hours ahead.":
    "السعودية على التوقيت العربي (UTC+3)، ونحن نعمل بتوقيت باكستان (UTC+5)، أي بفارق ساعتين.",
  "Our working week is Monday to Friday, 9:00–18:00 PKT. The Saudi working week commonly runs Sunday to Thursday, so Monday to Thursday overlap fully; we agree Sunday and Friday arrangements per engagement.":
    "أسبوع عملنا من الاثنين إلى الجمعة، 9:00–18:00 بتوقيت باكستان. وأسبوع العمل السعودي عادة من الأحد إلى الخميس، فيتطابق الاثنين إلى الخميس بالكامل، ونتفق على ترتيبات الأحد والجمعة لكل اتفاق.",
  "Digital products and apps that need dependable engineering capacity": "منتجات وتطبيقات رقمية تحتاج طاقة هندسية يمكن الاعتماد عليها",
  "Operational software replacing manual processes": "برمجيات تشغيلية تحل محل العمليات اليدوية",
  "Web and mobile products that need Arabic and English interfaces": "منتجات ويب وجوال تحتاج واجهات بالعربية والإنجليزية",
  "Agencies needing a delivery partner for client work": "وكالات تحتاج شريك تنفيذ لعمل العملاء",
  "How does the different working week affect delivery?": "كيف يؤثر اختلاف أسبوع العمل في التسليم؟",
  "We plan around it at the start: agreed overlap hours, a named contact and a written milestone calendar so nothing depends on a single day.":
    "نخطط لذلك من البداية: ساعات تداخل متفق عليها وجهة اتصال محددة وتقويم مراحل مكتوب حتى لا يعتمد شيء على يوم واحد.",
  "Do you have a presence in Saudi Arabia?": "هل لديكم وجود في السعودية؟",
  "No. We do not have a presence in Saudi Arabia; we work with Saudi clients remotely.": "لا. ليس لدينا وجود في السعودية، ونعمل مع العملاء السعوديين عن بُعد.",
  "Arabic content?": "المحتوى العربي؟",
  "We can build bilingual, right-to-left interfaces. Arabic text should be reviewed by a fluent human before it is published; we do not rely on machine translation for customer-facing copy.":
    "يمكننا بناء واجهات ثنائية اللغة ومن اليمين إلى اليسار. ينبغي أن يراجع النص العربي شخص طليق قبل نشره، ولا نعتمد على الترجمة الآلية للنص الموجّه للعملاء.",
  "Can you meet local procurement or documentation needs?": "هل يمكنكم تلبية متطلبات المشتريات أو الوثائق المحلية؟",
  "We can provide a written scope, milestone plan and agreement terms. Specific procurement or registration requirements should be raised early so we can confirm what we can and cannot provide.":
    "يمكننا تقديم نطاق مكتوب وخطة مراحل وشروط اتفاق. ينبغي طرح متطلبات المشتريات أو التسجيل المحددة مبكراً لنؤكد ما نستطيع وما لا نستطيع تقديمه.",
  "How are payments structured?": "كيف تُنظَّم المدفوعات؟",
  "Per milestone or monthly, as set out in the written scope. Terms depend on the engagement, so we do not publish generic ones.":
    "حسب المرحلة أو شهرياً، كما هو موضح في نطاق العمل المكتوب. الشروط تعتمد على الاتفاق، لذلك لا ننشر شروطاً عامة.",
  "Discuss a Saudi project": "ناقش مشروعاً سعودياً",
  "Software Development Partner for UK Businesses": "شريك تطوير برمجيات للشركات في المملكة المتحدة",
  "Software engineering for UK startups, agencies and SMEs delivered remotely: written scope, milestone delivery and agreed overlap hours.":
    "هندسة برمجيات للشركات الناشئة والوكالات والمؤسسات الصغيرة والمتوسطة في المملكة المتحدة تُسلَّم عن بُعد: نطاق مكتوب وتسليم على مراحل وساعات تداخل متفق عليها.",
  "Software engineering for UK teams": "هندسة برمجيات للفرق في المملكة المتحدة",
  "UK startups, agencies and SMEs work with MZA Logics to build mobile apps, web platforms and AI features, with clear scope, direct access to engineers and a build to review at each milestone.":
    "تعمل الشركات الناشئة والوكالات والمؤسسات في المملكة المتحدة مع MZA Logics لبناء تطبيقات الجوال ومنصات الويب وميزات الذكاء الاصطناعي، بنطاق واضح ووصول مباشر إلى المهندسين ونسخة للمراجعة عند كل مرحلة.",
  "The UK is on GMT (UTC+0) in winter and BST (UTC+1) in summer; Pakistan Standard Time (UTC+5) is five hours ahead of GMT and four ahead of BST.":
    "المملكة المتحدة على توقيت غرينتش (UTC+0) شتاءً وعلى التوقيت الصيفي (UTC+1) صيفاً. توقيت باكستان (UTC+5) يتقدم بخمس ساعات على غرينتش وبأربع على التوقيت الصيفي.",
  "Our 9:00–18:00 PKT day ends at 13:00 GMT (14:00 BST), so UK mornings are the natural meeting window. We agree fixed overlap hours at kick-off.":
    "ينتهي يوم عملنا 9:00–18:00 بتوقيت باكستان عند 13:00 بتوقيت غرينتش (14:00 صيفاً)، لذا صباح المملكة المتحدة هو نافذة الاجتماع الطبيعية. نتفق على ساعات تداخل ثابتة عند البدء.",
  "A startup MVP that needs a defined scope before development spend": "نسخة أولى لشركة ناشئة تحتاج نطاقاً محدداً قبل الإنفاق على التطوير",
  "Extra engineering capacity without the delay of local recruitment": "طاقة هندسية إضافية دون تأخير التوظيف المحلي",
  "An agency needing white-label or disclosed delivery capacity": "وكالة تحتاج طاقة تنفيذ بعلامة بيضاء أو معلنة",
  "Existing applications needing maintenance and modernisation": "تطبيقات قائمة تحتاج صيانة وتحديثاً",
  "Is the time difference workable?": "هل فارق التوقيت قابل للإدارة؟",
  "Yes, with agreed overlap in UK mornings, written updates and a regular demo. We set the pattern at kick-off.":
    "نعم، مع تداخل متفق عليه في صباح المملكة المتحدة وتحديثات مكتوبة وعرض منتظم. نحدد النمط عند البدء.",
  "Do you handle UK data-protection requirements?": "هل تتعاملون مع متطلبات حماية البيانات في المملكة المتحدة؟",
  "We do not claim UK GDPR compliance on your behalf. We document how personal data flows through what we build so your own advisers can assess it, and any data-processing terms are agreed in writing before work that needs them.":
    "لا ندّعي الامتثال للائحة حماية البيانات البريطانية نيابة عنك. نوثّق كيف تتدفق البيانات الشخصية فيما نبنيه ليقيّمها مستشاروك، وأي شروط لمعالجة البيانات تُتفق كتابة قبل العمل الذي يحتاجها.",
  "Do you have a UK entity or office?": "هل لديكم كيان أو مكتب في المملكة المتحدة؟",
  "No. We do not have a UK entity or office; we work with UK clients remotely.": "لا. ليس لدينا كيان أو مكتب في المملكة المتحدة، ونعمل مع العملاء هناك عن بُعد.",
  "Ownership of approved deliverables is set out in the signed agreement. Code is delivered into your repository.":
    "ملكية المخرجات المعتمدة موضحة في الاتفاق الموقّع. تُسلَّم الشيفرة إلى مستودعك.",
  "Can you work alongside our in-house developers?": "هل يمكنكم العمل إلى جانب مطورينا الداخليين؟",
  "Yes. We can join your repositories, pull-request process and sprint rhythm.": "نعم. يمكننا الانضمام إلى مستودعاتكم وآلية طلبات الدمج وإيقاع العمل.",
  "Discuss a UK project": "ناقش مشروعاً في المملكة المتحدة",
  "For agencies and consultancies": "للوكالات والاستشارات",
  "An engineering delivery partner for your client work": "شريك تنفيذ هندسي لعمل عملائك",
  "You own the client relationship and the strategy. We provide the engineering: estimation, build and ongoing capacity, with direct access to the people doing the work.":
    "أنت تملك علاقة العميل والاستراتيجية. نحن نوفّر الهندسة: التقدير والبناء والطاقة المستمرة، مع وصول مباشر إلى من ينفّذ العمل.",
  "Engineering Delivery Partner for Digital Agencies": "شريك تنفيذ هندسي للوكالات الرقمية",
  "MZA Logics works with digital agencies and consultancies as an engineering delivery partner: mobile, web, backend, AI integrations and dedicated capacity.":
    "تعمل MZA Logics مع الوكالات الرقمية والاستشارات كشريك تنفيذ هندسي: جوال وويب وأنظمة خلفية وتكاملات ذكاء اصطناعي وطاقة مخصصة.",
  "Discuss a Partnership": "ناقش شراكة",
  "What we can deliver for your clients": "ما يمكننا تسليمه لعملائك",
  "Mobile development": "تطوير الجوال",
  "Android, iOS, Flutter and React Native": "Android وiOS وFlutter وReact Native",
  "Web development": "تطوير الويب",
  "Platforms, portals and dashboards": "منصات وبوابات ولوحات تحكم",
  "Backend engineering": "هندسة الأنظمة الخلفية",
  "APIs and system integrations": "واجهات API وتكاملات الأنظمة",
  "AI integrations": "تكاملات الذكاء الاصطناعي",
  "Features and automation for client products": "ميزات وأتمتة لمنتجات العملاء",
  "Dedicated capacity": "طاقة مخصصة",
  "Named engineers inside your delivery process": "مهندسون محددون بالاسم داخل عملية التسليم لديك",
  "How a partnership works": "كيف تعمل الشراكة",
  "Intro call to understand your client work and how you prefer to collaborate": "مكالمة تعارف لفهم عمل عملائك وكيف تفضّل التعاون",
  "Estimate and written scope for the first project, with assumptions": "تقدير ونطاق مكتوب للمشروع الأول، مع الافتراضات",
  "Working agreement covering confidentiality, ownership and disclosure": "اتفاق عمل يغطي السرية والملكية والإفصاح",
  "Delivery in milestones with updates you can pass on to your client": "تسليم على مراحل مع تحديثات يمكنك نقلها إلى عميلك",
  "Review, then agree ongoing capacity if it is working": "مراجعة، ثم الاتفاق على طاقة مستمرة إذا كان الأمر ناجحاً",
  "Communication and visibility": "التواصل والوضوح",
  "A named technical contact for each project": "جهة اتصال تقنية محددة لكل مشروع",
  "Work tracked on a board you can see": "العمل متابَع على لوحة يمكنك رؤيتها",
  "A build or demo at each agreed milestone": "نسخة أو عرض عند كل مرحلة متفق عليها",
  "Clear escalation when scope or assumptions change": "تصعيد واضح حين يتغير النطاق أو الافتراضات",
  "Can you work white-label?": "هل يمكنكم العمل بعلامة بيضاء؟",
  "White-label and disclosed partnerships are both possible. Which one applies, and what we may say publicly, is agreed in writing before the first project.":
    "الشراكة بعلامة بيضاء والشراكة المعلنة كلتاهما ممكنة. أيهما ينطبق، وما يجوز أن نقوله علناً، يُتفق عليه كتابة قبل المشروع الأول.",
  "How do you estimate work for our client proposals?": "كيف تقدّرون العمل لعروض عملائنا؟",
  "We review the requirements with you and return a written estimate with assumptions and milestones you can use in your own proposal. We do not publish partner rates here; they are quoted per engagement.":
    "نراجع المتطلبات معك ونعيد تقديراً مكتوباً مع الافتراضات والمراحل لتستخدمه في عرضك. لا ننشر أسعار الشركاء هنا، فهي تُسعَّر لكل اتفاق.",
  "How do we see progress?": "كيف نرى التقدم؟",
  "Through your own board or ours, regular written updates and a demo or build at each milestone, so you can report to your client with confidence.":
    "عبر لوحتك أو لوحتنا، وتحديثات مكتوبة منتظمة، وعرض أو نسخة عند كل مرحلة، حتى تبلّغ عميلك بثقة.",
  "What commercial terms apply?": "ما الشروط التجارية التي تنطبق؟",
  "Terms such as confidentiality, ownership and client-contact rules are set in a signed agreement. We do not offer standard referral or wholesale schemes on this page.":
    "شروط مثل السرية والملكية وقواعد التواصل مع العميل تُحدَّد في اتفاق موقّع. لا نعرض برامج إحالة أو أسعار جملة قياسية في هذه الصفحة.",
  "Tell us about your agency, the kind of client work you take on and where you need engineering support. We reply within one business day.":
    "أخبرنا عن وكالتك ونوع عمل العملاء الذي تتولاه وأين تحتاج الدعم الهندسي. نرد خلال يوم عمل واحد.",
  "Send partnership enquiry": "أرسل استفسار الشراكة",
  "A software engineering and AI product studio, building digital products for businesses worldwide.":
    "استوديو لهندسة البرمجيات وتطوير منتجات الذكاء الاصطناعي، يبني منتجات رقمية للشركات حول العالم.",
  "We build mobile apps, web platforms, and AI features for growing businesses — designed around how your company already operates, not forced into a template. You work with the engineers directly, and you own everything we make.":
    "نبني تطبيقات الجوال ومنصات الويب وميزات الذكاء الاصطناعي للشركات النامية — مصممة حول طريقة عمل شركتك، لا مفروضة في قالب. تعمل مع المهندسين مباشرة، وتملك كل ما نصنعه.",
  "Our story": "قصتنا",
  "Why we exist": "لماذا نوجد",
  "How we decide": "كيف نقرر",
  "Four commitments every project runs on": "أربعة التزامات يسير عليها كل مشروع",
  "These are written into every scope we sign — not aspirations, but terms you can hold us to.":
    "هذه مكتوبة في كل نطاق نوقّعه — ليست طموحات، بل شروط يمكنك محاسبتنا عليها.",
  "See how a project runs": "انظر كيف يسير المشروع",
  "Why teams choose us": "لماذا تختارنا الفرق",
  "The reasons buyers give us when they sign": "الأسباب التي يذكرها المشترون حين يوقّعون",
  "What you can hold us to": "ما يمكنك محاسبتنا عليه",
  "Who you talk to first": "من تتحدث إليه أولاً",
  Leadership: "القيادة",
  Since: "منذ",
  "How we got here": "كيف وصلنا إلى هنا",
  Stack: "التقنيات",
  "Technologies we work in": "التقنيات التي نعمل بها",
  "We are technology-agnostic and pick the stack that fits the product — this is what is already in the building.":
    "لا نتحيز لتقنية، ونختار ما يناسب المنتج — وهذا ما هو مستخدم لدينا فعلاً.",
  "What procurement asks, answered": "ما تسأله المشتريات، بإجابة",
  "See plans and pricing": "اطّلع على الباقات والأسعار",
  "The studio": "الاستوديو",
  "Hours & contact": "الساعات والتواصل",
  "We pick the stack that fits your product and your team's skills — never the other way around.":
    "نختار التقنية التي تناسب منتجك ومهارات فريقك — لا العكس.",
  "Apps on Google Play": "تطبيقات على Google Play",
  "MZA Logics was founded in 2021 by senior engineers who kept watching growing businesses get forced into software built for someone else. The studio exists to do the opposite: software designed around how your business already operates, at rates a growing company can actually pay.":
    "تأسست MZA Logics عام 2021 على يد مهندسين كبار ظلوا يرون الشركات النامية تُفرَض عليها برمجيات بُنيت لغيرهم. يوجد الاستوديو ليفعل العكس: برمجيات مصممة حول طريقة عمل نشاطك، بأسعار تستطيع شركة نامية دفعها فعلاً.",
  "We start with your workflow, your users, and your numbers — then pick the simplest technology that does the job. If a template or an off-the-shelf tool solves your problem better than custom code, we say so before you spend anything.":
    "نبدأ من سير عملك ومستخدميك وأرقامك — ثم نختار أبسط تقنية تؤدي المهمة. وإذا كان قالب أو أداة جاهزة تحل مشكلتك أفضل من شيفرة مخصصة، نقول ذلك قبل أن تنفق شيئاً.",
  UAE: "الإمارات",
  "Saudi Arabia": "السعودية",
  "United Kingdom": "المملكة المتحدة",
};
