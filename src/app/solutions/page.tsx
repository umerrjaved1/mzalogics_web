import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDisc, Button } from "@/components/ui/Button";
import { Container, Eyebrow, Section } from "@/components/ui/Container";
import { CtaBand } from "@/components/CtaBand";
import { AiDelivery } from "@/components/home/AiDelivery";
import { JsonLd } from "@/components/JsonLd";
import { services } from "@/content/services";
import { engagementModels, engagementNote } from "@/content/engagement";
import { getLocalizer } from "@/lib/i18n/server";
import { servicesJsonLd } from "@/lib/jsonld";

import { site } from "@/lib/site";
import { practiceProjects } from "@/content/work-picks";
import { ServiceScene } from "@/components/ui/DeviceMockup";
import { resolveLocal } from "@/lib/media";
import { defaultOgImages } from "@/lib/og";

export const metadata: Metadata = {
  title: "Solutions: Mobile Apps, Web Platforms & AI",
  description:
    "Mobile apps, web platforms, AI features, MVPs, and cloud — each scoped in writing and built by senior engineers. See what every practice delivers.",
  alternates: {
    canonical: "/solutions",
  },
  openGraph: {
    title: "Solutions: Mobile Apps, Web Platforms & AI | MZA Logics",
    description:
      "Mobile apps, web platforms, AI features, MVPs, and cloud — each scoped in writing and built by senior engineers.",
    url: `${site.url}/solutions`,
    images: defaultOgImages,
  },
};

export default async function SolutionsPage() {
  const { t, deep } = await getLocalizer();
  const models = deep(engagementModels);
  return (
    <>
      <JsonLd data={servicesJsonLd()} />
      <Section className="dot-grid pb-8 sm:pb-8">
        <Container>
          <Eyebrow>{t("Solutions")}</Eyebrow>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-navy sm:text-5xl">
            {t("Tell us what you're building — we ship it")}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {t("Mobile apps, web platforms, AI features, MVPs, and the cloud they run on. Every engagement starts with a written scope and a fixed price.")}
          </p>
        </Container>
      </Section>
      <Section className="pt-0 sm:pt-0 pb-8 sm:pb-10">
        <Container>
          <div className="grid gap-4 lg:grid-cols-3 reveal-kids">
            {models.map((model) => (
              <article key={model.title} className="card-lift rounded-[28px] border border-line bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-navy">{model.title}</h2>
                <p className="mt-2 text-base leading-relaxed text-muted">{model.body}</p>
                <ul className="mt-4 space-y-1 text-base text-navy">
                  {model.points.map((point) => (
                    <li key={point}>• {point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <p className="max-w-2xl text-sm text-muted">{t(engagementNote)}</p>
            <Link href="/pricing" className="inline-flex min-h-11 items-center text-sm font-medium text-navy hover:underline">
              {t("See full pricing for both tracks →")}
            </Link>
          </div>
          {/* Seven practices: three across, then two rows of two, so no card is left alone. */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6 reveal-kids">
            {services.map((service, index) => {
              // A real, ranked project for the card image. Maintenance & DevOps has none
              // (no case study documents ops work), so it keeps an illustration.
              const project = practiceProjects(service.slug)[service.slug === "product-design" ? 1 : 0];
              const src = project ? resolveLocal(`/media/work/${project.slug}.jpg`) : undefined;
              return (
                <Link
                  key={service.slug}
                  href={`/solutions/${service.slug}`}
                  className={`card-lift overflow-hidden rounded-[28px] border border-line bg-white ${index < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}
                >
                  {src ? (
                    // eslint-disable-next-line @next/next/no-img-element -- same plain-img convention as the rest of the site
                    <img
                      src={src}
                      alt={t("{title}, built by MZA Logics").replace("{title}", project.title)}
                      loading="lazy"
                      decoding="async"
                      className="aspect-video w-full bg-[#f4f6f8] object-cover object-top"
                    />
                  ) : (
                    <div className="aspect-video w-full overflow-hidden">
                      <ServiceScene slug={service.slug} />
                    </div>
                  )}
                  <div className="p-6">
                    <p className="text-sm font-semibold text-navy">{service.number}</p>
                    <h2 className="mt-2 text-xl font-bold text-navy">{t(service.title)}</h2>
                    <p className="mt-2 text-base leading-relaxed text-muted">{t(service.summary)}</p>
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="mt-10">
            <Button href="/contact">
              {t("Get a written scope")}
              <ArrowDisc />
            </Button>
          </div>
        </Container>
      </Section>
      <AiDelivery />
      <CtaBand />
    </>
  );
}
