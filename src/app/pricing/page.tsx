import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Container, Eyebrow, Section } from "@/components/ui/Container";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PricingTables } from "@/components/PricingTables";
import { TalentRateDeck } from "@/components/pricing/TalentRateDeck";
import { TrackComparisonTable } from "@/components/pricing/TrackComparisonTable";
import { DealStrip } from "@/components/conversion/DealStrip";
import { StarterDeal } from "@/components/pricing/StarterDeal";
import { addOns, everyEngagementIncludes, pricingNotes } from "@/content/pricing";
import { effectivePrice, isPromoActive, promo } from "@/content/promo";
import { pricingFaqs } from "@/content/faqs";
import { breadcrumbJsonLd, faqJsonLd, pricingJsonLd } from "@/lib/jsonld";

import { site } from "@/lib/site";
import { TrackView } from "@/components/TrackView";
import { getI18n, getLocalizer } from "@/lib/i18n/server";
import { localize } from "@/lib/i18n/localize";
import { CURRENCIES, REGIONS } from "@/lib/i18n/config";
import { defaultOgImages } from "@/lib/og";

/** What every engagement starts with: a written scope and a fixed price. */
function WrittenScopeVisual({ t }: { t: (text: string) => string }) {
  return (
    <div
      className="mx-auto w-full max-w-[520px] rounded-[28px] border border-black/8 bg-white p-6 shadow-[0_24px_60px_rgba(9,6,26,0.10)] sm:p-8"
      role="img"
      aria-label={t("Your written scope")}
    >
      <div className="flex items-center justify-between border-b border-black/8 pb-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-muted">{t("Before any work starts")}</p>
          <p className="mt-1 text-lg font-extrabold text-navy">{t("Your written scope")}</p>
        </div>
        <span className="rounded-full bg-accent-2/20 px-3 py-1 text-xs font-bold text-navy">{t("Fixed price")}</span>
      </div>
      <ul className="mt-4 space-y-3 text-sm text-navy">
        {[
          "Named deliverables, screen by screen",
          "Timeline with weekly demos",
          "One fixed number — no hourly drift",
          "Changes quoted in writing first",
        ].map((line) => (
          <li key={line} className="flex items-center gap-3">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-700 text-white">
              <Check size={13} strokeWidth={3} aria-hidden />
            </span>
            {t(line)}
          </li>
        ))}
      </ul>
      <div className="mt-5 rounded-2xl bg-paper px-4 py-3 text-sm text-muted">
        {t("Signed by both sides — then the build starts.")}
      </div>
    </div>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const ctx = await getI18n();
  const t = (text: string) => localize(text, ctx);
  const ar = ctx.lang === "ar";
  return {
  title: t("Pricing: Plans, Pods & Sprint Rates"),
  description: isPromoActive()
    ? ar
      ? t(`${t(promo.discountLabel)}: أسعار الاستوديو المخفضة أثناء فترة العرض. مشاريع مسار الذكاء الاصطناعي من $940، والمكتوبة يدوياً من $1,420، والمهندسون المخصصون من $1,010 شهرياً. ${t(promo.endsLabel)}.`)
      : t(`${promo.discountLabel} studio rates while the offer runs. AI-track builds from $940, hand-crafted from $1,420, engineers from $1,010/mo. ${promo.endsLabel}.`)
    : t("Transparent studio rates. AI-track builds from $1,340, hand-crafted from $2,030, dedicated engineers from $1,440/mo. Fixed quote after a free call."),
  alternates: {
    canonical: "/pricing",
  },
  openGraph: {
    title: "Software Engineering Pricing & Pod Plans | MZA Logics",
    description: isPromoActive()
      ? `${promo.eyebrow}: ${promo.discountLabel} starting rates. Same team, same review gates.`
      : "Two delivery tracks, one rate card. Same team, same review gates.",
    url: `${site.url}/pricing`,
    images: defaultOgImages,
  },
  };
}

export default async function PricingPage() {
  const { t, deep, lang, region } = await getLocalizer();
  const currency = REGIONS[region].currency;
  const localAddOns = deep(addOns);
  const localIncludes = deep(everyEngagementIncludes);
  const localNotes = deep(pricingNotes);
  // Local-currency figures are a display conversion of the USD rate card.
  if (region !== "intl") {
    const info = CURRENCIES[currency];
    const rate = info.perUsd.toFixed(info.decimals === 3 ? 3 : 2);
    localNotes.splice(
      1,
      0,
      lang === "ar"
        ? `الأسعار المعروضة بـ${info.symbolAr} محوّلة من تعريفتنا الأساسية بالدولار الأمريكي (1 دولار ≈ ${rate} ${info.symbolAr}) ومقرّبة للتوضيح؛ والمبلغ النهائي هو ما يرد في العرض الموقّع.`
        : `Prices shown in ${currency} are converted from our USD rate card (US$1 ≈ ${currency} ${rate}) and rounded for readability. The signed quote states the final amount.`,
    );
  }
  const localFaqs = deep(pricingFaqs);
  return (
    <>
      <TrackView event="pricing_viewed" />
      <JsonLd data={pricingJsonLd()} />
      <JsonLd data={faqJsonLd(pricingFaqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Pricing", path: "/pricing" },
        ])}
      />

      <Section className="pb-8 sm:pb-10">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <Eyebrow>{t("Pricing")}</Eyebrow>
              <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-navy sm:text-5xl">
                {t("Choose how your software gets built")}
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-muted">
                {t(
                  "Every engagement runs on the same team and the same review gates. The only decision is whether AI handles the repetitive work — which changes the timeline and the hours, not the standard.",
                )}
              </p>
              <p className="mt-4 max-w-2xl text-base text-muted">
                {t("You get a fixed quote against a written scope after a free discovery call.")}
              </p>
            </div>
            <WrittenScopeVisual t={t} />
          </div>
        </Container>
      </Section>

      {/* Both offers sit above the plans: the small first step, then the offer rate. */}
      <StarterDeal />
      <DealStrip />
      <PricingTables />

      {/* Direct Specialist Talent Rate Deck by Seniority */}
      <Section className="pt-0 sm:pt-0 pb-8 sm:pb-10">
        <Container>
          <TalentRateDeck />
        </Container>
      </Section>

      <Section className="pt-0 sm:pt-0 pb-8 sm:pb-10">
        <Container>
          <Eyebrow>{t("Included on both tracks")}</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            {t("Never a line item, always in the box")}
          </h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 reveal-kids">
            {localIncludes.map((item) => (
              <li
                key={item}
                className="flex gap-3 rounded-2xl border border-black/8 bg-white p-5 text-sm text-navy"
              >
                <Check size={16} strokeWidth={3} className="mt-0.5 shrink-0 text-accent-2" />
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section className="pt-0 sm:pt-0 pb-8 sm:pb-10">
        <Container>
          <Eyebrow>{t("Track comparison")}</Eyebrow>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            {t("With AI or without, line by line")}
          </h2>
          <TrackComparisonTable />
        </Container>
      </Section>

      <Section className="pt-0 sm:pt-0 pb-8 sm:pb-10">
        <Container>
          <Eyebrow>{t("Add-ons & retainers")}</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            {t("Ongoing capacity, priced monthly")}
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 reveal-kids">
            {localAddOns.map((item) => {
              const deal = effectivePrice(item.price, item.compareAt);
              return (
                <article key={item.title} className="rounded-[28px] border border-black/8 bg-white p-6">
                  <h3 className="font-bold text-navy">{item.title}</h3>
                  {deal.compareAt ? (
                    <p className="mt-2 text-sm text-muted line-through">{deal.compareAt}</p>
                  ) : null}
                  <div className="mt-1 flex flex-wrap items-baseline gap-2">
                    <p className="text-2xl font-extrabold tracking-tight text-navy">{deal.price}</p>
                    {item.saveLabel && deal.discounted ? (
                      <span className="rounded-full bg-emerald-700 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                        {item.saveLabel}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-3 text-sm leading-7 text-muted">{item.body}</p>
                </article>
              );
            })}
          </div>
          <ul className="mt-8 max-w-3xl space-y-2 text-sm text-muted">
            {localNotes.map((note) => (
              <li key={note}>• {note}</li>
            ))}
          </ul>
        </Container>
      </Section>

      <Faq items={localFaqs} />
      <CtaBand
        title={t("Not sure which track fits?")}
        body={t("Send us the scope. We will tell you honestly whether AI saves you money on this particular project — and quote both ways if it is close.")}
      />
    </>
  );
}
