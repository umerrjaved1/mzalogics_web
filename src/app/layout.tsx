import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingSocial } from "@/components/layout/FloatingSocial";
import { LeadDock } from "@/components/conversion/LeadDock";
import { MotionProvider } from "@/components/MotionProvider";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Analytics } from "@/components/Analytics";
import { site } from "@/lib/site";
import { getI18n } from "@/lib/i18n/server";
import { I18nProvider } from "@/lib/i18n/client";
import { dirFor, localize } from "@/lib/i18n/localize";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-arabic",
  subsets: ["arabic"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Apps, Web Platforms & AI — Built in Weeks`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: "MZA Logics Engineering Team", url: site.url }],
  creator: "MZA Logics",
  publisher: "MZA Logics",
  category: "technology",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  keywords: [
    "custom software development",
    "AI software engineering",
    "Next.js development studio",
  ],
  openGraph: {
    title: `${site.name} | Apps, Web Platforms & AI — Built in Weeks`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${site.name} — mobile apps, web platforms, and AI features`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Apps, Web Platforms & AI — Built in Weeks`,
    description: site.description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport = {
  themeColor: "#09061a",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { lang, region } = await getI18n();
  return (
    <html
      lang={lang}
      dir={dirFor(lang)}
      className={`${jakarta.variable} ${plexArabic.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="site-grid min-h-full flex flex-col font-sans">
        <I18nProvider lang={lang} region={region}>
        <a href="#main" className="skip-link">
          {localize("Skip to content", { lang, region })}
        </a>
        <MotionProvider>
          <ScrollProgress />
          <Header />
          <main id="main" className="flex-1 pt-[88px]" data-nav-surface="light">
            {children}
          </main>
          <Footer />
          <FloatingSocial />
          <LeadDock />
          <Analytics />
        </MotionProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
