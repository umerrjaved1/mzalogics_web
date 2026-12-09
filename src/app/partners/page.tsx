import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { ArrowDisc, Button } from "@/components/ui/Button";
import { Container, Eyebrow, Section } from "@/components/ui/Container";
import { LeadForm } from "@/components/LeadForm";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";
import { defaultOgImages } from "@/lib/og";
import { site } from "@/lib/site";
import { getLocalizer } from "@/lib/i18n/server";
import { TopWorkShowcase } from "@/components/solutions/TopWorkShowcase";

const title = "Engineering Delivery Partner for Digital Agencies";
const description =
  "MZA Logics works with digital agencies and consultancies as an engineering delivery partner: mobile, web, backend, AI integrations and dedicated capacity.";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getLocalizer();
  return {
  title: t(title),
  description: t(description),
  alternates: { canonical: "/partners" },
  openGraph: { title: `${t(title)} | ${site.name}`, description: t(description), url: `${site.url}/partners`, images: defaultOgImages },
  };
}

const capabilities = [
  { name: "Mobile development", to: "/solutions/app-development", note: "Android, iOS, Flutter and React Native" },
  { name: "Web development", to: "/solutions/web-platforms", note: "Platforms, portals and dashboards" },
  { name: "Backend engineering", to: "/solutions/web-platforms", note: "APIs and system integrations" },
  { name: "AI integrations", to: "/solutions/ai-development", note: "Features and automation for client products" },
  { name: "Dedicated capacity", to: "/talent", note: "Named engineers inside your delivery process" },
];

const partnerFaqs = [
  {
    question: "Can you work white-label?",
    answer:
      "White-label and disclosed partnerships are both possible. Which one applies, and what we may say publicly, is agreed in writing before the first project.",
  },
  {
    question: "How do you estimate work for our client proposals?",
    answer:
      "We review the requirements with you and return a written estimate with assumptions and milestones you can use in your own proposal. We do not publish partner rates here; they are quoted per engagement.",
  },
  {
    question: "How do we see progress?",
    answer:
      "Through your own board or ours, regular written updates and a demo or build at each milestone, so you can report to your client with confidence.",
  },
  {
    question: "What commercial terms apply?",
    answer:
      "Terms such as confidentiality, ownership and client-contact rules are set in a signed agreement. We do not offer standard referral or wholesale schemes on this page.",
  },
];

export default async function PartnersPage() {
  const { t } = await getLocalizer();
  return (
    <>
      <JsonLd data={faqJsonLd(partnerFaqs)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Agency partnerships", path: "/partners" }])} />
      <Section className="dot-grid">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <Eyebrow>{t("For agencies and consultancies")}</Eyebrow>
              <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-navy sm:text-5xl">
                {t("An engineering delivery partner for your client work")}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {t("You own the client relationship and the strategy. We provide the engineering: estimation, build and ongoing capacity, with direct access to the people doing the work.")}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="#book">
                  {t("Discuss a Partnership")}
                  <ArrowDisc />
                </Button>
                <Button href="/work" variant="secondary">{t("Explore Our Work")}</Button>
              </div>
            </div>
            <TopWorkShowcase />
          </div>
        </Container>
      </Section>

      <Section className="pt-4">
        <Container>
          <h2 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">{t("What we can deliver for your clients")}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((item) => (
              <Link
                key={item.name}
                href={item.to}
                className="rounded-[24px] border border-black/8 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-navy/30"
              >
                <h3 className="text-lg font-bold text-navy">{t(item.name)}</h3>
                <p className="mt-2 text-sm text-muted">{t(item.note)}</p>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="pt-4">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-navy">{t("How a partnership works")}</h2>
              <ol className="mt-4 space-y-3 text-base text-navy">
                {[
                  "Intro call to understand your client work and how you prefer to collaborate",
                  "Estimate and written scope for the first project, with assumptions",
                  "Working agreement covering confidentiality, ownership and disclosure",
                  "Delivery in milestones with updates you can pass on to your client",
                  "Review, then agree ongoing capacity if it is working",
                ].map((step, i) => (
                  <li key={step} className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white">{i + 1}</span>
                    <span className="pt-0.5">{t(step)}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-navy">{t("Communication and visibility")}</h2>
              <ul className="mt-4 space-y-2.5 text-base text-navy">
                {[
                  "A named technical contact for each project",
                  "Work tracked on a board you can see",
                  "A build or demo at each agreed milestone",
                  "Clear escalation when scope or assumptions change",
                ].map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <Check size={16} strokeWidth={3} aria-hidden className="mt-1 shrink-0 text-emerald-700" />
                    <span>{t(item)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Faq items={partnerFaqs} />
      <LeadForm
        kind="partner"
        eyebrow="Agency partnerships"
        title="Discuss a Partnership"
        intro={t("Tell us about your agency, the kind of client work you take on and where you need engineering support. We reply within one business day.")}
        submitLabel={t("Send partnership enquiry")}
      />
    </>
  );
}
