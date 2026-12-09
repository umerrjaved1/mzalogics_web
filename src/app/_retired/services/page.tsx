import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container, Eyebrow, Section } from "@/components/ui/Container";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { serviceGroups, servicePages } from "@/content/service-pages";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { defaultOgImages } from "@/lib/og";
import { site } from "@/lib/site";
import { getLocalizer } from "@/lib/i18n/server";

const title = "Software Engineering and AI Services";
const description =
  "Android, iOS, Flutter and React Native apps, web platforms, SaaS, MVPs, AI products and automation, backend, UI/UX design and dedicated engineering teams.";

/** Published project graphics used as card art. They illustrate the kind of work, and each card links to the service page. */
const serviceArt: Record<string, string> = {
  "android-app-development": "/media/work/arabic-keyboard.jpg",
  "ios-app-development": "/media/work/language-translate-app.jpg",
  "flutter-app-development": "/media/work/family-locator.jpg",
  "react-native-development": "/media/work/screen-mirroring-tv.jpg",
  "custom-web-application-development": "/media/work/afzalmart.jpg",
  "saas-development": "/media/work/sellio.jpg",
  "mvp-development": "/media/work/glore-sense.jpg",
  "ai-product-development": "/media/work/picsgen-ai-art-photo-editor.jpg",
  "ai-automation-agentic-ai": "/media/work/aspireai-art-video-generator.jpg",
  "backend-api-development": "/media/work/ecommerce-data-aggregator.jpg",
  "ui-ux-design": "/media/work/grace-bay-resorts.jpg",
  "dedicated-engineering-teams": "/media/work/logisnext-americas.jpg",
  "application-maintenance-devops": "/media/work/live-earth-map.jpg",
};

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getLocalizer();
  return {
    title: t(title),
    description: t(description),
    alternates: { canonical: "/services" },
    openGraph: {
      title: `${t(title)} | ${site.name}`,
      description: t(description),
      url: `${site.url}/services`,
      images: defaultOgImages,
    },
  };
}

export default async function ServicesPage() {
  const { t } = await getLocalizer();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
      <Section className="dot-grid">
        <Container>
          <Eyebrow>{t("Services")}</Eyebrow>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-navy sm:text-5xl">
            {t("Engineering for products that have to work")}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {t(
              "Thirteen focused services across mobile, web, AI and engineering capacity. Each page explains the problem it solves, what is included and how the work is run.",
            )}
          </p>
        </Container>
      </Section>
      {serviceGroups.map((group) => (
        <Section key={group} className="pt-2 pb-6">
          <Container>
            <h2 className="text-2xl font-bold tracking-tight text-navy">{t(group)}</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {servicePages
                .filter((page) => page.group === group)
                .map((page) => (
                  <Link
                    key={page.slug}
                    href={`/services/${page.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-black/8 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-navy/30"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={serviceArt[page.slug]}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="aspect-video w-full bg-[#f4f6f8] object-contain object-center"
                    />
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-lg font-bold text-navy">{t(page.title)}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{t(page.buyerProblem)}</p>
                      <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-navy">
                        {t("Learn more")} <ArrowUpRight size={14} aria-hidden />
                      </span>
                    </div>
                  </Link>
                ))}
            </div>
          </Container>
        </Section>
      ))}
      <CtaBand
        title="Have a Product or Engineering Challenge?"
        body="Let's understand your requirements and identify the right technical approach."
      />
    </>
  );
}
