import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { ArrowDisc, Button } from "@/components/ui/Button";
import { Container, Eyebrow, Section } from "@/components/ui/Container";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { getMarket, markets } from "@/content/markets";
import { retiredServices } from "@/content/retired-services";
import { getService } from "@/content/services";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";
import { defaultOgImages } from "@/lib/og";
import { site } from "@/lib/site";
import { getLocalizer } from "@/lib/i18n/server";
import { TopWorkShowcase } from "@/components/solutions/TopWorkShowcase";

export function generateStaticParams() {
  return markets.map((market) => ({ slug: market.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const market = getMarket(slug);
  if (!market) return {};
  const { t } = await getLocalizer();
  return {
    title: t(market.metaTitle),
    description: t(market.metaDescription),
    alternates: { canonical: `/markets/${slug}` },
    openGraph: {
      title: `${market.metaTitle} | ${site.name}`,
      description: market.metaDescription,
      url: `${site.url}/markets/${slug}`,
      images: defaultOgImages,
    },
  };
}

export default async function MarketPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const source = getMarket(slug);
  if (!source) notFound();
  const { t, deep } = await getLocalizer();
  const market = deep(source);
  const faqs = [...market.concerns.map((c) => ({ question: c.q, answer: c.a })), ...market.faqs];
  // Market content still names the old service slugs; show each practice once.
  const services = [
    ...new Map(
      source.services
        .map((s) => retiredServices[s])
        .filter((href): href is string => Boolean(href))
        .map((href) => {
          const practice = getService(href.replace("/solutions/", ""));
          return [href, { href, title: practice?.title ?? "Hire our engineers" }] as const;
        }),
    ).values(),
  ];

  return (
    <>
      <JsonLd data={faqJsonLd([...source.concerns.map((c) => ({ question: c.q, answer: c.a })), ...source.faqs])} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: market.name, path: `/markets/${market.slug}` },
        ])}
      />
      <Section className="dot-grid">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <Eyebrow>{market.name}</Eyebrow>
              <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-navy sm:text-5xl">{market.headline}</h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{market.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/contact">
                  {market.cta}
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
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-navy">{t("Problems we help with")}</h2>
              <ul className="mt-4 space-y-2.5 text-base text-navy">
                {market.buyerProblems.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <Check size={16} strokeWidth={3} aria-hidden className="mt-1 shrink-0 text-emerald-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[24px] border border-black/8 bg-white p-6">
              <h2 className="text-2xl font-bold tracking-tight text-navy">{t("Working across time zones")}</h2>
              <p className="mt-3 text-base leading-relaxed text-muted">{market.timezone}</p>
              <p className="mt-3 text-base leading-relaxed text-muted">{market.overlap}</p>
              <p className="mt-3 text-sm text-muted">
                {t(site.hours)}. {t("We work remotely and do not operate an office in")} {market.name}.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="pt-4">
        <Container>
          <h2 className="text-2xl font-bold tracking-tight text-navy">{t("Relevant services")}</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {services.map((service) => (
              <li key={service.href}>
                <Link
                  href={service.href}
                  className="inline-flex rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-semibold text-navy hover:border-navy/30"
                >
                  {t(service.title)}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted">
            {t("See")} <Link href="/work" className="font-semibold text-navy underline">{t("our published work")}</Link> {t("for projects you can open and review.")}
          </p>
        </Container>
      </Section>

      <Faq items={faqs} />
      <CtaBand title="Have a Product or Engineering Challenge?" body="Let's understand your requirements and identify the right technical approach." />
    </>
  );
}
