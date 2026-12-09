import type { Metadata } from "next";
import { Container, Section } from "@/components/ui/Container";
import { site } from "@/lib/site";
import { getLocalizer } from "@/lib/i18n/server";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Website terms for ${site.name}. Paid work is governed by a signed statement of work.`,
  alternates: { canonical: "/terms" },
};

export default async function TermsPage() {
  const { t } = await getLocalizer();
  return (
    <Section>
      <Container className="max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight text-navy">{t("Terms of Use")}</h1>
        <p className="mt-3 text-sm text-muted">{t("Last updated 12 September 2026.")}</p>

        <div className="mt-8 space-y-6 text-sm leading-7 text-muted">
          <section>
            <h2 className="text-lg font-bold text-navy">{t("The website")}</h2>
            <p className="mt-2">
              {t("This site is provided by {name} for information. Content may change without notice. Case studies may be anonymized. Metrics describe that engagement and are not a guarantee of the same result on your project.").replace("{name}", site.name)}
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-navy">{t("Pricing on this site")}</h2>
            <p className="mt-2">
              {t("Published prices are indicative starting points in USD. A binding price exists only in a signed statement of work after discovery. Third-party licences, cloud spend, and taxes are extra unless the statement of work says otherwise.")}
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-navy">{t("Enquiries")}</h2>
            <p className="mt-2">
              {t("Sending a form or WhatsApp message is not a contract. We will reply using the contact details you provide. Do not send confidential production systems through the public form until we have agreed an NDA or engagement letter.")}
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-navy">{t("Engagements")}</h2>
            <p className="mt-2">
              {t("Delivery, IP, confidentiality, and payment are governed by a master services agreement and statement of work — not by these website terms. If those documents conflict with this page, the signed documents win.")}
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-navy">{t("Acceptable use")}</h2>
            <p className="mt-2">{t("Do not abuse the forms, scrape the site in a way that degrades service, or misrepresent your identity when requesting a quote.")}</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-navy">{t("Contact")}</h2>
            <p className="mt-2">
              {t("Questions:")}{" "}
              <a className="font-medium text-navy underline" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              .
            </p>
          </section>
        </div>
      </Container>
    </Section>
  );
}
