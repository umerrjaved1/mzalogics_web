import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { PracticeShowcase } from "@/components/solutions/PracticeShowcase";
import { ServiceScene } from "@/components/ui/DeviceMockup";
import { ArrowDisc, Button } from "@/components/ui/Button";
import { Container, Eyebrow, Section } from "@/components/ui/Container";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { TrustPoints } from "@/components/conversion/TrustPoints";
import { CaseStudyCover } from "@/components/ui/CaseStudyCover";
import { caseStudies } from "@/content/case-studies";
import { getServicePage, servicePages } from "@/content/service-pages";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";
import { resolveLocal } from "@/lib/media";
import { defaultOgImages } from "@/lib/og";
import { site } from "@/lib/site";
import { getLocalizer } from "@/lib/i18n/server";

/** Illustration for pages with no published work yet (iOS, Flutter, agents, DevOps…). */
const sceneFor: Record<string, string> = {
  "ai-automation-agentic-ai": "ai-development",
  "application-maintenance-devops": "cloud",
  "ui-ux-design": "product-design",
  "mvp-development": "mvp-prototyping",
};
const sceneByGroup: Record<string, string> = {
  Mobile: "app-development",
  AI: "ai-development",
  Engineering: "cloud",
  "Web and product": "web-platforms",
};

const proofHeadings: Record<string, string> = {
  "android-app-development": "Top apps we have shipped",
  "ai-product-development": "AI products we have shipped",
  "custom-web-application-development": "Web platforms we have built",
  "ui-ux-design": "Products we have designed and built",
  "mvp-development": "Products we took from idea to launch",
  "dedicated-engineering-teams": "Work from the engineers you would hire",
};

export function generateStaticParams() {
  return servicePages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) return {};
  const { t } = await getLocalizer();
  return {
    title: t(page.metaTitle),
    description: t(page.metaDescription),
    alternates: { canonical: `/services/${slug}` },
    openGraph: {
      title: `${page.metaTitle} | ${site.name}`,
      description: t(page.metaDescription),
      url: `${site.url}/services/${slug}`,
      images: defaultOgImages,
    },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const source = getServicePage(slug);
  if (!source) notFound();
  const { t, deep } = await getLocalizer();
  const page = deep(source);

  const proof = page.proof
    .map((s) => caseStudies.find((study) => study.slug === s))
    .filter((study): study is NonNullable<typeof study> => Boolean(study));
  const related = page.related
    .map((s) => getServicePage(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  // Pages with published work lead with real project screens; when all of it is on
  // Google Play the badge carries the Play count, taken from the data.
  const allOnPlay = proof.length > 0 && proof.every((study) => Boolean(study.storeUrl));
  const playTotal = caseStudies.filter((study) => Boolean(study.storeUrl)).length;
  const showcase = proof.flatMap((study) => {
    const src = resolveLocal(`/media/work/${study.slug}.jpg`);
    if (!src) return [];
    return [{ href: `/work/${study.slug}`, src, title: study.title, alt: `${study.title} — ${t(study.summary)}` }];
  }).slice(0, 3);
  const showcaseLabel = allOnPlay
    ? t("{count} on Google Play").replace("{count}", String(playTotal))
    : t("Published work");
  // Pages with nothing published yet get an illustration, never borrowed project screens.
  const scene = sceneFor[source.slug] ?? sceneByGroup[source.group] ?? "web-platforms";
  const proofHeading = proofHeadings[source.slug] ?? "Relevant published work";
  const gridCols = proof.length >= 3 ? "lg:grid-cols-3" : "lg:grid-cols-2";

  // Service structured data describes only what is visible: no prices or offers.
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: source.title,
    serviceType: source.title,
    description: source.metaDescription,
    url: `${site.url}/services/${page.slug}`,
    provider: { "@type": "Organization", name: site.name, url: site.url },
  };

  return (
    <>
      <JsonLd data={serviceLd} />
      <JsonLd data={faqJsonLd(source.faqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: page.title, path: `/services/${page.slug}` },
        ])}
      />

      <Section className="dot-grid">
        <Container>
          <nav aria-label={t("Breadcrumb")} className="text-sm text-muted">
            <Link href="/services" className="hover:text-navy">{t("Services")}</Link>
            <span aria-hidden> / </span>
            <span className="text-navy">{page.title}</span>
          </nav>
          <div className="mt-6 grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
           <div>
            <Eyebrow>{page.group}</Eyebrow>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-navy sm:text-5xl">{page.title}</h1>
            <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{page.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="/contact">
                {t("Discuss Your Project")}
                <ArrowDisc />
              </Button>
              <Button href="/work" variant="secondary">{t("Explore Our Work")}</Button>
            </div>
            <TrustPoints layout="grid" className="mt-6" />
           </div>
           {showcase.length > 0 ? (
             <PracticeShowcase shots={showcase} label={showcaseLabel} />
           ) : (
             <div className="overflow-hidden rounded-[28px] border border-black/8 bg-paper shadow-lg">
               <div className="h-64 sm:h-[360px]">
                 <ServiceScene slug={scene} />
               </div>
             </div>
           )}
          </div>
        </Container>
      </Section>

      <Section className="pt-4">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">{t("The problem this solves")}</h2>
              <p className="mt-4 text-base leading-relaxed text-muted">{page.buyerProblem}</p>
              <h3 className="mt-8 text-lg font-bold text-navy">{t("Typical use cases")}</h3>
              <ul className="mt-3 space-y-2.5 text-base text-navy">
                {page.useCases.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <Check size={16} strokeWidth={3} aria-hidden className="mt-1 shrink-0 text-emerald-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">{t("What is included")}</h2>
              <ul className="mt-4 space-y-2.5 text-base text-navy">
                {page.included.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <Check size={16} strokeWidth={3} aria-hidden className="mt-1 shrink-0 text-emerald-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-muted">
                {t("Exact deliverables, exclusions and any timeline are set out in a written scope that you approve before work starts.")}
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="pt-4">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">{t("How we approach it")}</h2>
              <p className="mt-4 text-base leading-relaxed text-muted">{page.approach}</p>
              <h3 className="mt-8 text-lg font-bold text-navy">{t("Relevant technology")}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {page.technology.map((tech) => (
                  <span key={tech} className="rounded-full border border-black/10 bg-white px-3 py-1 text-sm font-semibold text-navy">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">{t("Process and milestones")}</h2>
              <ol className="mt-4 space-y-3">
                {page.milestones.map((step, index) => (
                  <li key={step} className="flex gap-3 text-base text-navy">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white">
                      {index + 1}
                    </span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </Section>

      {proof.length > 0 ? (
        <Section className="pt-4">
          <Container>
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                  {t(proofHeading)}
                </h2>
                <p className="mt-3 max-w-2xl text-base text-muted">
                  {allOnPlay
                    ? t("{count} of our apps are live on Google Play. These are the ones to open first.").replace("{count}", String(playTotal))
                    : t("Published projects that relate to this service. Each page says what we built and which details stay confidential.")}
                </p>
              </div>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-5 py-2.5 text-base font-semibold text-navy shadow-sm"
              >
                {t("All work")}
                <ArrowUpRight size={16} aria-hidden />
              </Link>
            </div>
            <div className={`mt-8 grid gap-5 sm:grid-cols-2 ${gridCols}`}>
              {proof.map((study) => (
                <Link
                  key={study.slug}
                  href={`/work/${study.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-black/8 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-navy/30"
                >
                  <CaseStudyCover
                    industry={study.industry}
                    label={t(study.industry)}
                    title={study.title}
                    local={resolveLocal(`/media/work/${study.slug}.jpg`)}
                    compact
                    className="aspect-video w-full"
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-base font-bold text-navy">{study.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{t(study.summary)}</p>
                    <p className="mt-auto pt-4 text-sm font-semibold text-navy">
                      {study.storeUrl ? t("On Google Play") : study.siteUrl ? t("Live site") : t("Case study")}{" "}
                      <span aria-hidden className="inline-block rtl:-scale-x-100">→</span>
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </Section>
      ) : (
        <Section className="pt-4">
          <Container>
            <p className="rounded-2xl border border-black/8 bg-white p-5 text-sm leading-relaxed text-muted">
              {t("We have not yet published a project page specific to this service. Ask on a call and we will share relevant, approved references where they exist.")}
            </p>
          </Container>
        </Section>
      )}

      <Faq items={page.faqs} />

      {related.length > 0 ? (
        <Section className="pt-0">
          <Container>
            <h2 className="text-xl font-bold text-navy">{t("Related services")}</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/services/${item.slug}`}
                    className="inline-flex rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-semibold text-navy hover:border-navy/30"
                  >
                    {t(item.title)}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      <CtaBand
        title="Have a Product or Engineering Challenge?"
        body="Let's understand your requirements and identify the right technical approach."
      />
    </>
  );
}
