import { promo, isPromoActive } from "@/content/promo";

export type FaqItem = { question: string; answer: string };

export const homeFaqs: FaqItem[] = [
  {
    question: "Do you build with AI, or by hand?",
    answer:
      "Both — you choose. On the AI-driven track our engineers direct AI through scaffolding, migrations, test drafts, and documentation, then review every diff before it merges. On the hand-crafted track no generative tooling touches your project and you get a written attestation of a fully human-authored codebase. Same team and same standards either way. Any difference in hours is confirmed in the written scope.",
  },
  {
    question: "What does it cost?",
    answer: isPromoActive()
      ? `While the ${promo.eyebrow.toLowerCase()} runs (${promo.endsLabel.replace(/^Ends/, "ends")}), prices start at $940 on the AI-driven track and $1,420 hand-crafted — ${promo.discountLabel} the standard $1,340 / $2,030. Production platforms typically start at $2,770 and $3,970, and dedicated engineers at $1,010 per month. The final number always follows a discovery call, not a tier.`
      : "Projects start at $1,340 on the AI-driven track and $2,030 hand-crafted. Production platforms typically start at $3,960 and $5,670, and dedicated engineers at $1,440 per month. The final number always follows a discovery call, not a tier.",
  },
  {
    question: "What does MZA Logics actually build?",
    answer:
      "Custom software, mobile apps (Android, iOS, Flutter, React Native), web and CMS platforms, cloud and DevOps, UI/UX, and QA. We are technology-agnostic and pick the stack that fits your product.",
  },
  {
    question: "How do you run a project?",
    answer:
      "Written scope first, then design and prototype, then build and test. You get a weekly demo, a written status note, and access to the board and the repository — so you always know exactly where the build is.",
  },
  {
    question: "How fast can we launch an MVP?",
    answer:
      "Tightly defined MVP concepts can include basic setup, focused screens, UI/UX, and basic backend in a short window (starter packages often 7–10 days). Broader products follow a scoped roadmap.",
  },
  {
    question: "Can you work with our existing team and tools?",
    answer:
      "Yes. We integrate with CRMs, payments, cloud, and the tools you already use, and we can work as an extension of your team.",
  },
  {
    question: "Do you provide support after launch?",
    answer:
      "Yes. Maintenance and DevOps cover monitoring, security updates, store and web updates, and ongoing optimization so the product keeps running.",
  },
];

export const rescueFaqs: FaqItem[] = [
  {
    question: "Can you migrate or rebuild an existing app?",
    answer:
      "Yes. We often rebuild outdated native apps into a unified cross-platform codebase, and we migrate CMS content, databases, and design.",
  },
  {
    question: "Will a cross-platform app feel native?",
    answer:
      "We deliver native-like speed and design with Flutter and React Native. For most products it is faster and more affordable, with the large majority of features working identically on both stores.",
  },
  {
    question: "How long does CMS or UI work take?",
    answer:
      "CMS implementation is typically 3–8 weeks depending on complexity. UI projects are typically 2–6 weeks depending on screens. We design in Figma and can redesign existing products.",
  },
];

export const pricingFaqs: FaqItem[] = [
  {
    question: "Why is the AI-driven track cheaper?",
    answer:
      "The hourly rate is identical. AI removes hours, not people — scaffolding, migrations, test drafts, and documentation stop being typed by hand, so the same scope takes fewer billable hours. You pay for the hours we actually work, and the exact figure is set in the written scope.",
  },
  {
    question: "Is the quality lower on the AI track?",
    answer:
      "It is held to the same bar. Generated code has no special status: it passes the same test suite, the same peer review, the same dependency and licence scan, and a named engineer signs the merge. Business logic, permissions, and anything touching money or safety are written by hand on both tracks.",
  },
  {
    question: "Why would I choose the hand-crafted track?",
    answer:
      "Policy, procurement, licensing, or IP rules. Some clients cannot accept generated code in their supply chain, and some auditors want contributor-level provenance for every file. If that is you, the manual track exists precisely for it — no arguing required.",
  },
  {
    question: "Are these prices fixed?",
    answer:
      "They are indicative starting points. We quote a fixed price against a written scope after a free discovery call. If scope changes mid-project you get a written change note with cost and schedule impact before anyone starts work.",
  },
  {
    question: "How does payment work?",
    answer:
      "Fixed-scope projects are billed 20% to start, 40% at the mid-point demo, and 40% on delivery. If the first milestone does not match the written scope, we refund the 20% start payment. Retainers and dedicated engagements are billed monthly in advance with 30 days notice to end. All figures are USD and exclude taxes and third-party cloud or licence costs.",
  },
  {
    question: "Who owns the code?",
    answer:
      "You do. Source lives in your repository from day one and full IP transfers to you on final payment — on both tracks.",
  },
];

export const aiFaqs: FaqItem[] = [
  {
    question: "Will our code or data be used to train an AI model?",
    answer:
      "No. We use business-tier tooling with training disabled, and secrets and personal data are redacted before any prompt. Client code and data are never contributed to a vendor training set.",
  },
  {
    question: "Who is accountable when AI writes something wrong?",
    answer:
      "We are. Every merge carries a named human reviewer, and generated code goes through the same tests, threat-model check, and licence scan as anything typed by hand. The generation log tells you what was produced and who approved it.",
  },
  {
    question: "Can you add AI features to our existing product?",
    answer:
      "Yes — retrieval assistants over your own documents, extraction from paperwork, workflow agents, classification and triage, and semantic search. We build the evaluation set before the feature so quality is measured, not assumed.",
  },
  {
    question: "When would you tell us not to use AI?",
    answer:
      "When the problem is really a rules engine, when there is no labelled data or appetite to build an eval set, when a wrong answer reaches a customer with no human in between, or when the goal is a board demo rather than a workflow someone uses on Monday. We would rather say so early.",
  },
];

/** Full list for the /faq page, grouped for scanning. */
export const faqGroups = [
  { title: "Working with us", items: homeFaqs },
  { title: "Pricing & contracts", items: pricingFaqs },
  { title: "AI-driven development", items: aiFaqs },
  { title: "Rescue & migration", items: rescueFaqs },
];

export const allFaqs: FaqItem[] = faqGroups.flatMap((group) => group.items);

/**
 * Homepage FAQ: the buyer objections listed in the international brief.
 * No legal, compliance, security or service guarantees are made here.
 */
export const buyerFaqs: FaqItem[] = [
  {
    question: "How does remote collaboration work?",
    answer:
      "We agree overlap hours, a named technical contact and a communication channel at kick-off. Work is tracked on a board you can see, with written progress updates and a demo or build at each milestone.",
  },
  {
    question: "Who owns the source code?",
    answer:
      "Ownership of approved deliverables, including source code, is set out in the signed agreement. Code is kept in a repository you have access to.",
  },
  {
    question: "How is project scope defined?",
    answer:
      "Through discovery conversations that end in a written scope: features, user flows, integrations, assumptions and exclusions. You approve it before development starts.",
  },
  {
    question: "How are milestones managed?",
    answer:
      "The scope is split into milestones, each with agreed deliverables you can review. Changes to scope are discussed and agreed in writing before they are built.",
  },
  {
    question: "Can you work with our existing development team?",
    answer:
      "Yes. We can work in your repositories, follow your review process and coordinate with your engineers, or take on a defined part of the product.",
  },
  {
    question: "Can you maintain an existing application?",
    answer:
      "Yes, including applications we did not build. We review the code and infrastructure first and tell you what condition it is in before agreeing a maintenance scope.",
  },
  {
    question: "How do you approach AI integrations?",
    answer:
      "We start with what a good result looks like and what an error would cost, then choose the approach. AI features are built with evaluation, permissions and human review where needed, and AI-assisted code is reviewed by an engineer before it ships.",
  },
  {
    question: "What happens after launch?",
    answer:
      "Any post-launch support period is agreed in the scope. After that, we can continue with maintenance, improvements or a dedicated engineer, or hand over fully to your team.",
  },
  {
    question: "How is pricing determined?",
    answer:
      "By the approved scope: features, integrations, platforms and the level of support required. Published starting prices are on the pricing page; a firm quote follows a discovery call.",
  },
];
