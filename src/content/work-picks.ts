import { caseStudies, type CaseStudy } from "@/content/case-studies";
import { playStats, rankByPlayStats } from "@/content/play-stats";
import { rankSites } from "@/content/work-order";

const isSite = (study: CaseStudy) => !study.storeUrl;
const isApp = (study: CaseStudy) => Boolean(study.storeUrl);

/** Which work is relevant to each practice, before ranking. */
const practicePool: Record<string, (study: CaseStudy) => boolean> = {
  "app-development": isApp,
  "ai-development": (study) => study.industry === "AI & photo" || study.slug === "ai-voice-changer" || study.slug === "inro",
  "web-platforms": isSite,
  cms: (study) => study.stack.includes("WordPress"),
  "product-design": () => true,
  "mvp-prototyping": (study) => isApp(study) || ["sellio", "inro", "digsup", "voice-actor-studio"].includes(study.slug),
};

/** Practices that show a blend of sites and apps: how many of each. */
const practiceBlend: Record<string, { sites: number; apps: number }> = {
  "product-design": { sites: 4, apps: 2 },
  "mvp-prototyping": { sites: 4, apps: 2 },
};

/**
 * The home hero's three cards, chosen for how striking the artwork is rather
 * than purely by rank. Both apps are well downloaded and have a verified
 * Google Play listing (see play-stats.ts), so the "headline apps need real
 * numbers" rule still holds. If a pick ever goes missing, the ranked best is
 * used instead.
 */
const HERO_SLUGS = [
  "snaptune-ai-photo-editor",
  "ai-voice-changer",
  "all-video-player",
  "grace-bay-resorts",
  "beauty-cam-ai-generation",
  "fire-text-photo-frame",
] as const;

/** The hero slides, in order. Apps need a verified Play listing; sites just need to exist. */
export function heroSlides(): CaseStudy[] {
  const picked = HERO_SLUGS.flatMap((slug) => {
    const study = caseStudies.find((item) => item.slug === slug);
    if (!study) return [];
    return !study.storeUrl || playStats[slug] ? [study] : [];
  });
  if (picked.length > 0) return picked;
  const top = topWork();
  return [top.site(0), top.otherApp(0), top.aiApp(0)];
}

/**
 * The home category cards: the best site, app and AI app that the hero is not
 * already showing, so no project repeats a screen apart.
 */
export function cardWork() {
  const top = topWork();
  const used = new Set(heroSlides().map((study) => study.slug));
  const next = (pick: (index: number) => CaseStudy) => {
    for (let i = 0; i < 6; i += 1) if (!used.has(pick(i).slug)) return pick(i);
    return pick(0);
  };
  return { site: next(top.site), app: next(top.otherApp), ai: next(top.aiApp) };
}

/**
 * Slugs already shown higher up the home page (hero collage and category
 * cards), so the "Standout client sites" row can show different sites instead
 * of repeating the same images a screen apart.
 */
export function homeAboveWorkSlugs(): Set<string> {
  const cards = cardWork();
  return new Set([
    ...heroSlides().map((study) => study.slug),
    cards.site.slug,
    cards.app.slug,
    cards.ai.slug,
    ...practiceProjects("mvp-prototyping").slice(0, 1).map((study) => study.slug),
  ]);
}

/**
 * The projects to show for a practice, best first: sites by looks, apps by
 * downloads, and any app whose Google Play listing could not be found goes
 * last (so it only appears when there is nothing better to fill the row).
 */
export function practiceProjects(slug: string, limit = 6): CaseStudy[] {
  const inPool = practicePool[slug];
  if (!inPool) return [];
  const pool = caseStudies.filter(inPool);
  const sites = rankSites(pool.filter(isSite));
  const apps = rankByPlayStats(pool.filter(isApp));
  const blend = practiceBlend[slug];
  if (blend) {
    const verified = apps.filter((study) => playStats[study.slug]);
    const chosen = [...sites.slice(0, blend.sites), ...verified.slice(0, blend.apps)];
    return chosen.slice(0, limit);
  }
  // Apps are already downloads-first with unknowns last. AI is mostly apps, so they lead
  // there; elsewhere the best-looking sites lead.
  return (slug === "ai-development" ? [...apps, ...sites] : [...sites, ...apps]).slice(0, limit);
}

/**
 * The strongest work for each kind of proof, from the same rankings the Work
 * page uses: sites best-looking first, apps most downloaded first. Apps are
 * only picked when their Google Play listing was read with real download
 * numbers, so an app that is no longer listed never becomes a headline image.
 *
 * Index 0 is the best; the home hero uses those, and the category cards use
 * index 1 so the same project is not shown twice on one page.
 */
export function topWork() {
  const sites = rankSites(caseStudies.filter((study) => !study.storeUrl));
  const liveApps = rankByPlayStats(caseStudies.filter((study) => study.storeUrl && playStats[study.slug]));
  const aiApps = liveApps.filter((study) => study.industry === "AI & photo");
  const otherApps = liveApps.filter((study) => study.industry !== "AI & photo");
  const pick = (list: CaseStudy[], index: number) => list[index] ?? list[0];
  return {
    site: (index: number) => pick(sites, index),
    app: (index: number) => pick(liveApps, index),
    aiApp: (index: number) => pick(aiApps, index),
    otherApp: (index: number) => pick(otherApps, index),
  };
}
