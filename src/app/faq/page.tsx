import type { Metadata } from "next";
import { Container, Eyebrow, Section } from "@/components/ui/Container";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { allFaqs, faqGroups } from "@/content/faqs";
import { getLocalizer } from "@/lib/i18n/server";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";
import { site } from "@/lib/site";
import { defaultOgImages } from "@/lib/og";

export const metadata: Metadata = {
  title: "FAQ: Pricing, Delivery & IP Ownership",
  description:
    "Answers on AI vs hand-crafted delivery, fixed pricing, IP ownership, timelines, and support — straight from the team that does the work.",
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    title: "Frequently Asked Questions (FAQ) | MZA Logics",
    description:
      "Answers on pricing, IP ownership, sprint timelines, and delivery tracks at MZA Logics.",
    url: `${site.url}/faq`,
    images: defaultOgImages,
  },
};

export default async function FaqPage() {
  const { t, deep } = await getLocalizer();
  const groups = deep(faqGroups);
  return (
    <>
      <JsonLd data={faqJsonLd(allFaqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ])}
      />

      <Section className="pb-8 sm:pb-8">
        <Container>
          <Eyebrow>{t("FAQ")}</Eyebrow>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-navy sm:text-5xl">
            {t("Questions clients ask before signing")}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            {t("If yours is not here, email")}{" "}
            <a href={`mailto:${site.email}`} className="font-medium text-navy hover:underline">
              {site.email}
            </a>{" "}
            {t("or WhatsApp")} <bdi dir="ltr">{site.phoneDisplay}</bdi>. {t(site.responseTime)}
          </p>
        </Container>
      </Section>

      {groups.map((group) => (
        <Section key={group.title} className="pt-0 sm:pt-0 pb-8 sm:pb-10">
          <Container className="grid gap-8 lg:grid-cols-[0.6fr_1.4fr]">
            <h2 className="text-2xl font-bold text-navy">{group.title}</h2>
            <dl className="divide-y divide-line border-y border-line">
              {group.items.map((item) => (
                <div key={item.question} className="py-6">
                  <dt className="text-[15px] font-semibold text-navy">{item.question}</dt>
                  <dd className="mt-3 text-sm leading-7 text-muted">{item.answer}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </Section>
      ))}

      <CtaBand />
    </>
  );
}
