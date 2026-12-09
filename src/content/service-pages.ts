import type { FaqItem } from "@/content/faqs";

/**
 * The thirteen dedicated service pages at /services/[slug].
 *
 * Rules for editing this file:
 *  - no prices, timelines, screen counts or guarantees (those belong to an approved scope);
 *  - `proof` may only list slugs that exist in case-studies.ts, and a page with
 *    no honest proof leaves it empty rather than borrowing unrelated work;
 *  - every page needs its own buyer problem and FAQs, never copied across pages.
 */
export type ServicePage = {
  slug: string;
  group: "Mobile" | "Web and product" | "AI" | "Engineering";
  title: string;
  /** <title> text, search-intent first. */
  metaTitle: string;
  metaDescription: string;
  buyerProblem: string;
  intro: string;
  useCases: string[];
  included: string[];
  approach: string;
  technology: string[];
  milestones: string[];
  proof: string[];
  faqs: FaqItem[];
  related: string[];
};

export const servicePages: ServicePage[] = [
  {
    slug: "android-app-development",
    group: "Mobile",
    title: "Android App Development",
    metaTitle: "Android App Development Company",
    metaDescription:
      "Android apps built in Kotlin or Java with a written scope, weekly builds and store submission handled. Published Google Play work you can open and check.",
    buyerProblem:
      "You need an Android app that behaves on the device mix your customers actually use, and a partner who can take it through Google Play review rather than hand over a build file.",
    intro:
      "Android is where MZA Logics has the most published work. We build native Android apps, plan for the range of screen sizes and OS versions your audience uses, and handle Play Console setup, review replies and post-launch fixes as part of the engagement. You get a build you can install at every agreed milestone.",
    useCases: [
      "A consumer app that has to run well on mid-range and older devices",
      "A companion app for an existing web product or hardware device",
      "A utility or media app with offline use, background work or permissions-heavy features",
      "A rebuild of an Android app that has become hard to change",
    ],
    included: [
      "Written scope covering features, screens, integrations and assumptions",
      "Native Android build with an installable build for each agreed milestone",
      "Backend or API integration for the features in scope",
      "Google Play listing preparation, submission and review replies",
      "Hand-over of source code and build instructions under the signed agreement",
    ],
    approach:
      "We start by agreeing which Android versions and device classes matter for your users, then build the riskiest features first so surprises show up early. Each milestone produces an installable build you can test yourselves.",
    technology: ["Kotlin", "Java", "Jetpack Compose", "Android SDK", "Firebase", "REST and GraphQL APIs"],
    milestones: [
      "Scope and device-support decisions",
      "Design of the core flows",
      "Feature milestones with installable builds",
      "Testing on real devices",
      "Play Console submission",
      "Post-launch fixes as agreed",
    ],
    proof: [
      "flight-tracker",
      "picsgen-ai-art-photo-editor",
      "live-earth-map",
      "translate-all",
      "screen-mirroring-tv",
      "wallbox-live-wallpapers",
    ],
    faqs: [
      {
        question: "Native Android, or Flutter and React Native?",
        answer:
          "If Android is your only target, or you need deep hardware and OS integration, native is usually the cleaner choice. If you need iOS as well, we compare native against a shared codebase on your specific features before recommending one.",
      },
      {
        question: "Do you publish the app to Google Play for us?",
        answer:
          "Yes, submission and review replies are part of the work. The Play developer account should stay in your organisation's name so you own the listing.",
      },
      {
        question: "Can you take over an existing Android app?",
        answer:
          "We can review the code first and tell you in writing whether it is maintainable, needs targeted repair, or is cheaper to rebuild.",
      },
    ],
    related: ["ios-app-development", "flutter-app-development", "backend-api-development"],
  },
  {
    slug: "ios-app-development",
    group: "Mobile",
    title: "iOS App Development",
    metaTitle: "iOS App Development Services",
    metaDescription:
      "iPhone and iPad apps built in Swift with a written scope, TestFlight builds at each milestone and App Store submission support.",
    buyerProblem:
      "You need an iPhone app that passes App Store review, feels native, and does not depend on a single freelancer who knows the code.",
    intro:
      "We build iOS apps in Swift and SwiftUI, with TestFlight builds at each milestone so your team and stakeholders can use the product while it is still being built.",
    useCases: [
      "A customer-facing app where polish and platform conventions matter",
      "A field or staff app distributed through TestFlight or Apple Business Manager",
      "An iOS version of a product that already exists on the web or Android",
      "Apps that use camera, location, notifications, payments or on-device features",
    ],
    included: [
      "Written scope with the iOS versions and devices supported",
      "Native Swift/SwiftUI build with TestFlight distribution",
      "API and backend integration for the features in scope",
      "App Store Connect setup, submission and review support",
      "Source code hand-over under the signed agreement",
    ],
    approach:
      "We design to Apple's interface conventions, get a testable build into TestFlight early, and treat App Store review requirements (privacy declarations, permissions wording, in-app purchase rules) as scope items rather than last-minute surprises.",
    technology: ["Swift", "SwiftUI", "UIKit", "TestFlight", "Core Data", "REST and GraphQL APIs"],
    milestones: [
      "Scope, devices and privacy decisions",
      "Interface design and prototype",
      "Feature milestones via TestFlight",
      "Testing and review preparation",
      "App Store submission",
      "Post-launch fixes as agreed",
    ],
    proof: [],
    faqs: [
      {
        question: "Do you have iOS apps you can show?",
        answer:
          "Our published, publicly verifiable mobile work is mostly on Google Play. We do not list iOS projects here until they are approved for public display; ask us for relevant references on a call.",
      },
      {
        question: "Who owns the Apple developer account?",
        answer:
          "It should be registered to your organisation so the app and its listing stay under your control. We can guide the setup.",
      },
      {
        question: "Can the same team build Android as well?",
        answer:
          "Yes. We will tell you whether two native apps or one shared codebase fits your feature list better.",
      },
    ],
    related: ["flutter-app-development", "react-native-development", "android-app-development"],
  },
  {
    slug: "flutter-app-development",
    group: "Mobile",
    title: "Flutter App Development",
    metaTitle: "Flutter App Development Company",
    metaDescription:
      "One Flutter codebase for iOS and Android when it fits your product. Honest guidance on when Flutter is the right choice and when native is better.",
    buyerProblem:
      "You want iOS and Android without paying for two separate builds, but you are unsure what you give up by sharing one codebase.",
    intro:
      "Flutter lets one team ship consistent interfaces on both platforms. We use it where the product is interface-driven and tell you plainly where native code would serve you better.",
    useCases: [
      "A startup that needs both stores from one budget",
      "Apps with custom, branded interfaces and animation",
      "Internal or customer apps where feature parity across platforms matters more than platform-specific polish",
      "Moving a prototype to a maintainable production codebase",
    ],
    included: [
      "Written scope and a platform-parity list",
      "Single Flutter codebase for iOS and Android",
      "Native modules where a feature genuinely needs them",
      "Backend integration, store submission and hand-over",
    ],
    approach:
      "Before committing, we check your required features against what Flutter handles well. If a critical feature needs heavy native code, we say so in the scope rather than discovering it mid-build.",
    technology: ["Flutter", "Dart", "Riverpod / Bloc", "Firebase", "Platform channels", "REST APIs"],
    milestones: [
      "Feature fit check and scope",
      "Design system and prototype",
      "Shared-codebase feature milestones",
      "Testing on both platforms",
      "Store submissions",
    ],
    proof: [],
    faqs: [
      {
        question: "When is Flutter the wrong choice?",
        answer:
          "When the product depends on deep, platform-specific hardware or OS features, or when your team already has strong native or React expertise you want to reuse.",
      },
      {
        question: "Is performance as good as native?",
        answer:
          "For most business and consumer apps it is entirely adequate. For graphics-intensive or hardware-bound products we would test a critical screen first and share the result.",
      },
    ],
    related: ["react-native-development", "ios-app-development", "android-app-development"],
  },
  {
    slug: "react-native-development",
    group: "Mobile",
    title: "React Native Development",
    metaTitle: "React Native Development Services",
    metaDescription:
      "React Native apps for teams that already use React and TypeScript on the web. Share logic and skills across web and mobile.",
    buyerProblem:
      "Your team already works in React and TypeScript and wants a mobile app that shares skills, and where sensible code, with the web product.",
    intro:
      "React Native fits when mobile is an extension of a React web product or when you want to hire and maintain with one JavaScript skill set. We build it with TypeScript and proper native-module discipline.",
    useCases: [
      "Extending an existing React web app to iOS and Android",
      "Products where web and mobile share API clients and business logic",
      "Teams that want in-house developers to be able to maintain the mobile app",
    ],
    included: [
      "Written scope and shared-code strategy",
      "TypeScript React Native app for iOS and Android",
      "API integration and authentication",
      "OTA update setup where appropriate, store submission, hand-over",
    ],
    approach:
      "We agree up front which code is shared with the web product and which is mobile-specific, keep dependencies deliberately small, and document native modules so your team is not locked out of upgrades.",
    technology: ["React Native", "TypeScript", "Expo", "React Query", "REST and GraphQL APIs", "Firebase"],
    milestones: [
      "Shared-code and platform scope",
      "Navigation and design system",
      "Feature milestones with test builds",
      "Device testing",
      "Store submission",
    ],
    proof: [],
    faqs: [
      {
        question: "Can you work with our existing React team?",
        answer:
          "Yes. We can build alongside your engineers, follow your repository conventions and hand over with documentation they can run.",
      },
      {
        question: "Expo or bare React Native?",
        answer:
          "We choose per project. Expo speeds up most apps; bare workflows are used when a native dependency requires them. The trade-off is explained in the scope.",
      },
    ],
    related: ["flutter-app-development", "custom-web-application-development", "ios-app-development"],
  },
  {
    slug: "custom-web-application-development",
    group: "Web and product",
    title: "Custom Web Application Development",
    metaTitle: "Custom Web Application Development",
    metaDescription:
      "Portals, dashboards and internal systems built to fit how your business works, with source code in your repository from day one.",
    buyerProblem:
      "Your operation runs on spreadsheets, email chains and tools that almost fit. You need a web system that matches your actual workflow.",
    intro:
      "We build the web applications a business runs on: customer portals, admin dashboards, booking and order systems, and internal tools. The stack is chosen for your team's ability to maintain it afterwards.",
    useCases: [
      "A customer or partner portal with logins and role-based access",
      "An internal dashboard replacing spreadsheet-based reporting",
      "A workflow or approval system for operations teams",
      "A marketplace or booking platform with payments",
    ],
    included: [
      "Written scope with roles, workflows and integrations",
      "Responsive web application and admin interface",
      "Authentication and permissions designed for your roles",
      "Integrations with the systems in scope (payments, CRM, email)",
      "Code in your repository, deployment support and hand-over",
    ],
    approach:
      "We map your real workflow before choosing technology, build the highest-value path first, and put it in front of the people who will use it before the rest is built.",
    technology: ["Next.js", "React", "TypeScript", "Laravel", "Python (Django, FastAPI)", "PostgreSQL", "MySQL"],
    milestones: [
      "Workflow mapping and written scope",
      "Design and clickable prototype",
      "Core workflow build and review",
      "Remaining features and integrations",
      "Testing and launch",
      "Support period as agreed",
    ],
    proof: ["real-chemistry", "logisnext-americas", "laugh-factory", "grace-bay-resorts", "sellio", "voice-actor-studio"],
    faqs: [
      {
        question: "Which technology will you use?",
        answer:
          "The one that fits your product and the team who will maintain it: typically Next.js, Laravel or Python. We explain the reasoning in the scope.",
      },
      {
        question: "Can we start with a small first release?",
        answer:
          "Yes, and we recommend it. A prioritised first release gets real feedback before you commit to the full scope.",
      },
      {
        question: "Can you integrate with our existing systems?",
        answer:
          "Usually yes, if they expose an API or database access. We confirm what is feasible during scoping.",
      },
    ],
    related: ["saas-development", "backend-api-development", "ui-ux-design"],
  },
  {
    slug: "saas-development",
    group: "Web and product",
    title: "SaaS Development",
    metaTitle: "SaaS Product Development Partner",
    metaDescription:
      "Multi-tenant SaaS products engineered for subscriptions, accounts, permissions and growth, from first release to scale-up.",
    buyerProblem:
      "A SaaS product has requirements a normal web app does not: tenants, billing, roles, onboarding and an upgrade path. Getting these wrong early is expensive later.",
    intro:
      "We engineer SaaS products with the account, subscription and permission foundations in place from the first release, so adding features does not mean re-architecting.",
    useCases: [
      "A new SaaS product moving from validated idea to a paid first release",
      "An existing tool being turned into a multi-customer subscription product",
      "A SaaS product whose early codebase now slows every release",
    ],
    included: [
      "Written scope including tenancy, roles and billing approach",
      "Account, authentication and permission foundations",
      "Subscription and payment integration",
      "Admin tooling and basic usage reporting",
      "Hand-over documentation and deployment pipeline",
    ],
    approach:
      "We decide the data and tenancy model first, because it is the hardest thing to change later. Features are then built in order of customer value, with release-by-release scope agreements.",
    technology: ["Next.js", "TypeScript", "Laravel", "Python", "PostgreSQL", "Stripe", "AWS / GCP"],
    milestones: [
      "Product and tenancy definition",
      "Foundations: accounts, roles, billing",
      "Core feature milestones",
      "Beta with real users",
      "Launch and monitoring set-up",
    ],
    proof: ["sellio", "inro"],
    faqs: [
      {
        question: "Do you help define the product, or only build it?",
        answer:
          "Both. If the scope is still open, a scope and prototype stage comes first so the build is based on decisions, not guesses.",
      },
      {
        question: "Who owns the SaaS code and data?",
        answer:
          "Ownership of approved deliverables is set out in the signed agreement. Your customer data stays in infrastructure you control.",
      },
    ],
    related: ["mvp-development", "custom-web-application-development", "application-maintenance-devops"],
  },
  {
    slug: "mvp-development",
    group: "Web and product",
    title: "MVP Development",
    metaTitle: "MVP Development for Founders and Product Teams",
    metaDescription:
      "Define the smallest product that can test your idea, then build it. Prioritised first-release scope, prototype and a build estimate you can plan around.",
    buyerProblem:
      "You have an idea but not a defined first release. The risk is building too much, too early, on assumptions nobody has tested.",
    intro:
      "We help founders and product teams decide what the first release must contain, and then build it. When the scope is still open, the scope and prototype sprint is the recommended starting point.",
    useCases: [
      "A founder validating a product before raising or spending more",
      "A company testing a new internal or customer-facing product",
      "A prototype that now needs to become something real users can use",
    ],
    included: [
      "Prioritised first-release scope with exclusions made explicit",
      "Key user flows and design for the agreed screens",
      "Build milestones with a written estimate",
      "A working first release when you decide to proceed",
    ],
    approach:
      "We cut scope aggressively, write down what is deliberately left out, and get a clickable prototype in front of real users before engineering begins.",
    technology: ["Next.js", "React Native", "Flutter", "Laravel", "Python", "Firebase", "Figma"],
    milestones: [
      "Product definition",
      "Prototype of agreed screens",
      "Estimate and milestone plan",
      "Build of the first release",
      "Launch and feedback loop",
    ],
    proof: ["sellio", "inro", "digsup"],
    faqs: [
      {
        question: "What is the scope and prototype sprint?",
        answer:
          "A product-definition and prototype engagement, not a complete software development project. See the pricing page for the current approved terms, exclusions and conditions.",
      },
      {
        question: "How long does an MVP take?",
        answer:
          "That depends on the approved scope, so we do not quote timelines before one exists. The estimate and milestones come out of the definition stage.",
      },
      {
        question: "Can the prototype be reused in the build?",
        answer:
          "The designs usually carry straight into development. Whether prototype code is reused depends on how it was built; we tell you honestly.",
      },
    ],
    related: ["saas-development", "ui-ux-design", "custom-web-application-development"],
  },
  {
    slug: "ai-product-development",
    group: "AI",
    title: "AI Product Development",
    metaTitle: "AI Product Development Company",
    metaDescription:
      "Add AI capabilities to your product with permissions, citations, evaluation and human review designed in, not bolted on afterwards.",
    buyerProblem:
      "You want AI in your product, but you need it to be accurate enough to trust, respect who can see what, and be measurable rather than a demo.",
    intro:
      "We build AI features into real products: assistants that answer from your own documents, extraction from paperwork, summarisation, and image or media tools. Each comes with an evaluation set so quality is measured, not assumed.",
    useCases: [
      "An assistant that answers questions from your documents and shows sources",
      "Extracting structured data from forms, invoices or emails with a review queue",
      "AI image or media features inside a consumer app",
      "Adding AI search or summaries to an existing product",
    ],
    included: [
      "Use-case definition and a decision on whether AI is the right tool",
      "Model and architecture selection with reasons",
      "Evaluation set so you can measure quality over time",
      "Permissions, logging and human-review paths where needed",
      "Integration into your product and hand-over",
    ],
    approach:
      "We begin with the evaluation criteria: what a good answer looks like and what a failure costs. That determines the architecture, not the other way round. AI-assisted engineering is reviewed by a named engineer before anything merges.",
    technology: ["LLM APIs", "Retrieval (RAG)", "Vector databases", "Python", "TypeScript", "Evaluation tooling"],
    milestones: [
      "Use case and success criteria",
      "Prototype against real sample data",
      "Evaluation and iteration",
      "Integration, permissions and logging",
      "Launch with monitoring",
    ],
    proof: [
      "picsgen-ai-art-photo-editor",
      "pixnova-ai-photo-editor",
      "ai-voice-changer",
      "beauty-cam-ai-generation",
      "aspireai-art-video-generator",
      "ai-tattoo-generator",
    ],
    faqs: [
      {
        question: "How do you handle accuracy and hallucination?",
        answer:
          "We design for it: answers cite sources, uncertain cases go to a person, and an evaluation set tracks quality. We do not promise perfect accuracy.",
      },
      {
        question: "Where does our data go?",
        answer:
          "That depends on the model provider and hosting you choose. We document the data flow so your own security and legal review can assess it. We do not make compliance claims on your behalf.",
      },
      {
        question: "Is AI always the right answer?",
        answer:
          "No. If a rules-based or conventional approach solves the problem more reliably, we will say so.",
      },
    ],
    related: ["ai-automation-agentic-ai", "backend-api-development", "saas-development"],
  },
  {
    slug: "ai-automation-agentic-ai",
    group: "AI",
    title: "AI Automation and Agentic AI",
    metaTitle: "AI Automation and Agentic AI Development",
    metaDescription:
      "Automate repetitive business operations with AI agents and workflows that log every action and hand uncertain cases to a person.",
    buyerProblem:
      "Skilled people spend hours on repetitive, rule-heavy work: triaging requests, re-keying data between systems, drafting standard replies. You want it automated without losing control.",
    intro:
      "We build workflow automation and AI agents that connect to your existing systems, act within defined permissions, log what they do, and escalate to a person when they are unsure.",
    useCases: [
      "Triage and routing of inbound requests, emails or tickets",
      "Moving and reconciling data across disconnected systems",
      "Drafting responses or reports that a person approves",
      "Back-office processes that currently depend on manual checks",
    ],
    included: [
      "Process mapping to find what is safe and worthwhile to automate",
      "Agent or workflow built against your systems and APIs",
      "Defined permissions and an action log",
      "Human approval steps where the cost of error is high",
      "Monitoring and hand-over documentation",
    ],
    approach:
      "We automate a narrow process end to end first, measure it against how your team does it today, and widen only when it holds up. Agents get the least access they need.",
    technology: ["LLM APIs", "Workflow engines", "Python", "TypeScript", "REST APIs and webhooks", "Queues"],
    milestones: [
      "Process mapping and risk review",
      "Narrow automation pilot",
      "Measurement against current process",
      "Extension and integration",
      "Monitoring and hand-over",
    ],
    proof: [],
    faqs: [
      {
        question: "What stops an agent from doing something harmful?",
        answer:
          "Scoped permissions, action logging, approval steps for sensitive actions, and limits on what systems it can touch. Autonomy is added gradually.",
      },
      {
        question: "Which processes are good candidates?",
        answer:
          "High-volume, rule-based work with clear inputs and outputs, where an occasional escalation to a person is acceptable.",
      },
    ],
    related: ["ai-product-development", "backend-api-development", "custom-web-application-development"],
  },
  {
    slug: "backend-api-development",
    group: "Engineering",
    title: "Backend and API Development",
    metaTitle: "Backend and API Development Services",
    metaDescription:
      "APIs and backend systems that connect your applications and data reliably, documented so your team and partners can build on them.",
    buyerProblem:
      "Your systems do not talk to each other, your mobile app needs a proper backend, or a legacy API has become a bottleneck for every new feature.",
    intro:
      "We design and build APIs and backend services, and integrate fragmented business systems, with documentation and tests that make them safe to change.",
    useCases: [
      "A backend for a new mobile or web product",
      "Connecting CRM, accounting, payments and operations tools",
      "A public or partner API for your platform",
      "Refactoring a slow or fragile backend",
    ],
    included: [
      "API design and written specification",
      "Implementation with automated tests",
      "Authentication, authorisation and rate limiting",
      "Integration with third-party services",
      "Documentation and deployment pipeline",
    ],
    approach:
      "We agree the API contract first so front-end and mobile teams can work in parallel, then build with tests around the behaviour you depend on.",
    technology: ["Node.js / TypeScript", "Laravel (PHP)", "Python (Django, FastAPI)", "PostgreSQL", "MySQL", "Redis", "OpenAPI"],
    milestones: [
      "Requirements and API contract",
      "Core endpoints and data model",
      "Integrations",
      "Testing and security review of the code we write",
      "Deployment and documentation",
    ],
    proof: ["ecommerce-data-aggregator"],
    faqs: [
      {
        question: "Can you work with a backend we already have?",
        answer:
          "Yes. We review it, document what we find and extend or refactor it as agreed.",
      },
      {
        question: "REST or GraphQL?",
        answer:
          "REST is our default for simplicity; we recommend GraphQL where clients genuinely need flexible queries.",
      },
    ],
    related: ["application-maintenance-devops", "saas-development", "ai-automation-agentic-ai"],
  },
  {
    slug: "ui-ux-design",
    group: "Web and product",
    title: "UI/UX Design",
    metaTitle: "UI/UX Design for Apps and Web Platforms",
    metaDescription:
      "Research, user flows and developer-ready Figma designs for web and mobile products, built to be implemented rather than admired.",
    buyerProblem:
      "You need to see and test the product before paying for code, and you need designs your developers can actually build from.",
    intro:
      "We design web and mobile products: user flows, wireframes, high-fidelity screens and clickable prototypes, structured as components so handoff to engineering is clean.",
    useCases: [
      "Designing a new product before development starts",
      "Redesigning an existing interface that confuses users",
      "Creating a design system so a growing product stays consistent",
    ],
    included: [
      "User flows and wireframes",
      "High-fidelity designs for the agreed screens",
      "Clickable prototype",
      "Component-based Figma files with states",
      "Design system basics: colour, type, spacing, components",
    ],
    approach:
      "We design the main flows first, test them with a clickable prototype, and only then polish. Designers and engineers review together so nothing is designed that cannot be built.",
    technology: ["Figma", "Design systems", "Prototyping", "Accessibility review", "Responsive design"],
    milestones: [
      "Goals, users and flows",
      "Wireframes and review",
      "High-fidelity design",
      "Clickable prototype",
      "Developer handoff",
    ],
    proof: ["grace-bay-resorts", "laugh-factory", "picsgen-ai-art-photo-editor", "afzalmart", "wallbox-live-wallpapers", "glore-sense"],
    faqs: [
      {
        question: "Can we hire you for design only?",
        answer:
          "Yes. Designs are delivered in Figma and can be built by your own team or another vendor.",
      },
      {
        question: "Do you design for right-to-left languages?",
        answer:
          "We can design RTL layouts. Arabic copy itself should be written or reviewed by a fluent speaker.",
      },
    ],
    related: ["mvp-development", "custom-web-application-development", "flutter-app-development"],
  },
  {
    slug: "dedicated-engineering-teams",
    group: "Engineering",
    title: "Dedicated Engineering Teams",
    metaTitle: "Dedicated Software Engineers and Teams",
    metaDescription:
      "Add named engineers to your team on a monthly basis, working in your repository, tools and rituals, with direct communication.",
    buyerProblem:
      "Your roadmap is bigger than your team, and hiring locally is slow or expensive. You need engineers who can work as part of your team, not as a separate vendor.",
    intro:
      "We provide named engineers who join your tools, repositories and meetings. You direct the work; we handle contracts, equipment and continuity.",
    useCases: [
      "Extending a product team during a build-heavy period",
      "Adding mobile, backend or QA skills you lack in-house",
      "An agency needing reliable delivery capacity for client work",
    ],
    included: [
      "Named engineers with agreed skills and seniority",
      "Work in your repositories, tickets and communication channels",
      "Regular progress updates and a single point of contact",
      "Replacement and continuity arrangements as agreed in the contract",
    ],
    approach:
      "We start with a defined first project or sprint so working practices are proven before the engagement grows. Roles, overlap hours and review expectations are written down.",
    technology: ["Mobile (Android, iOS, Flutter, React Native)", "Web (React, Next.js, Laravel, Python)", "Backend and API", "QA and test automation", "DevOps"],
    milestones: [
      "Skills and overlap-hours agreement",
      "Onboarding to your tools",
      "First delivery sprint",
      "Ongoing review and adjustment",
    ],
    proof: ["flight-tracker", "picsgen-ai-art-photo-editor", "real-chemistry", "live-earth-map", "grace-bay-resorts", "translate-all"],
    faqs: [
      {
        question: "Can your engineers work our time zone hours?",
        answer:
          "We work Pakistan Standard Time (UTC+5) and agree overlap hours with your team. Overlap depends on your time zone and is set during onboarding.",
      },
      {
        question: "How is pricing set?",
        answer:
          "Rates depend on role and seniority. See the talent page for the currently published rates, or ask for a written quote.",
      },
    ],
    related: ["backend-api-development", "application-maintenance-devops", "android-app-development"],
  },
  {
    slug: "application-maintenance-devops",
    group: "Engineering",
    title: "Application Maintenance and DevOps",
    metaTitle: "Application Maintenance and DevOps Support",
    metaDescription:
      "Keep live applications updated, monitored and deployable: bug fixes, OS and dependency updates, CI/CD pipelines and cloud infrastructure.",
    buyerProblem:
      "Your application works but nobody owns it: dependencies age, OS updates break features, releases are manual and risky.",
    intro:
      "We maintain and operate existing applications, including ones we did not build, and set up the pipelines that make releases routine.",
    useCases: [
      "An app that needs updates for new Android or iOS releases",
      "A web product with no automated deployment or monitoring",
      "A business-critical system whose original developer has left",
    ],
    included: [
      "Initial review of the code, infrastructure and risks",
      "Bug fixes and dependency and platform updates",
      "CI/CD pipeline and repeatable deployments",
      "Monitoring and error reporting set-up",
      "Written maintenance scope agreed in advance",
    ],
    approach:
      "We begin with a written review of what we have inherited, fix the highest-risk issues first, and then agree a maintenance scope that matches how much change your product actually needs.",
    technology: ["GitHub Actions", "Docker", "AWS", "GCP", "Linux hosting", "Sentry-style error monitoring", "Firebase"],
    milestones: [
      "Review and risk report",
      "Priority fixes",
      "Pipeline and monitoring set-up",
      "Ongoing maintenance as agreed",
    ],
    proof: [],
    faqs: [
      {
        question: "Can you maintain an application someone else built?",
        answer:
          "Yes. We review it first and tell you what condition it is in before agreeing a maintenance scope.",
      },
      {
        question: "Do you offer uptime guarantees?",
        answer:
          "Any service levels are defined in a written agreement for a specific system; we do not publish generic uptime promises.",
      },
    ],
    related: ["backend-api-development", "dedicated-engineering-teams", "saas-development"],
  },
];

export function getServicePage(slug: string) {
  return servicePages.find((page) => page.slug === slug);
}

export const serviceGroups = ["Mobile", "Web and product", "AI", "Engineering"] as const;
