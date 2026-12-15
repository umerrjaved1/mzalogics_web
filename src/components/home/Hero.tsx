import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ArrowDisc } from "@/components/ui/Button";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { HeroShowcase, type ShowcaseSlide } from "@/components/home/HeroShowcase";
import { Counter } from "@/components/ui/Counter";
import { Parallax } from "@/components/ui/Parallax";
import { BookCallButton } from "@/components/conversion/BookCallButton";
import { site } from "@/lib/site";
import { resolveLocal } from "@/lib/media";
import { heroSlides } from "@/content/work-picks";
import { playStats } from "@/content/play-stats";
import { getLocalizer } from "@/lib/i18n/server";

/* The six best-looking projects, one big featured image at a time (see
   heroSlides in work-picks.ts). Large WebP copies keep each slide ~40 KB. */
function heroSlideData(t: (text: string) => string): ShowcaseSlide[] {
  const alt = (key: string, title: string) => t(key).replace("{title}", title);
  return heroSlides().flatMap((study) => {
    const src =
      resolveLocal(`/media/work/md/${study.slug}.webp`) ??
      resolveLocal(`/media/work/sm/${study.slug}.webp`) ??
      resolveLocal(`/media/work/${study.slug}.jpg`);
    if (!src) return [];
    const thumb = resolveLocal(`/media/work/sm/${study.slug}.webp`) ?? src;
    const isApp = Boolean(study.storeUrl);
    const isAi = study.industry === "AI & photo";
    return [
      {
        src,
        thumb,
        href: `/work/${study.slug}`,
        title: study.title,
        eyebrow: !isApp ? "Web platform" : isAi ? "AI app" : "Android",
        alt: alt(
          !isApp
            ? "{title} — website by MZA Logics"
            : isAi
              ? "{title} — AI app by MZA Logics"
              : "{title} — Android app by MZA Logics",
          study.title,
        ),
        installs: isApp ? playStats[study.slug]?.installs : undefined,
      },
    ];
  });
}

export async function Hero() {
  const { t } = await getLocalizer();
  return (
    <section className="home-hero relative overflow-hidden pt-10 pb-16 lg:pt-14 lg:pb-24">
      <Parallax
        distance={70}
        direction={-1}
        className="pointer-events-none absolute -top-24 left-1/2 h-[500px] w-[800px] -translate-x-1/2"
      >
        <div className="h-full w-full rounded-full bg-accent-2/10 blur-[120px]" aria-hidden="true" />
      </Parallax>

      <Container className="relative z-10 grid items-center gap-12 lg:grid-cols-2 lg:gap-12">
        <div className="relative z-20 flex flex-col items-start">
          <p className="rise-in inline-flex items-center gap-2 rounded-full border border-black/8 bg-white/90 py-1.5 pl-2.5 pr-3.5 text-[13px] font-semibold text-navy shadow-sm">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {t(site.availability)}
          </p>

          <h1 className="rise-in mt-6 max-w-3xl text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-navy sm:text-5xl lg:text-[52px] lg:leading-[1.06] xl:text-[60px]">
            {t("Engineering Digital Products That Move Businesses Forward.")}
          </h1>

          <p className="rise-in rise-in-1 mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            {t(
              "From mobile applications and SaaS platforms to AI-powered products and intelligent automation, MZA Logics helps businesses turn complex ideas into reliable software.",
            )}
          </p>

          <div className="rise-in rise-in-2 mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <BookCallButton
                className="h-12 px-6 text-base font-semibold shadow-lg shadow-navy/15"
                aria-label={t("Discuss Your Project")}
              >
                {t("Discuss Your Project")}
                <ArrowDisc />
              </BookCallButton>
            </MagneticButton>
            <Link
              href="/work"
              aria-label={t("Explore Our Work")}
              className="group inline-flex h-12 items-center gap-2 rounded-full border border-black/10 bg-white px-5 text-base font-semibold text-navy shadow-sm"
            >
              {t("Explore Our Work")}
              <span className="grid h-7 w-7 place-items-center rounded-full bg-black/5 transition-transform group-hover:translate-x-1">
                <ArrowRight size={14} aria-hidden />
              </span>
            </Link>
          </div>

          {/* An open row, not boxed cards: the numbers carry it. The year is
              static on purpose — a founding year counting up from zero reads
              as a gimmick. */}
          <dl className="rise-in rise-in-3 mt-10 grid w-full max-w-lg grid-cols-3 divide-x divide-black/10 border-t border-black/10 pt-6">
            {[
              { label: "Products developed", value: "100+", count: false },
              { label: "Building since", value: site.founded, count: false },
              { label: "Reply within", value: "24h", count: false },
            ].map((stat, i) => (
              <div key={stat.label} className={i === 0 ? "pr-4" : "px-4 sm:px-6"}>
                <dd className="text-2xl font-bold tracking-tight tabular-nums text-navy sm:text-3xl">
                  {stat.count ? <Counter value={stat.value} /> : stat.value}
                </dd>
                <dt className="mt-1 text-xs font-medium text-muted sm:text-[13px]">{t(stat.label)}</dt>
              </div>
            ))}
          </dl>
        </div>

        <Parallax distance={28} className="rise-in rise-in-2 relative z-10 w-full min-w-0 overflow-hidden">
          <HeroShowcase slides={heroSlideData(t)} />
        </Parallax>
      </Container>
    </section>
  );
}
