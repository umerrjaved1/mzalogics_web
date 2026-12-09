"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, useTransition } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import {
  COOKIE_MAX_AGE,
  LANG_COOKIE,
  REGIONS,
  REGION_COOKIE,
  REGION_ORDER,
  isRegion,
  type Lang,
  type Region,
} from "@/lib/i18n/config";
import { useI18n } from "@/lib/i18n/client";
import { cn } from "@/lib/cn";

function saveCookie(name: string, value: string) {
  try {
    document.cookie = `${name}=${value}; path=/; max-age=${COOKIE_MAX_AGE}; samesite=lax`;
  } catch {
    // Cookies blocked: the choice simply won't persist past this render.
  }
}

/**
 * Language (English / العربية) and GCC country. Country drives the currency
 * all prices are shown in. Both persist in cookies; the server re-renders on
 * change so every price and string updates at once.
 */
export function LocaleSwitcher({
  dark,
  compact = false,
  className,
}: {
  dark: boolean;
  /** Show only flag and currency; the full country list still opens on click. */
  compact?: boolean;
  className?: string;
}) {
  const { lang, region, t } = useI18n();
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const listId = useId();

  function setLang(next: Lang) {
    if (next === lang) return;
    saveCookie(LANG_COOKIE, next);
    startTransition(() => router.refresh());
  }

  function setRegion(next: string) {
    if (!isRegion(next) || next === region) return;
    saveCookie(REGION_COOKIE, next);
    startTransition(() => router.refresh());
  }

  const chip = dark ? "border-white/20 bg-white/10 text-white" : "border-black/10 bg-white text-navy";
  const current = REGIONS[region];

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  function openList() {
    setActive(Math.max(0, REGION_ORDER.indexOf(region)));
    setOpen(true);
  }

  function close(focusTrigger: boolean) {
    setOpen(false);
    if (focusTrigger) triggerRef.current?.focus();
  }

  function choose(code: Region) {
    close(true);
    setRegion(code);
  }

  function onListKey(event: React.KeyboardEvent<HTMLUListElement>) {
    const last = REGION_ORDER.length - 1;
    if (event.key === "ArrowDown") setActive((i) => (i >= last ? 0 : i + 1));
    else if (event.key === "ArrowUp") setActive((i) => (i <= 0 ? last : i - 1));
    else if (event.key === "Home") setActive(0);
    else if (event.key === "End") setActive(last);
    else if (event.key === "Enter" || event.key === " ") choose(REGION_ORDER[active]);
    else if (event.key === "Escape") close(true);
    else if (event.key === "Tab") close(false);
    else return;
    event.preventDefault();
  }

  // Focus the list when it opens; close on any click outside.
  useEffect(() => {
    if (!open) return;
    listRef.current?.focus();
    function onPointer(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  return (
    <div className={cn("flex items-center gap-1.5", pending && "opacity-70", className)}>
      <button
        type="button"
        onClick={() => setLang(lang === "ar" ? "en" : "ar")}
        lang={lang === "ar" ? "en" : "ar"}
        aria-label={lang === "ar" ? "Switch to English" : "التبديل إلى العربية"}
        className={cn(
          "inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-[13px] font-bold transition hover:opacity-80",
          chip,
        )}
      >
        <Globe size={14} aria-hidden />
        {lang === "ar" ? "EN" : "عربي"}
      </button>

      <div ref={rootRef} className={cn("relative shrink-0", !compact && open && "basis-full")}>
        <button
          ref={triggerRef}
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          aria-label={`${t("Country and currency")}: ${current[lang]} · ${current.currency}`}
          onClick={() => (open ? setOpen(false) : openList())}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault();
              openList();
            }
          }}
          className={cn(
            "inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 text-[13px] font-semibold outline-none transition hover:opacity-80 focus-visible:ring-2 focus-visible:ring-accent-2",
            chip,
          )}
        >
          <RegionBadge code={region} dark={dark} />
          {compact ? null : <span className="max-w-[8rem] truncate">{current[lang]}</span>}
          <span className={compact ? undefined : "opacity-60"}>{current.currency}</span>
          <ChevronDown size={13} aria-hidden className={cn("transition-transform", open && "rotate-180")} />
        </button>

        {open ? (
          <ul
            id={listId}
            role="listbox"
            aria-label={t("Country and currency")}
            aria-activedescendant={`${listId}-${REGION_ORDER[active]}`}
            tabIndex={-1}
            ref={listRef}
            onKeyDown={onListKey}
            className={cn(
              "mt-2 overflow-hidden rounded-2xl border border-black/10 bg-white p-1.5 text-navy outline-none",
              // Header: a floating panel. Mobile menu: opens inline so the menu's
              // own scroll area never clips it.
              compact
                ? "absolute end-0 top-full z-[60] w-[18.5rem] max-w-[calc(100vw-2rem)] shadow-[0_18px_40px_-12px_rgba(9,6,26,0.25)]"
                : "w-full",
            )}
          >
            {REGION_ORDER.map((code, index) => {
              const info = REGIONS[code];
              const selected = code === region;
              return (
                <li
                  key={code}
                  id={`${listId}-${code}`}
                  role="option"
                  aria-selected={selected}
                  onMouseEnter={() => setActive(index)}
                  onClick={() => choose(code)}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-xl px-2.5 py-2 text-sm",
                    index === active && "bg-navy/[0.06]",
                    selected && "font-semibold",
                  )}
                >
                  <RegionBadge code={code} dark={false} />
                  <span className="min-w-0 flex-1 truncate">{info[lang]}</span>
                  <span className="text-xs font-semibold text-muted">{info.currency}</span>
                  <Check size={14} aria-hidden className={cn("shrink-0 text-emerald-600", !selected && "invisible")} />
                </li>
              );
            })}
          </ul>
        ) : null}
      </div>
    </div>
  );
}

/** Two-letter country badge (a globe for International). Emoji flags render
 *  as bare letters on Windows, so the badge is the same everywhere. */
function RegionBadge({ code, dark }: { code: Region; dark: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid h-5 min-w-5 shrink-0 place-items-center rounded-full px-1 text-[9px] font-bold uppercase leading-none tracking-wide",
        dark ? "bg-white/15 text-white" : "bg-navy/[0.07] text-navy",
      )}
    >
      {code === "intl" ? <Globe size={11} /> : code}
    </span>
  );
}
