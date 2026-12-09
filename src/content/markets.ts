import type { FaqItem } from "@/content/faqs";

/**
 * Market pages. Only facts we can stand behind: our hours and time zone,
 * the public working-week pattern in each market, and our services.
 * No offices, phone numbers, staff or clients are claimed in any market.
 * Arabic copy is intentionally absent until a fluent human reviewer signs it off.
 */
export type Market = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  intro: string;
  timezone: string;
  overlap: string;
  buyerProblems: string[];
  services: string[];
  concerns: { q: string; a: string }[];
  faqs: FaqItem[];
  cta: string;
};

export const markets: Market[] = [
  {
    slug: "uae",
    name: "United Arab Emirates",
    metaTitle: "Software Development Partner for UAE Businesses",
    metaDescription:
      "Mobile apps, web platforms and AI products for UAE businesses, engineered remotely with written scope, shared working hours and clear milestones.",
    headline: "Software engineering for UAE businesses",
    intro:
      "MZA Logics is a software engineering and AI product development partner. We work with UAE founders, product teams and agencies remotely, with a written scope, scheduled calls and a build you can test at every milestone.",
    timezone: "The UAE is on Gulf Standard Time (UTC+4); we work on Pakistan Standard Time (UTC+5), one hour ahead.",
    overlap:
      "With a one-hour difference, our normal working hours (Monday to Friday, 9:00–18:00 PKT) overlap almost entirely with the UAE working day.",
    buyerProblems: [
      "A mobile app or customer platform needed faster than local hiring allows",
      "Fragmented systems that need connecting into one workflow",
      "AI features that must be accurate and reviewable before they reach customers",
      "Extra engineering capacity for a product or agency client project",
    ],
    services: [
      "android-app-development",
      "ios-app-development",
      "custom-web-application-development",
      "ai-product-development",
      "dedicated-engineering-teams",
    ],
    concerns: [
      {
        q: "We are not in the same country. How do we collaborate?",
        a: "Scheduled calls, a shared board, written progress updates and a build or demo at every milestone. The small time difference makes live collaboration straightforward.",
      },
      {
        q: "Do you have a UAE office?",
        a: "No. MZA Logics does not have a UAE office; we work with UAE clients remotely.",
      },
      {
        q: "Arabic and right-to-left interfaces?",
        a: "We can build right-to-left layouts. Arabic copy should be written or reviewed by a fluent speaker, and we will say so in the scope.",
      },
    ],
    faqs: [
      {
        question: "Which currency will we be quoted in?",
        answer: "Quotes are written per project. Tell us the currency you need on the discovery call and it will be stated in the written scope.",
      },
      {
        question: "Can we meet in person?",
        answer: "Our default is video calls. In-person meetings can be discussed for larger engagements but are not assumed.",
      },
      {
        question: "Are there regulatory requirements we should raise early?",
        answer: "Raise any data-residency or sector requirements at the start. We document how data flows so your own advisers can assess it; we do not give compliance assurances.",
      },
    ],
    cta: "Discuss a UAE project",
  },
  {
    slug: "saudi-arabia",
    name: "Saudi Arabia",
    metaTitle: "Software Development Partner for Saudi Businesses",
    metaDescription:
      "Mobile, web and AI engineering for businesses in Saudi Arabia delivered remotely: written scope, clear milestones and agreed overlap hours.",
    headline: "Software engineering for Saudi businesses",
    intro:
      "We work with Saudi founders, digital teams and agencies remotely. Projects start with a written scope and run in milestones you can review.",
    timezone: "Saudi Arabia is on Arabia Standard Time (UTC+3); we work on Pakistan Standard Time (UTC+5), two hours ahead.",
    overlap:
      "Our working week is Monday to Friday, 9:00–18:00 PKT. The Saudi working week commonly runs Sunday to Thursday, so Monday to Thursday overlap fully; we agree Sunday and Friday arrangements per engagement.",
    buyerProblems: [
      "Digital products and apps that need dependable engineering capacity",
      "Operational software replacing manual processes",
      "Web and mobile products that need Arabic and English interfaces",
      "Agencies needing a delivery partner for client work",
    ],
    services: [
      "custom-web-application-development",
      "android-app-development",
      "flutter-app-development",
      "ai-automation-agentic-ai",
      "ui-ux-design",
    ],
    concerns: [
      {
        q: "How does the different working week affect delivery?",
        a: "We plan around it at the start: agreed overlap hours, a named contact and a written milestone calendar so nothing depends on a single day.",
      },
      {
        q: "Do you have a presence in Saudi Arabia?",
        a: "No. We do not have a presence in Saudi Arabia; we work with Saudi clients remotely.",
      },
      {
        q: "Arabic content?",
        a: "We can build bilingual, right-to-left interfaces. Arabic text should be reviewed by a fluent human before it is published; we do not rely on machine translation for customer-facing copy.",
      },
    ],
    faqs: [
      {
        question: "Can you meet local procurement or documentation needs?",
        answer: "We can provide a written scope, milestone plan and agreement terms. Specific procurement or registration requirements should be raised early so we can confirm what we can and cannot provide.",
      },
      {
        question: "How are payments structured?",
        answer: "Per milestone or monthly, as set out in the written scope. Terms depend on the engagement, so we do not publish generic ones.",
      },
    ],
    cta: "Discuss a Saudi project",
  },
  {
    slug: "uk",
    name: "United Kingdom",
    metaTitle: "Software Development Partner for UK Businesses",
    metaDescription:
      "Software engineering for UK startups, agencies and SMEs delivered remotely: written scope, milestone delivery and agreed overlap hours.",
    headline: "Software engineering for UK teams",
    intro:
      "UK startups, agencies and SMEs work with MZA Logics to build mobile apps, web platforms and AI features, with clear scope, direct access to engineers and a build to review at each milestone.",
    timezone: "The UK is on GMT (UTC+0) in winter and BST (UTC+1) in summer; Pakistan Standard Time (UTC+5) is five hours ahead of GMT and four ahead of BST.",
    overlap:
      "Our 9:00–18:00 PKT day ends at 13:00 GMT (14:00 BST), so UK mornings are the natural meeting window. We agree fixed overlap hours at kick-off.",
    buyerProblems: [
      "A startup MVP that needs a defined scope before development spend",
      "Extra engineering capacity without the delay of local recruitment",
      "An agency needing white-label or disclosed delivery capacity",
      "Existing applications needing maintenance and modernisation",
    ],
    services: [
      "mvp-development",
      "saas-development",
      "react-native-development",
      "dedicated-engineering-teams",
      "application-maintenance-devops",
    ],
    concerns: [
      {
        q: "Is the time difference workable?",
        a: "Yes, with agreed overlap in UK mornings, written updates and a regular demo. We set the pattern at kick-off.",
      },
      {
        q: "Do you handle UK data-protection requirements?",
        a: "We do not claim UK GDPR compliance on your behalf. We document how personal data flows through what we build so your own advisers can assess it, and any data-processing terms are agreed in writing before work that needs them.",
      },
      {
        q: "Do you have a UK entity or office?",
        a: "No. We do not have a UK entity or office; we work with UK clients remotely.",
      },
    ],
    faqs: [
      {
        question: "Who owns the code?",
        answer: "Ownership of approved deliverables is set out in the signed agreement. Code is delivered into your repository.",
      },
      {
        question: "Can you work alongside our in-house developers?",
        answer: "Yes. We can join your repositories, pull-request process and sprint rhythm.",
      },
    ],
    cta: "Discuss a UK project",
  },
];

export const getMarket = (slug: string) => markets.find((m) => m.slug === slug);
