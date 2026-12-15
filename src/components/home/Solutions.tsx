import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container, Eyebrow, Section } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { CloudMapScreen } from "@/components/ui/DeviceMockup";
import { getLocalizer } from "@/lib/i18n/server";
import { practiceProjects, topWork } from "@/content/work-picks";

/** A real project image for a category card; the same rankings as the Work page. */
function projectImage(slug: string, alt: string) {
  // eslint-disable-next-line @next/next/no-img-element -- same plain-img convention as the rest of the site
  return <img src={`/media/work/${slug}.jpg`} loading="lazy" decoding="async" alt={alt} className="aspect-video w-full bg-[#f4f6f8] object-contain object-center" />;
}

/* The category cards use the second-best pick of each kind (index 1), because
   the hero already shows the best (index 0). See work-picks.ts. */
function buildScenes(t: (text: string) => string) {
  // Alt text keeps a {title} slot so one dictionary entry covers every project.
  const alt = (key: string, title: string) => t(key).replace("{title}", title);
  const top = topWork();
  const app = top.otherApp(1);
  const site = top.site(1);
  const ai = top.aiApp(1);
  const mvp = practiceProjects("mvp-prototyping")[0];
  return [
  {
    href: "/solutions/app-development",
    title: "Mobile apps",
    caption: "40 of our apps are live on Google Play.",
    visual: projectImage(app.slug, alt("{title} app for Android, built by MZA Logics", app.title)),
  },
  {
    href: "/solutions/web-platforms",
    title: "Web platforms",
    caption: "Dashboards and stores your team runs all day.",
    visual: projectImage(site.slug, alt("{title} website, built by MZA Logics", site.title)),
  },
  {
    href: "/solutions/ai-development",
    title: "AI in the product",
    caption: "Answers with citations, a human on doubt.",
    visual: projectImage(ai.slug, alt("{title} AI app, built by MZA Logics", ai.title)),
  },
  {
    href: "/solutions/mvp-prototyping",
    title: "MVP from a written spec",
    caption: "Spec, build, launch — one fixed price.",
    // A real MVP we shipped (the best-looking one), not a drawn storyboard.
    visual: projectImage(mvp.slug, alt("{title} product, built by MZA Logics", mvp.title)),
  },
  {
    href: "/solutions/cloud",
    title: "Cloud & SLA",
    caption: "Regions live. Rollback ready.",
    // No published project documents ops work, so this one stays an illustration.
    // It is boxed to the same 16:9 as the project images so the cards line up.
    visual: (
      <div className="aspect-video w-full overflow-hidden bg-[#0c0824]">
        <CloudMapScreen />
      </div>
    ),
  },
  ];
}

export async function Solutions() {
  const { t } = await getLocalizer();
  const scenes = buildScenes(t);
  return (
    <Section id="solutions" className="section-tint pt-16 pb-16 sm:pt-24 sm:pb-24">
      <Container>
        <Reveal className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <Eyebrow>{t("What we build")}</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              {t("Apps, platforms, and AI — built to a written scope")}
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {t(
                "Mobile apps, web platforms, AI features, MVPs, and the cloud they run on. Open any one to see what you get, how it is delivered, and what it costs.",
              )}
            </p>
          </div>
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-5 py-2.5 text-base font-semibold text-navy"
          >
            {t("All solutions")}
            <ArrowUpRight size={16} aria-hidden />
          </Link>
        </Reveal>

        {/* Two wide cards, then three: five practices fill the grid with no
            orphan left hanging in a half-empty row. */}
        <div className="mt-10 grid gap-5 lg:grid-cols-6">
          {scenes.map((scene, idx) => (
            <Reveal
              key={scene.href}
              delay={Math.min(idx * 0.07, 0.28)}
              className={idx < 2 ? "lg:col-span-3" : "lg:col-span-2"}
            >
            <Link
              href={scene.href}
              className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-black/8 bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-navy/25 hover:shadow-[0_18px_40px_rgba(9,6,26,0.10)]"
            >
              <div className="media-zoom bg-paper">{scene.visual}</div>
              <div className="flex flex-1 items-center justify-between gap-4 p-5 lg:p-6">
                <div className="min-w-0">
                  <h3 className="text-lg font-bold text-navy sm:text-xl">{t(scene.title)}</h3>
                  <p className="mt-1 text-sm text-muted sm:text-base">{t(scene.caption)}</p>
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


      </Container>
    </Section>
  );
}
