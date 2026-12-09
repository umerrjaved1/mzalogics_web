import { PracticeShowcase } from "@/components/solutions/PracticeShowcase";
import { topWork } from "@/content/work-picks";
import { resolveLocal } from "@/lib/media";
import { getLocalizer } from "@/lib/i18n/server";

/**
 * The strongest work in a hero panel: the best-looking site, the most
 * downloaded app and the most downloaded AI app (see work-picks.ts). Used by
 * pages that have no practice of their own to draw from, such as the market
 * and partner pages.
 */
export async function TopWorkShowcase() {
  const { t } = await getLocalizer();
  const top = topWork();
  const shots = [top.site(0), top.otherApp(0), top.aiApp(0)].flatMap((study) => {
    const src = resolveLocal(`/media/work/${study.slug}.jpg`);
    if (!src) return [];
    return [{ href: `/work/${study.slug}`, src, title: study.title, alt: `${study.title} — ${t(study.summary)}` }];
  });
  if (shots.length === 0) return null;
  return <PracticeShowcase shots={shots} label={t("Published work")} />;
}
