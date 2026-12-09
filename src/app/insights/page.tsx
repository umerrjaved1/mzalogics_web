import type { Metadata } from "next";
import { getLocalizer } from "@/lib/i18n/server";
import Link from "next/link";
import { Container, Eyebrow, Section } from "@/components/ui/Container";
import { getInsights } from "@/lib/insights";

import { site } from "@/lib/site";
import { defaultOgImages } from "@/lib/og";

export const metadata: Metadata = {
  title: "Insights: Engineering & AI in Production",
  description:
    "Practical notes from our engineers on delivery, production AI, mobile performance, and systems that scale.",
  alternates: {
    canonical: "/insights",
  },
  openGraph: {
    title: "Engineering Insights & Articles | MZA Logics",
    description:
      "Field notes on enterprise delivery, production AI, and software architecture from MZA Logics.",
    url: `${site.url}/insights`,
    images: defaultOgImages,
  },
};

export default async function InsightsPage() {
  const { t } = await getLocalizer();
  const posts = getInsights();

  return (
    <Section className="dot-grid">
      <Container>
        <Eyebrow>{t("Insights")}</Eyebrow>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-navy sm:text-5xl">
          {t("Software that has to survive Monday")}
        </h1>
        <p className="mt-4 max-w-2xl text-muted">
          {t("Field notes from delivery: how we scope, ship, and rescue production systems.")}
        </p>
        <div className="mt-12 space-y-4">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/insights/${post.slug}`}
              className="block rounded-[28px] border border-line bg-white p-6 hover:border-navy"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                {t(post.category)} · <bdi>{post.date}</bdi> · {post.minutes} {t("min")}
              </p>
              <h2 className="mt-2 text-xl font-bold text-navy">{t(post.title)}</h2>
              <p className="mt-2 text-sm text-muted">{t(post.description)}</p>
              <p className="mt-3 text-xs text-muted">{t("By")} {post.author}</p>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
