"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { cn } from "@/lib/cn";
import { track } from "@/lib/analytics";

export type ShowcaseSlide = {
  src: string; // large image for the stage
  thumb: string; // small image for the strip
  alt: string;
  href: string;
  eyebrow: string;
  title: string;
  installs?: string; // e.g. "10M+", only for apps with a verified Play listing
};

const INTERVAL_MS = 4800;
const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribeMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * One big featured project at a time, so the artwork is actually readable,
 * with a thumbnail strip to jump between the six best. Rotates on its own,
 * pauses on hover/focus, and stays still for people who prefer reduced motion.
 */
export function HeroShowcase({ slides, className }: { slides: ShowcaseSlide[]; className?: string }) {
  const { t } = useI18n();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  // Server render assumes no motion, so the first paint is the still slide.
  const canAnimate = useSyncExternalStore(
    subscribeMotion,
    () => !window.matchMedia(REDUCED).matches,
    () => false,
  );
  const count = slides.length;
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const next = useCallback(() => setActive((i) => (i + 1) % count), [count]);

  useEffect(() => {
    if (!canAnimate || paused || count < 2) return;
    timer.current = setTimeout(next, INTERVAL_MS);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [active, canAnimate, paused, count, next]);

  if (count === 0) return null;

  return (
    <div className={cn("relative w-full", className)}>
      <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[48px] bg-[radial-gradient(ellipse_at_30%_20%,rgba(47,227,195,0.22),transparent_60%),radial-gradient(ellipse_at_80%_80%,rgba(120,90,255,0.22),transparent_60%)] blur-2xl" />

      <div
        className="relative overflow-hidden rounded-[30px] border border-white/15 bg-navy p-3 shadow-[0_30px_80px_-35px_rgba(9,6,26,0.65)] sm:p-4"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:36px_36px]" />

        <div className="relative mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-navy">
            {t("Published work")}
          </span>
          <span className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white">
            {t("Apps · Web · AI")}
          </span>
        </div>

        {/* Stage: every slide is stacked; only the active one is visible and clickable. */}
        <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] bg-gradient-to-br from-white via-white/90 to-accent-cyan/50 p-[3px] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7)]">
          <div className="relative h-full w-full overflow-hidden rounded-[19px] bg-navy">
            {slides.map((slide, i) => {
              const on = i === active;
              return (
                <Link
                  key={slide.href}
                  href={slide.href}
                  tabIndex={on ? 0 : -1}
                  aria-hidden={on ? undefined : true}
                  aria-label={`${slide.alt} — ${t("see the case study")}`}
                  className={cn(
                    "group absolute inset-0 block transition-[opacity,transform] duration-700 ease-out",
                    on ? "z-10 scale-100 opacity-100" : "pointer-events-none z-0 scale-[1.04] opacity-0",
                  )}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={slide.src}
                    alt={on ? slide.alt : ""}
                    width={1000}
                    height={563}
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-navy/85 via-navy/40 to-transparent" />
                  <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                    <span className="min-w-0">
                      <span className="mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-navy shadow-md">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan" aria-hidden="true" />
                        {t(slide.eyebrow)}
                      </span>
                      <span className="block truncate text-base font-bold text-white drop-shadow sm:text-lg">
                        {slide.title}
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-2">
                      {slide.installs ? (
                        <span className="hidden rounded-xl border border-white/20 bg-white/15 px-3 py-1.5 text-center backdrop-blur-md sm:block">
                          <span className="block text-sm font-extrabold leading-none text-white">{slide.installs}</span>
                          <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-wide text-white/80">
                            {t("Live on Google Play")}
                          </span>
                        </span>
                      ) : null}
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-navy transition-transform group-hover:scale-110">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Thumbnail strip */}
        <div className="relative mt-3 grid grid-cols-6 gap-2" role="tablist" aria-label={t("Published work")}>
          {slides.map((slide, i) => {
            const on = i === active;
            return (
              <button
                key={slide.href}
                type="button"
                role="tab"
                aria-selected={on}
                aria-label={slide.title}
                onClick={() => {
                  setActive(i);
                  track("hero_slide_selected", { item: slide.href.replace("/work/", "") });
                }}
                className={cn(
                  "relative overflow-hidden rounded-xl border bg-navy transition duration-300",
                  on ? "border-accent-cyan opacity-100 shadow-[0_0_0_2px_rgba(47,227,195,0.35)]" : "border-white/15 opacity-60 hover:opacity-100",
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={slide.thumb}
                  alt=""
                  width={240}
                  height={135}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover"
                />
                {on && canAnimate && !paused ? (
                  <span
                    key={active}
                    className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-accent-cyan"
                    style={{ animation: `heroProgress ${INTERVAL_MS}ms linear forwards` }}
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <p className="relative mt-3 text-center text-xs font-semibold text-white/80">
          {t("Fixed scope · Weekly demos · Your code + IP")}
        </p>
      </div>
    </div>
  );
}
