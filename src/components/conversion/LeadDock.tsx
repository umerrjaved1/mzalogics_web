"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { whatsappLeadHref } from "@/lib/lead-intent";
import { bookingHref } from "@/lib/booking";
import { promo, isPromoActive } from "@/content/promo";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { useI18n } from "@/lib/i18n/client";

const STORAGE_KEY = "mza-lead-dock-dismissed";

export function LeadDock() {
  const { t } = useI18n();
  const pathname = usePathname() ?? "";
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  // Pages where a floating offer would get in the way. Derived, not stored:
  // the dock is simply not rendered there.
  const suppressed =
    pathname.startsWith("/contact") || pathname.startsWith("/privacy") || pathname.startsWith("/terms");

  useEffect(() => {
    if (suppressed) return;
    if (sessionStorage.getItem(STORAGE_KEY) === "1") return;

    const reveal = () => setVisible(true);
    const onScroll = () => {
      const scrolled = window.scrollY / Math.max(document.body.scrollHeight - window.innerHeight, 1);
      if (scrolled > 0.28) reveal();
    };
    const timer = window.setTimeout(reveal, reduced ? 16000 : 8000);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mza-lead-engage", reveal);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mza-lead-engage", reveal);
    };
  }, [suppressed, reduced]);

  if (!visible || suppressed) return null;

  const active = isPromoActive();

  return (
    <div
      role="complementary"
      aria-label={t(active ? "Limited-time offer" : "Talk to an engineer")}
      className={cn("fixed bottom-6 end-6 z-40 hidden w-[320px] md:block", !reduced && "rise-in")}
    >
      <div className="rounded-2xl border border-white/10 bg-navy p-4 text-white shadow-[0_16px_40px_-12px_rgba(9,6,26,0.55)]">
        <div className="flex items-start justify-between gap-3">
          <div>
            {active ? (
              <p className="text-xs font-medium text-accent-2">
                {t(promo.discountLabel)} · {t(promo.endsLabel)}
              </p>
            ) : null}
            <p className="mt-1 text-[15px] font-semibold leading-snug">
              {active ? t("Lock the reduced rate") : t("Talk to an engineer")}
            </p>
            <p className="mt-0.5 text-sm text-white/55">{t("20-minute call. No deck required.")}</p>
          </div>
          <button
            type="button"
            className="-me-1 -mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full text-white/45 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-accent-2"
            aria-label={t("Dismiss lead offer")}
            onClick={() => {
              sessionStorage.setItem(STORAGE_KEY, "1");
              setVisible(false);
            }}
          >
            <X size={14} />
          </button>
        </div>

        <div className="mt-4 flex items-center gap-4">
          <Link
            href={bookingHref}
            className="inline-flex h-9 items-center rounded-full bg-white px-4 text-sm font-semibold text-navy transition hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-2"
          >
            {t("Book a call")}
          </Link>
          <a
            href={whatsappLeadHref()}
            className="text-sm font-medium text-white/70 underline-offset-4 transition hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-2"
          >
            {t("WhatsApp")}
          </a>
        </div>
      </div>
    </div>
  );
}
