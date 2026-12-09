"use client";

import Script from "next/script";
import { useEffect } from "react";
import { track } from "@/lib/analytics";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const PLAUSIBLE = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
const CALENDAR = process.env.NEXT_PUBLIC_CALENDAR_URL ?? "";

/**
 * Loads GA4 (NEXT_PUBLIC_GA_ID) and/or Plausible only when configured, and
 * tracks outbound contact clicks (WhatsApp, email, phone) site-wide with one
 * delegated listener, so no link needs its own handler. Parameters never
 * include the address or number itself.
 */
export function Analytics() {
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

  return (
    <>
      {GA_ID ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
          </Script>
        </>
      ) : null}
      {PLAUSIBLE ? (
        <Script defer data-domain={PLAUSIBLE} src="https://plausible.io/js/script.js" strategy="afterInteractive" />
      ) : null}
    </>
  );
}
