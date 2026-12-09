import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Solutions } from "@/components/home/Solutions";
import { IndustryStrip } from "@/components/home/IndustryStrip";
import { WorkProof } from "@/components/home/WorkProof";
import { Testimonials } from "@/components/home/Testimonials";
import { LeadForm } from "@/components/LeadForm";
import { DealStrip } from "@/components/conversion/DealStrip";
import { JsonLd } from "@/components/JsonLd";
import { localBusinessJsonLd, organizationJsonLd, websiteJsonLd } from "@/lib/jsonld";
import { showUnattributedTestimonials, testimonials } from "@/content/testimonials";
import { TeamStrip } from "@/components/home/TeamStrip";
import { FounderNote } from "@/components/home/FounderNote";
import { team } from "@/content/team";
import { testimonialPhotos } from "@/lib/media";
import { site } from "@/lib/site";
import { getI18n, getLocalizer } from "@/lib/i18n/server";
import { localize } from "@/lib/i18n/localize";

/** The person a homepage enquiry actually lands with. */
const founder = team.find((member) => member.slug === "umer-javed") ?? team[0];

export async function generateMetadata(): Promise<Metadata> {
  const ctx = await getI18n();
  const t = (text: string) => localize(text, ctx);
  return {
  title: t("MZA Logics | Software Engineering & AI Product Development"),
  description: t(
    "Software engineering and AI product partner for international businesses: mobile apps, web platforms, SaaS and AI automation, with written scope and milestones.",
  ),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "MZA Logics | Software Engineering & AI Product Development",
    description:
      "Software engineering and AI product partner for international businesses: mobile apps, web platforms, SaaS and AI automation, with written scope and milestones.",
    url: site.url,
    siteName: site.name,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "MZA Logics — mobile apps, web platforms, and AI features",
      },
    ],
    type: "website",
    locale: ctx.lang === "ar" ? "ar_AR" : "en_US",
  },
  };
}

export default async function Home() {
  const { lang } = await getLocalizer();
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={websiteJsonLd()} />
      <JsonLd data={localBusinessJsonLd()} />
      {/* What we do → who we do it for → proof → what others say → book.
          How we build lives on /solutions#how-we-build: it is a procurement
          detail, not a homepage message. */}
      <Hero />
      <Solutions />
      <IndustryStrip />
      <WorkProof />
      {site.showTeam && <TeamStrip />}
      {showUnattributedTestimonials || testimonials.some((item) => item.attributed) ? (
        <Testimonials
          photos={testimonialPhotos(
            testimonials.flatMap((item) => (item.attributed ? [item.attributed.slug] : [])),
          )}
        />
      ) : null}
      <DealStrip />
      {/* Who the enquiry lands with, then the form. They used to share one
          section, which shrank the founder to a thumbnail beside the form. */}
      <FounderNote founder={founder} />
      {/* The form is the only close. CtaBand used to follow it asking the same
          thing in different words, so the page ended three times. */}
      <LeadForm
        kind="contact"
        title="Get a written scope"
        intro={
          lang === "ar"
            ? `أخبرنا بما تريد أن تبنيه. راسلنا على واتساب ${site.phoneDisplay} إن كان أسرع — ونرد خلال يوم عمل واحد.`
            : `Tell us what you want to build. WhatsApp ${site.phoneDisplay} if it is quicker — we reply within one business day.`
        }
        submitLabel="Send enquiry"
      />
    </>
  );
}
