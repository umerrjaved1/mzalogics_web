import Link from "next/link";
import { Minus, ShieldCheck } from "lucide-react";
import { Container, Eyebrow, Section } from "@/components/ui/Container";
import { aiCapabilities, aiGuardrails, aiPipeline, aiWhenNot } from "@/content/ai";
import { TrackComparisonTable } from "@/components/pricing/TrackComparisonTable";
import { team } from "@/content/team";
import { Avatar } from "@/components/ui/Avatar";
import { getLocalizer } from "@/lib/i18n/server";

/** Deep detail for /solutions/ai-development — the page clients send to their CTO. */
export async function AiPractice() {
  const { t, deep } = await getLocalizer();
  const aiTeam = deep(team.filter((member) => member.track === "ai" || member.department === "AI engineering"));
  const pipeline = deep(aiPipeline);
  const guardrails = deep(aiGuardrails);
  const capabilities = deep(aiCapabilities);
  const whenNot = deep(aiWhenNot);

  return (
    <>
      <Section className="pt-0 sm:pt-0 pb-8 sm:pb-10">
        <Container>
          <Eyebrow>{t("How we build with AI")}</Eyebrow>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            {t("Six stages, each with a human gate")}
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3 reveal-kids">
            {pipeline.map((step) => (
              <article key={step.number} className="rounded-[28px] border border-black/8 bg-white p-6">
                <p className="text-sm font-semibold text-muted">{step.number}</p>
                <h3 className="mt-6 text-lg font-bold text-navy">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{step.body}</p>
                <p className="mt-5 inline-flex rounded-full bg-paper px-3 py-1 text-xs font-medium text-navy/70">
                  {t("Gate:")} {step.gate}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="pt-0 sm:pt-0 pb-8 sm:pb-10">
        <Container>
          <Eyebrow>{t("Guardrails")}</Eyebrow>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            {t("What we commit to in writing")}
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 reveal-kids">
            {guardrails.map((item) => (
              <article key={item.title} className="rounded-[28px] border border-black/8 bg-white p-6">
                <ShieldCheck size={20} className="text-navy" />
                <h3 className="mt-4 font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="pt-0 sm:pt-0 pb-8 sm:pb-10">
        <Container>
          <Eyebrow>{t("AI in your product")}</Eyebrow>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            {t("Capabilities we build for clients")}
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 reveal-kids">
            {capabilities.map((item) => (
              <article key={item.title} className="rounded-[28px] border border-black/8 bg-white p-6">
                <h3 className="font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{item.body}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-paper px-2.5 py-1 text-xs text-muted">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="pt-0 sm:pt-0 pb-8 sm:pb-10">
        <Container>
          <Eyebrow>{t("With AI or without")}</Eyebrow>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            {t("The same team, two delivery tracks")}
          </h2>
          <TrackComparisonTable />
          <div className="mt-6">
            <Link
              href="/pricing"
              className="inline-flex items-center rounded-full bg-navy px-5 py-2.5 text-[15px] font-medium text-white transition hover:bg-navy-2"
            >
              {t("See what each track costs")}
            </Link>
          </div>
        </Container>
      </Section>

      <Section className="pt-0 sm:pt-0 pb-8 sm:pb-10">
        <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Eyebrow>{t("When we say no")}</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              {t("AI is not always the answer")}
            </h2>
            <p className="mt-4 text-muted">
              {t("We would rather lose the line item than ship a model where plain code belongs. These are the cases where we will tell you so on the first call.")}
            </p>
          </div>
          <ul className="space-y-3 self-center">
            {whenNot.map((item) => (
              <li key={item} className="flex gap-3 rounded-2xl border border-black/8 bg-white p-5 text-sm text-navy">
                <Minus size={16} className="mt-0.5 shrink-0 text-muted" />
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {aiTeam.length > 0 ? (
        <Section className="pt-0 sm:pt-0 pb-8 sm:pb-10">
          <Container>
            <Eyebrow>{t("Who you work with")}</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">{t("The AI practice")}</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 reveal-kids">
              {aiTeam.map((member) => (
                <Link
                  key={member.slug}
                  href={`/team/${member.slug}`}
                  className="flex items-center gap-4 rounded-[28px] border border-black/8 bg-white p-5 transition hover:shadow-[0_12px_40px_rgba(14,9,38,0.06)]"
                >
                  <Avatar initials={member.initials} tone={member.tone} size="sm" />
                  <span>
                    <span className="block font-semibold text-navy">{member.name}</span>
                    <span className="block text-sm text-muted">{member.role}</span>
                  </span>
                </Link>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}
    </>
  );
}
