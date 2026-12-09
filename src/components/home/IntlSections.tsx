import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Container, Eyebrow, Section } from "@/components/ui/Container";
import { ArrowDisc, Button } from "@/components/ui/Button";
import { techStack } from "@/content/tech";
import { starterSprint } from "@/content/pricing";
import { getLocalizer } from "@/lib/i18n/server";

/* Copy follows the international marketing brief. No statistics, client
   names or timelines appear here; those need owner-approved evidence. */

const trustPoints = [
  { title: "Software engineering expertise", body: "Mobile, web, backend and AI built by engineers, not assembled from templates." },
  { title: "Direct technical collaboration", body: "You talk to the people doing the work, not only an account manager." },
  { title: "Clear scope and milestones", body: "A written scope you approve before development, then delivery in reviewable milestones." },
  { title: "Human-reviewed AI-assisted development", body: "AI speeds up drafting; a named engineer reviews what ships." },
  { title: "International collaboration", body: "Remote delivery for international clients, with agreed overlap hours." },
];

const capabilities = [
  { title: "Mobile App Development", to: "/solutions/app-development", body: "Android, iOS, Flutter and React Native apps." },
  { title: "Web Application Development", to: "/solutions/web-platforms", body: "Portals, dashboards and internal systems." },
  { title: "SaaS and MVP Development", to: "/solutions/web-platforms", body: "From defined first release to subscription product." },
  { title: "AI Product Development", to: "/solutions/ai-development", body: "AI features with evaluation, permissions and review." },
  { title: "AI Automation and Agentic AI", to: "/solutions/ai-development", body: "Workflows and agents that log actions and escalate." },
  { title: "Backend and API Engineering", to: "/solutions/web-platforms", body: "APIs and integrations between your systems." },
  { title: "UI/UX Design", to: "/solutions/product-design", body: "Flows, prototypes and developer-ready design." },
  { title: "Dedicated Engineering Teams", to: "/talent", body: "Named engineers working inside your process." },
];

const problems = [
  { title: "Turn an idea into a defined MVP", to: "/solutions/mvp-prototyping" },
  { title: "Replace manual business operations", to: "/solutions/ai-development" },
  { title: "Extend your web product to mobile", to: "/solutions/app-development" },
  { title: "Integrate AI into an existing product", to: "/solutions/ai-development" },
  { title: "Connect fragmented business systems", to: "/solutions/web-platforms" },
  { title: "Increase engineering delivery capacity", to: "/talent" },
  { title: "Modernise an existing application", to: "/solutions/cloud" },
];

const process = [
  ["Discover", "Understand the business problem and constraints."],
  ["Define", "Agree a written scope, priorities and assumptions."],
  ["Design", "Flows and a prototype you can react to."],
  ["Engineer", "Build in milestones with work visible on a board."],
  ["Test", "Verify on real devices and real scenarios."],
  ["Launch", "Release, with store or deployment steps handled."],
  ["Improve", "Fix, measure and plan the next release."],
];

const sprintCovers = [
  "Product definition",
  "Prioritised first-release scope",
  "Key user flows",
  "Clickable prototype for agreed screens",
  "Assumptions and risks",
  "Recommended technical approach",
  "Full-build estimate and proposed milestones",
];

const why = [
  "Engineering clarity before development starts",
  "Written scope and transparent delivery",
  "Direct access to technical people",
  "Technology chosen to fit the problem",
  "Human review of AI-assisted engineering",
  "Ownership of approved deliverables under the signed agreement",
  "Progress visibility where included in the engagement",
  "Support from discovery through launch and maintenance",
];

export async function IntlSections({ part }: { part: "trust" | "sprint" | "capabilities" | "problems" | "process" | "why" | "tech" | "cta" }) {
  const { t } = await getLocalizer();

  if (part === "trust")
    return (
      <Section className="pt-6 pb-10">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {trustPoints.map((p) => (
              <div key={p.title} className="border-t border-navy/20 pt-4">
                <h3 className="text-base font-bold text-navy">{t(p.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{t(p.body)}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    );

  if (part === "sprint")
    return (
      <Section id="scope-sprint" className="pt-4">
        <Container>
          <div className="grid gap-10 rounded-[32px] border border-black/8 bg-white p-6 sm:p-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <Eyebrow>{t("Not ready for a full build?")}</Eyebrow>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">{t(starterSprint.title)}</h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {t("This is a product-definition and prototype engagement, not a complete software development project.")}
              </p>
              <h3 className="mt-6 text-sm font-bold uppercase tracking-wider text-navy">{t("What it covers")}</h3>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {sprintCovers.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm text-navy">
                    <Check size={16} strokeWidth={3} aria-hidden className="mt-0.5 shrink-0 text-emerald-700" />
                    <span>{t(item)}</span>
                  </li>
                ))}
              </ul>
              <h3 className="mt-6 text-sm font-bold uppercase tracking-wider text-navy">{t("Not included")}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {t("Production development, deployment, app store submission, hosting and third-party costs. These are quoted separately in the full-build estimate.")}
              </p>
            </div>
            <div className="flex flex-col justify-center rounded-[24px] bg-paper p-6 sm:p-8">
              <p className="text-sm font-semibold text-muted">{t("Published price")}</p>
              <p className="mt-1 text-5xl font-extrabold tracking-tight text-navy">{starterSprint.price}</p>
              <p className="mt-2 text-sm text-muted">{t(starterSprint.credit)}</p>
              <p className="mt-2 text-xs text-muted">{t("Screens, sessions and timing are confirmed in writing before the sprint starts.")}</p>
              <Button href={starterSprint.href} className="mt-6 self-start">
                {t("Request a scope review")}
                <ArrowDisc />
              </Button>
              <Link href="/pricing#starter" className="mt-3 text-sm font-semibold text-navy underline">
                {t("See terms on the pricing page")}
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    );

  if (part === "capabilities")
    return (
      <Section>
        <Container>
          <Eyebrow>{t("Core capabilities")}</Eyebrow>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            {t("What we build and engineer")}
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((c) => (
              <Link
                key={c.title}
                href={c.to}
                className="group flex h-full flex-col rounded-[24px] border border-black/8 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-navy/30"
              >
                <h3 className="text-lg font-bold text-navy">{t(c.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{t(c.body)}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-navy">
                  {t("Learn more")} <ArrowUpRight size={14} aria-hidden />
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted">
            <Link href="/solutions" className="font-semibold text-navy underline">{t("All solutions")}</Link>
          </p>
        </Container>
      </Section>
    );

  if (part === "problems")
    return (
      <Section className="pt-4">
        <Container>
          <Eyebrow>{t("Problems we solve")}</Eyebrow>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            {t("Start from the business problem, not the technology")}
          </h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {problems.map((p) => (
              <li key={p.title}>
                <Link
                  href={p.to}
                  className="flex items-center justify-between rounded-2xl border border-black/8 bg-white px-5 py-4 text-base font-semibold text-navy transition hover:border-navy/30"
                >
                  {t(p.title)}
                  <ArrowUpRight size={16} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    );

  if (part === "process")
    return (
      <Section id="how-we-work">
        <Container>
          <Eyebrow>{t("How we work")}</Eyebrow>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            {t("Seven steps, with scope agreed before build")}
          </h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {process.map(([name, body], i) => (
              <li key={name} className="rounded-[24px] border border-black/8 bg-white p-5">
                <span className="text-xs font-semibold tabular-nums text-muted">0{i + 1}</span>
                <h3 className="mt-1 text-lg font-bold text-navy">{t(name)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{t(body)}</p>
              </li>
            ))}
          </ol>
          <p className="mt-5 max-w-2xl text-sm text-muted">
            {t("Timelines are set only after a scope is approved. We do not quote delivery dates before then.")}
          </p>
        </Container>
      </Section>
    );

  if (part === "why")
    return (
      <Section className="pt-4">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <Eyebrow>{t("Why MZA Logics")}</Eyebrow>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                {t("What working with us looks like")}
              </h2>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {why.map((w) => (
                <li key={w} className="flex gap-2.5 text-base text-navy">
                  <Check size={16} strokeWidth={3} aria-hidden className="mt-1 shrink-0 text-emerald-700" />
                  <span>{t(w)}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>
    );

  if (part === "tech")
    return (
      <Section className="pt-4">
        <Container>
          <Eyebrow>{t("Technology")}</Eyebrow>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            {t("Engineering capabilities, grouped by discipline")}
          </h2>
          <dl className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {techStack.map((g) => (
              <div key={g.group}>
                <dt className="text-sm font-bold text-navy">{t(g.group)}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted">{g.items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>
    );

  return (
    <Section className="pt-4">
      <Container>
        <div className="night-panel rounded-[32px] px-6 py-14 text-center text-white sm:px-12 sm:py-16">
          <h2 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">
            {t("Have a Product or Engineering Challenge?")}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-white/75">
            {t("Let's understand your requirements and identify the right technical approach.")}
          </p>
          <div className="mt-8 flex justify-center">
            <Button href="#book" variant="primary" className="bg-accent-2 !text-navy hover:bg-emerald-300">
              {t("Start a Conversation")}
              <ArrowDisc />
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
