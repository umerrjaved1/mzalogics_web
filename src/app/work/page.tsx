import type { Metadata } from "next";
import { Container, Eyebrow, Section } from "@/components/ui/Container";
import { CtaBand } from "@/components/CtaBand";
import { WorkCatalog, type WorkCard } from "@/components/work/WorkCatalog";
import { caseStudies, type CaseStudy } from "@/content/case-studies";
import { rankByPlayStats } from "@/content/play-stats";
import { rankSites } from "@/content/work-order";
import { site } from "@/lib/site";
import { resolveLocal } from "@/lib/media";
import { defaultOgImages } from "@/lib/og";
import { getLocalizer } from "@/lib/i18n/server";

/** Every Play app in one list, most downloaded first (see play-stats.ts). */
const apps = rankByPlayStats(caseStudies.filter((study) => study.storeUrl));
const clientSites = rankSites(caseStudies.filter((study) => !study.storeUrl));

function toCard(study: CaseStudy, kind: WorkCard["kind"]): WorkCard {
  return {
    slug: study.slug,
    industry: study.industry,
    title: study.title,
    summary: study.summary,
    label: study.storeUrl ? "Google Play" : study.siteUrl ? "Live site" : study.stack[0],
    image: resolveLocal(`/media/work/${study.slug}.jpg`),
    kind,
  };
}

const catalog: WorkCard[] = [
  ...clientSites.map((study) => toCard(study, "website")),
  ...apps.map((study) => toCard(study, "app")),
];

export const metadata: Metadata = {
  title: "Work: Published Apps & Live Client Sites",
  description: `${apps.length} Android apps live on Google Play, plus live client sites. Open any project for the details and the live link.`,
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    title: "Work: Published Apps & Live Client Sites | MZA Logics",
    description:
      "Published Android apps and live client sites.",
    url: `${site.url}/work`,
    images: defaultOgImages,
  },
};

export default async function WorkPage() {
  const { t } = await getLocalizer();
  return (
    <>
      <Section className="pb-8 sm:pb-8">
        <Container>
          <Eyebrow>{t("Work")}</Eyebrow>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-navy sm:text-5xl">
            {t("Published work you can check")}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {t("{count} Android apps live on Google Play, plus live client sites. Open a project for the short note and, where it exists, the live link.").replace(
              "{count}",
              String(apps.length),
            )}
          </p>
        </Container>
      </Section>
      <Section className="pt-0 sm:pt-0 pb-8 sm:pb-10">
        <Container>
          <WorkCatalog items={catalog} />
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
