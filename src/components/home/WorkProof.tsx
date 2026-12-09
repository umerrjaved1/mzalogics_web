import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { Container, Eyebrow, Section } from "@/components/ui/Container";
import { CaseStudyCover } from "@/components/ui/CaseStudyCover";
import { Reveal } from "@/components/ui/Reveal";
import { caseStudies } from "@/content/case-studies";
import { playStats, rankByPlayStats } from "@/content/play-stats";
import { rankSites } from "@/content/work-order";
import { homeAboveWorkSlugs } from "@/content/work-picks";
import { resolveLocal } from "@/lib/media";
import { getLocalizer } from "@/lib/i18n/server";

/**
 * The home page shows the work that qualifies as the strongest proof, using
 * the same rankings as the Work page:
 *  - client sites: the best-looking first (see work-order.ts);
 *  - apps: the most downloaded first, and only apps whose Google Play listing
 *    was read with real download numbers (see play-stats.ts).
 */
const SITE_COUNT = 4;
const APP_COUNT = 6;

export async function WorkProof() {
  const { t, lang } = await getLocalizer();
  // The very best sites are already in the hero and category cards above, so this row
  // shows the next best instead of repeating the same images.
  const above = homeAboveWorkSlugs();
  const sites = rankSites(caseStudies.filter((study) => !study.storeUrl && !above.has(study.slug))).slice(0, SITE_COUNT);
  const topApps = rankByPlayStats(caseStudies.filter((study) => study.storeUrl && playStats[study.slug])).slice(0, APP_COUNT);
  const androidCount = caseStudies.filter((study) => study.storeUrl).length;

  return (
    <Section id="work" className="pb-12 sm:pb-20">
      <Container>
        <Reveal className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <Eyebrow>{t("Proof, not pitch decks")}</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              {t("Published work you can open right now")}
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {lang === "ar"
                ? `${androidCount} تطبيق Android على Google Play، إضافةً إلى مواقع عملاء تعمل فعلياً. افتح أي مشروع لمعرفة التفاصيل.`
                : `${androidCount} Android apps on Google Play, plus live client sites. Open a project for the details.`}
            </p>
          </div>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-5 py-2.5 text-base font-semibold text-navy shadow-sm"
          >
            {t("All work")}
            <ArrowUpRight size={16} aria-hidden />
          </Link>
        </Reveal>

        <p className="mt-10 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">{t("Standout client sites")}</p>
        <div className="mt-3 grid gap-5 sm:grid-cols-2">
          {sites.map((study, index) => (
            <Reveal key={study.slug} delay={Math.min(index * 0.07, 0.28)}>
            <Link
              href={`/work/${study.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-black/8 bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-navy/30 hover:shadow-[0_18px_40px_rgba(9,6,26,0.10)]"
            >
              <div className="media-zoom">
                <CaseStudyCover
                  industry={study.industry}
                  label={t(study.industry)}
                  title={study.title}
                  local={resolveLocal(`/media/work/${study.slug}.jpg`)}
                  compact
                  className="aspect-video w-full"
                />
              </div>
              <div className="flex flex-1 items-center justify-between gap-4 p-6">
                <div className="min-w-0">
                  <h3 className="text-lg font-bold text-navy">{study.title}</h3>
                  <p className="mt-2 text-base text-muted">{t(study.summary)}</p>
                </div>
                <span
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-black/5 text-navy transition duration-300 group-hover:bg-navy group-hover:text-white"
                  aria-hidden
                >
                  <ArrowUpRight size={16} />
                </span>
              </div>
            </Link>
            </Reveal>
          ))}
        </div>

        <p className="mt-12 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">{t("Most downloaded apps")}</p>
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topApps.map((study, index) => (
            <Reveal key={study.slug} delay={Math.min(index * 0.06, 0.3)}>
            <Link
              href={`/work/${study.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-black/8 bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-navy/30 hover:shadow-[0_18px_40px_rgba(9,6,26,0.10)]"
            >
              <div className="media-zoom relative">
                <CaseStudyCover
                  industry={study.industry}
                  label={t(study.industry)}
                  title={study.title}
                  local={resolveLocal(`/media/work/${study.slug}.jpg`)}
                  compact
                  className="aspect-video w-full"
                />
                <span className="absolute bottom-2.5 end-2.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11.5px] font-bold text-navy shadow-sm">
                  <Download size={12} aria-hidden />
                  <span dir="ltr">{playStats[study.slug].installs}</span> {t("downloads")}
                </span>
              </div>
              <div className="flex flex-1 items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <h3 className="truncate text-base font-bold text-navy">{study.title}</h3>
                  <p className="mt-1 text-sm text-muted">{t("On Google Play")}</p>
                </div>
                <ArrowUpRight size={16} aria-hidden className="shrink-0 text-navy/60 transition group-hover:text-navy" />
              </div>
            </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
