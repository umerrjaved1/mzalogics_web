"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { track } from "@/lib/analytics";
import { startFirebaseAnalytics } from "@/lib/firebase";

const PLAUSIBLE = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
const CALENDAR = process.env.NEXT_PUBLIC_CALENDAR_URL ?? "";

/**
 * Starts Firebase Analytics (GA4 property G-F5G3VFCE26), loads Plausible
 * when configured, and tracks site-wide with one delegated click listener, so
 * no link needs its own handler: contact clicks (WhatsApp, email, phone),
 * bookings, Google Play and social links, project links and scroll depth.
 * Parameters never include an address or number, only short category strings
 * or public slugs.
 */
export function Analytics() {
  useEffect(() => {
    startFirebaseAnalytics().catch(() => {});
  }, []);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) track("whatsapp_clicked");
      else if (href.startsWith("mailto:")) track("email_clicked");
      else if (href.startsWith("tel:")) track("phone_clicked");
      else if (href.includes("plan=scope-sprint") || link.getAttribute("data-track") === "prototype_offer")
        track("prototype_offer_clicked");
      else if (href.endsWith("#book-call") || (CALENDAR && href.startsWith(CALENDAR))) track("booking_started");
      else if (/^https?:\/\/play\.google\.com\//.test(href)) {
        // The app's public package id, e.g. com.snaptune.ai.photoeditor.collagemaker.
        const id = href.match(/[?&]id=([\w.]+)/)?.[1];
        track("play_store_clicked", id ? { item: id } : {});
      } else if (/^https?:\/\/(www\.)?(linkedin|facebook|instagram|twitter|x|youtube|github|tiktok)\.com\//.test(href)) {
        const platform = href.match(/^https?:\/\/(?:www\.)?([a-z]+)\./)?.[1] ?? "other";
        track("social_clicked", { platform });
      } else {
        const project = href.match(/^\/work\/([a-z0-9-]+)\/?$/)?.[1];
        if (project) track("work_project_clicked", { item: project });
      }
    }
    // Calendly posts this message from its embed when a booking is made.
    // Other schedulers need their own hook; until then booking_completed stays silent.
    function onMessage(event: MessageEvent) {
      let host = "";
      try {
        host = new URL(event.origin).hostname;
      } catch {
        return;
      }
      if (!/(^|\.)calendly\.com$/.test(host)) return;
      const data = event.data as { event?: string } | null;
      if (data?.event === "calendly.event_scheduled") track("booking_completed");
    }
    document.addEventListener("click", onClick);
    window.addEventListener("message", onMessage);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("message", onMessage);
    };
  }, []);

  // Scroll depth: once at 50% and once at 90% per page. The layout stays
  // mounted across navigations, so this restarts whenever the path changes.
  const pathname = usePathname();
  useEffect(() => {
    const reached = new Set<number>();
    function onScroll() {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable < 200) return;
      const percent = ((window.scrollY || doc.scrollTop) / scrollable) * 100;
      for (const mark of [50, 90]) {
        if (percent >= mark && !reached.has(mark)) {
          reached.add(mark);
          track("scroll_depth", { percent: mark });
        }
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return (
    <>
      {/* GA4 comes from Firebase Analytics (it loads gtag.js itself), so no separate tag here. */}
      {PLAUSIBLE ? (
        <Script defer data-domain={PLAUSIBLE} src="https://plausible.io/js/script.js" strategy="afterInteractive" />
      ) : null}
    </>
  );
}
