import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink, Play } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container, Eyebrow, Section } from "@/components/ui/Container";
import { CtaBand } from "@/components/CtaBand";
import { TrustPoints } from "@/components/conversion/TrustPoints";
import { caseStudies, getCaseStudy, originLabel, type CaseStudy } from "@/content/case-studies";
import { CaseStudyCover } from "@/components/ui/CaseStudyCover";
import { resolveLocal } from "@/lib/media";

import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { site } from "@/lib/site";
import { TrackView } from "@/components/TrackView";
import { defaultOgImages } from "@/lib/og";
import { getLocalizer } from "@/lib/i18n/server";

/** Search snippets cut off near 160 characters, and most summaries alone ran
 * 25-70, so the summary, what was built, and who built it are combined. */
function caseStudyDescription(study: CaseStudy, t: (text: string) => string = (text) => text) {
  const kind = t(study.storeUrl ? "Android app published on Google Play" : "Client project");
  const full = `${t(study.summary)} ${t(study.approach)} ${kind}${t(", built by")} ${site.name}.`;
  if (full.length <= 160) return full;
  return `${full.slice(0, 157).replace(/\s+\S*$/, "")}...`;
}

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  const { t } = await getLocalizer();
  const description = caseStudyDescription(study, t);
  return {
    title: study.title,
    description,
    alternates: {
      canonical: `/work/${slug}`,
    },
    openGraph: {
      title: `${study.title} | MZA Logics Case Study`,
      description,
      url: `${site.url}/work/${slug}`,
      images: defaultOgImages,
    },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const source = getCaseStudy(slug);
  if (!source) notFound();
  const { t, deep } = await getLocalizer();
  const study = deep(source);

  // More work of the same kind, so the visitor keeps browsing proof.
  const related = caseStudies
    .filter((item) => item.slug !== study.slug && Boolean(item.storeUrl) === Boolean(study.storeUrl))
    .slice(0, 3)
    .map((item) => ({ ...item, industry: t(item.industry) }));

  return (
    <>
      <TrackView event="case_study_viewed" label={study.slug} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: source.title, path: `/work/${study.slug}` },
        ])}
      />
      <Section className="pb-8 sm:pb-10">
        <Container className="max-w-4xl">
          <Eyebrow>{study.industry}</Eyebrow>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-navy sm:text-5xl">{study.title}</h1>
          <p className="mt-3 text-base text-muted">
            {study.namedClient ? (
              study.namedClient.href ? (
                <a
                  href={study.namedClient.href}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-navy underline underline-offset-2"
                >
                  {study.namedClient.name}
                </a>
              ) : (
                <span className="font-semibold text-navy">{study.namedClient.name}</span>
              )
            ) : (
              study.client
            )}
          </p>
          {study.origin ? (
            <p className="mt-3 inline-flex rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-semibold text-navy">
              {t(originLabel[study.origin])}
            </p>
          ) : null}
          {study.role ? <p className="mt-2 text-sm text-muted">{t("Our role:")} {study.role}</p> : null}
          <div className="relative mt-8 overflow-hidden rounded-[28px] border border-black/8">
            <CaseStudyCover
              industry={source.industry}
              label={study.industry}
              title={study.title}
              local={resolveLocal(`/media/work/${study.slug}-hero.jpg`) ?? resolveLocal(`/media/work/${study.slug}.jpg`)}
              className="aspect-video w-full"
            />
          </div>
          {study.metrics.length > 0 ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-3 reveal-kids">
              {study.metrics.map((metric) => (
                <div key={metric.label} className="rounded-2xl border border-line p-4">
                  <p className="text-lg font-semibold text-navy">{metric.value}</p>
                  <p className="text-sm text-muted">{metric.label}</p>
                </div>
              ))}
            </div>
          ) : null}
          <h2 className="mt-10 text-lg font-bold text-navy">{t("Challenge")}</h2>
          <p className="mt-2 text-base leading-relaxed text-muted">{study.challenge}</p>
          <h2 className="mt-8 text-lg font-bold text-navy">{t("Approach")}</h2>
          <p className="mt-2 text-base leading-relaxed text-muted">{study.approach}</p>
          <h2 className="mt-8 text-lg font-bold text-navy">{t("Outcome")}</h2>
          <p className="mt-2 text-base leading-relaxed text-muted">{study.outcome}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {study.stack.map((item) => (
              <span key={item} className="rounded-full bg-paper px-3 py-1 text-xs text-muted">
                {item}
              </span>
            ))}
          </div>
          {/* One clear primary action (the live thing), then the enquiry as the secondary. */}
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            {study.storeUrl ? (
              <Button href={study.storeUrl}>
                <Play size={15} fill="currentColor" aria-hidden />
                {t("View on Google Play")}
              </Button>
            ) : null}
            {study.siteUrl ? (
              <Button href={study.siteUrl}>
                <ExternalLink size={16} aria-hidden />
                {t("Visit the site")}
              </Button>
            ) : null}
            <Button href="/contact" variant="secondary">
              {t("Discuss a similar project")}
              <ArrowRight size={16} aria-hidden className="transition-transform group-hover/btn:translate-x-0.5" />
            </Button>
          </div>
          <TrustPoints className="mt-6 justify-start" />
          {related.length > 0 ? (
            <div className="mt-12 border-t border-line pt-8">
              <h2 className="text-lg font-bold text-navy">{t(study.storeUrl ? "More apps on Google Play" : "More client sites")}</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/work/${item.slug}`}
                      className="block rounded-2xl border border-black/8 bg-white p-4 transition hover:border-navy/30 hover:shadow-sm"
                    >
                      <span className="text-xs font-bold uppercase tracking-wider text-muted">{item.industry}</span>
                      <span className="mt-1 block text-sm font-bold text-navy">{item.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
