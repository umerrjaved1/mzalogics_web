import type { Metadata } from "next";
import { Container, Eyebrow, Section } from "@/components/ui/Container";
import { LeadForm } from "@/components/LeadForm";
import { Faq } from "@/components/Faq";
import { CtaBand } from "@/components/CtaBand";
import { homeFaqs } from "@/content/faqs";

import { site } from "@/lib/site";
import { getLocalizer } from "@/lib/i18n/server";

export const metadata: Metadata = {
  title: "Hire Dedicated Engineers & Pods",
  description:
    "Add our Android, AI, and design specialists to your team. Published rates by level, direct access to the engineers, full IP ownership.",
  alternates: {
    canonical: "/talent",
  },
  openGraph: {
    title: "Hire Dedicated Developers & Engineering Pods | MZA Logics",
    description:
      "Work directly with a small senior engineering team. Transparent rates and no lock-in.",
    url: `${site.url}/talent`,
    images: defaultOgImages,
  },
};

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TeamGrid } from "@/components/TeamGrid";
import { team } from "@/content/team";
import { teamPhotos } from "@/lib/media";
import { defaultOgImages } from "@/lib/og";

const steps = [
  {
    title: "Tell us who you need",
    body: "Send the stack, the level and the hours you need. We reply within one business day.",
  },
  {
    title: "Discovery call",
    body: "Talk to the engineers who would do the work, and confirm the stack and working style.",
  },
  {
    title: "Clear scope and rate",
    body: "Rates by level, sprint milestones in writing, IP protection, and no lock-in.",
  },
  {
    title: "Onboarding",
    body: "Engineers join your Slack or Teams and your repositories from day one.",
  },
];

export default async function TalentPage() {
  const { t, deep } = await getLocalizer();
  // Rate cards only advertise the discount while the offer is live.

  return (
    <>
      <Section className="dot-grid pb-8 sm:pb-8">
        <Container>
          <Eyebrow>{t("Dedicated engineers")}</Eyebrow>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-navy sm:text-5xl lg:text-6xl">
            {t("Hire Dedicated Specialists & Engineering Pods")}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted leading-relaxed">
            {t("Add our Android, AI, and design specialists to your team. You talk to the engineers directly — on the first call, not after signing — with published rates and full IP ownership.")}
          </p>

          {/* Quick Rate Overview Pill Cards */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 reveal-kids">
            <div className="rounded-2xl border border-black/8 bg-white p-4 shadow-sm">
              <div className="text-xs font-bold text-emerald-700 uppercase tracking-wider">{t("Senior / Lead")}</div>
              <p className="mt-1 text-xs text-muted line-through">{t("$28 – $39")}</p>
              <div className="text-2xl font-extrabold text-navy">{t("$12 – $17")} <span className="text-xs font-medium text-muted">{t("/ hr")}</span></div>
              <p className="mt-1 text-xs text-muted">{t("Architects, Tech Leads, Mobile Leads")}</p>
            </div>
            <div className="rounded-2xl border border-black/8 bg-white p-4 shadow-sm">
              <div className="text-xs font-bold text-accent-cyan uppercase tracking-wider">{t("Mid-Level")}</div>
              <p className="mt-1 text-xs text-muted line-through">{t("$20 – $27")}</p>
              <div className="text-2xl font-extrabold text-navy">{t("$9 – $12")} <span className="text-xs font-medium text-muted">{t("/ hr")}</span></div>
              <p className="mt-1 text-xs text-muted">{t("Full-Stack, DevOps, Cloud, UI/UX")}</p>
            </div>
            <div className="rounded-2xl border border-black/8 bg-white p-4 shadow-sm">
              <div className="text-xs font-bold text-emerald-700 uppercase tracking-wider">{t("Junior / Associate")}</div>
              <p className="mt-1 text-xs text-muted line-through">{t("$11 – $16")}</p>
              <div className="text-2xl font-extrabold text-navy">{t("$5 – $7")} <span className="text-xs font-medium text-muted">{t("/ hr")}</span></div>
              <p className="mt-1 text-xs text-muted">{t("Frontend, QA Automation, Styling")}</p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Onboarding Steps */}
      <Section className="pt-0 sm:pt-0 pb-8 sm:pb-10">
        <Container>
          <Eyebrow>{t("Time-to-Ship")}</Eyebrow>
          <h2 className="mt-2 text-2xl font-bold text-navy sm:text-3xl">{t("How working with us starts")}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 reveal-kids">
            {deep(steps).map((step, index) => (
              <article key={step.title} className="rounded-[28px] border border-black/8 bg-white p-6 shadow-sm">
                <p className="text-xs font-bold tracking-widest uppercase text-emerald-700">
                  {t("Step")} {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-bold text-navy text-lg">{step.title}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{step.body}</p>
              </article>
            ))}
          </div>

          {/* The team */}
          {site.showTeam && (
          <>
          <div className="mt-16 flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>{t("The team")}</Eyebrow>
              <h2 className="mt-2 text-3xl font-bold text-navy sm:text-4xl">
                {t("Who you would work with")}
              </h2>
              <p className="mt-1 text-sm text-muted max-w-xl">
                {t("Open a profile to see skills, background and published apps.")}
              </p>
            </div>
            <Link
              href="/team"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-navy hover:underline"
            >
              {t("View the team page")} <ArrowRight size={15} />
            </Link>
          </div>

          <div className="mt-8">
            <TeamGrid members={team} photos={teamPhotos(team.map((member) => member.slug))} />
          </div>
          </>
          )}
        </Container>
      </Section>
      <LeadForm
        kind="talent"
        eyebrow="Hire our engineers"
        title="Tell us who you need"
        intro="Drop the stack, budget, and timezone. An engineer replies within one business day — and only about this request."
        submitLabel="Request rates and availability"
        extraFields="talent"
      />
      <Faq items={homeFaqs} />
      <CtaBand />
    </>
  );
}
