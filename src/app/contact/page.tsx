import type { Metadata } from "next";
import { LeadForm } from "@/components/LeadForm";
import { BookingPanel } from "@/components/conversion/BookingPanel";
import { TrustPoints } from "@/components/conversion/TrustPoints";
import { Container, Eyebrow, Section } from "@/components/ui/Container";
import { site } from "@/lib/site";
import { getI18n, getLocalizer } from "@/lib/i18n/server";
import { localize } from "@/lib/i18n/localize";
import { defaultOgImages } from "@/lib/og";

export async function generateMetadata(): Promise<Metadata> {
  const ctx = await getI18n();
  const t = (text: string) => localize(text, ctx);
  return {
  title: t("Book a Discovery Call"),
  description: t(
    "Book a free 20-minute call, message us on WhatsApp, or send a short brief. NDA before project details; reply within one business day.",
  ),
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact MZA Logics | Software Engineering Studio",
    description:
      "Schedule a discovery call with our technical leadership. We reply within one business day.",
    url: `${site.url}/contact`,
    images: defaultOgImages,
  },
  };
}

export default async function ContactPage() {
  const { t, lang } = await getLocalizer();
  return (
    <>
      <Section className="dot-grid pb-0 sm:pb-0">
        <Container>
          <Eyebrow>{t("Contact")}</Eyebrow>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-navy sm:text-5xl">
            {t("Book a discovery call")}
          </h1>
          <p className="mt-4 max-w-xl text-muted">
            {lang === "ar"
              ? `اختر موعداً أدناه، أو راسلنا على واتساب ${site.phoneDisplay}، أو أرسل ملخصاً عبر النموذج. ستتحدث مع مهندس، ونرد خلال يوم عمل واحد.`
              : `Pick a slot below, message us on WhatsApp ${site.phoneDisplay}, or send a brief with the form. You talk to an engineer, and we reply within one business day.`}
          </p>
          <TrustPoints className="mt-6 justify-start" />
          <p className="mt-6 text-sm text-muted">
            {t(site.locations[0].address)}, {t(site.locations[0].detail)}
          </p>
        </Container>
      </Section>
      <BookingPanel />
      <LeadForm
        kind="contact"
        title="Prefer to send a brief?"
        intro="A short note is enough. We will read it and come back with a written scope."
        submitLabel="Send the brief"
        eyebrow="Send a brief"
      />
    </>
  );
}
