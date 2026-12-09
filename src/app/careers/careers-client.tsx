"use client";

import { useMemo, useState } from "react";
import { Container, Eyebrow, Section } from "@/components/ui/Container";
import { LeadForm } from "@/components/LeadForm";
import { CtaBand } from "@/components/CtaBand";
import { jobs, jobTeams } from "@/content/jobs";
import { useI18n } from "@/lib/i18n/client";

export function CareersClient() {
  const { t } = useI18n();
  const [team, setTeam] = useState<(typeof jobTeams)[number]>("All");
  const filtered = useMemo(
    () => (team === "All" ? jobs : jobs.filter((job) => job.team === team)),
    [team],
  );

  return (
    <>
      <Section className="dot-grid pb-8 sm:pb-8">
        <Container>
          <Eyebrow>{t("We're hiring")}</Eyebrow>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-navy sm:text-5xl">
            {t("Build software with people who care about craft")}
          </h1>
          <p className="mt-4 max-w-2xl text-muted">
            {t("On-site and hybrid roles. Predictable hours. A studio that ships enterprise work without burnout theatre.")}
          </p>
        </Container>
      </Section>
      <Section className="pt-0 sm:pt-0 pb-8 sm:pb-10">
        <Container>
          <h2 className="text-2xl font-bold text-navy">{t("How we work")}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 reveal-kids">
            {[
              { title: "Ship with confidence", body: "Named stages, weekly truth, and a production checklist." },
              { title: "Craft over volume", body: "One system operators can run beats ten demos." },
              { title: "A real team", body: "Standups, reviews, and a studio — not a silent roster." },
              { title: "Always learning", body: "Budget for tools, courses, and the next model release." },
            ].map((item) => (
              <article key={item.title} className="rounded-[28px] border border-line p-5">
                <h3 className="font-semibold text-navy">{t(item.title)}</h3>
                <p className="mt-2 text-sm text-muted">{t(item.body)}</p>
              </article>
            ))}
          </div>
          <h2 className="mt-14 text-2xl font-bold text-navy">{t("Open roles")}</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {jobTeams.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setTeam(item)}
                className={`rounded-full px-3 py-1.5 text-sm ${
                  team === item ? "bg-navy text-white" : "border border-line text-muted"
                }`}
              >
                {t(item)}
              </button>
            ))}
          </div>
          <div className="mt-8 space-y-3">
            {filtered.map((job) => (
              <article key={job.slug} className="rounded-[28px] border border-line p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-navy">{t(job.title)}</h3>
                    <p className="mt-1 text-sm text-muted">
                      {t(job.team)} · {t(job.type)} · {t(job.location)} · {t(job.experience)}
                    </p>
                  </div>
                  <a href="#apply" className="inline-flex min-h-11 items-center text-sm font-medium text-accent">
                    {t("Apply")}
                  </a>
                </div>
                <p className="mt-3 text-sm text-muted">{t(job.summary)}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <span key={skill} className="rounded-full bg-paper px-2 py-1 text-xs">
                      {t(skill)}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>
      <div id="apply">
        <LeadForm
          kind="career"
          eyebrow="Apply"
          title="Send your work"
          intro="If the role is not listed, still write. We keep strong people on file."
          submitLabel="Submit application"
          extraFields="career"
        />
      </div>
      <CtaBand title="Don't see the role?" body="Send a note anyway — we hire for craft, not just openings." />
    </>
  );
}
