"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  ChevronDown,
  FileText,
  LayoutDashboard,
  LifeBuoy,
  PenTool,
  Rocket,
  ServerCog,
  Smartphone,
  Sparkles,
  Tag,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { nav, type NavItem } from "@/lib/site";
import { bookingHref } from "@/lib/booking";
import { promo, isPromoActive } from "@/content/promo";
import { cn } from "@/lib/cn";
import { useNavSurface } from "@/lib/use-nav-surface";
import { useI18n } from "@/lib/i18n/client";

/** Never resubscribes — the snapshot only has to differ between server and client. */
const neverChanges = () => () => {};

export function Header() {
  const { t } = useI18n();
  const pathname = usePathname() ?? "";
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null);
  const { surface, elevated } = useNavSurface();
  const dark = surface === "dark";
  const promoLive = isPromoActive();

  const ready = useSyncExternalStore(
    neverChanges,
    () => true,
    () => false,
  );

  const [menuPathname, setMenuPathname] = useState(pathname);

  // Close every menu when the route changes. Done while rendering, so the new
  // page never paints with the old menu still open.
  if (pathname !== menuPathname) {
    setMenuPathname(pathname);
    setOpen(false);
    setOpenMenu(null);
    setMobileSubmenu(null);
  }

  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const hoverTimer = useRef<number | undefined>(undefined);

  const closeDropdown = useCallback(() => {
    window.clearTimeout(hoverTimer.current);
    setOpenMenu(null);
  }, []);

  /** A short grace period so the pointer can cross the gap to the panel. */
  const scheduleClose = useCallback(() => {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setOpenMenu(null), 140);
  }, []);

  const cancelClose = useCallback(() => {
    window.clearTimeout(hoverTimer.current);
  }, []);

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  // Dismiss menus the way every other menu on the web does.
  useEffect(() => {
    if (!open && !openMenu) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (openMenu) {
        const trigger = triggerRefs.current[openMenu];
        closeDropdown();
        trigger?.focus();
        return;
      }
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current?.contains(event.target as Node)) return;
      setOpen(false);
      closeDropdown();
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open, openMenu, closeDropdown]);

  const activeHref = nav.reduce<string | null>((best, item) => {
    const matches = pathname === item.href || pathname.startsWith(`${item.href}/`);
    if (!matches) return best;
    return best === null || item.href.length > best.length ? item.href : best;
  }, null);

  const itemClass = (active: boolean) =>
    cn(
      "relative inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[13.5px] font-semibold transition-all duration-200 xl:px-3.5 xl:text-[14px]",
      dark
        ? active
          ? "bg-white text-navy shadow-sm"
          : "text-white/75 hover:bg-white/10 hover:text-white"
        : active
          ? "bg-navy text-white shadow-sm"
          : "text-navy/70 hover:bg-black/5 hover:text-navy",
    );

  return (
    <header ref={headerRef} className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={cn(
          "pointer-events-auto relative mx-auto max-w-[1240px] rounded-[28px] border px-3.5 py-2.5 shadow-xl backdrop-blur-2xl transition-all duration-300 sm:rounded-[28px] sm:px-5 sm:py-2.5",
          dark
            ? "border-white/15 bg-navy/85 text-white shadow-black/40"
            : elevated
              ? "border-black/10 bg-white/90 text-navy shadow-[0_12px_36px_rgba(9,6,26,0.08)]"
              : "border-black/6 bg-white/80 text-navy shadow-[0_6px_24px_rgba(9,6,26,0.03)]",
        )}
      >
        <div className="grid grid-cols-[1fr_auto] items-center gap-3 lg:grid-cols-[auto_1fr_auto]">
          <div className="flex items-center gap-3 justify-self-start pl-1">
            <Link href="/" aria-label={t("MZA Logics home")}>
              <Logo invert={dark} />
            </Link>
          </div>

          <nav
            className={cn(
              "hidden items-center gap-1 justify-self-center rounded-full p-1 lg:flex",
              dark ? "bg-white/10" : "bg-black/[0.04]",
            )}
            aria-label="Primary"
          >
            {nav.map((item) => {
              const active = ready && item.href === activeHref;
              if (!item.children) {
                return (
                  <Link key={item.href} href={item.href} className={itemClass(active)}>
                    {t(item.label)}
                  </Link>
                );
              }
              return (
                <div
                  key={item.href}
                  onMouseEnter={() => {
                    cancelClose();
                    setOpenMenu(item.href);
                  }}
                  onMouseLeave={scheduleClose}
                >
                  <button
                    type="button"
                    ref={(node) => {
                      triggerRefs.current[item.href] = node;
                    }}
                    aria-expanded={openMenu === item.href}
                    aria-haspopup="true"
                    aria-controls={`menu-${item.label.toLowerCase()}`}
                    onClick={() => setOpenMenu((current) => (current === item.href ? null : item.href))}
                    className={itemClass(active)}
                  >
                    {t(item.label)}
                    <ChevronDown
                      size={13}
                      aria-hidden
                      className={cn("transition-transform", openMenu === item.href && "rotate-180")}
                    />
                  </button>
                  {openMenu === item.href ? <MegaMenu item={item} onNavigate={closeDropdown} promoLive={promoLive} /> : null}
                </div>
              );
            })}
          </nav>

          <div className="flex items-center justify-end gap-3">
            {promoLive ? (
              <div className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-semibold xl:flex">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span className={dark ? "text-white/80" : "text-navy/80"}>{t(promo.navLabel)}</span>
              </div>
            ) : null}

            <Link
              href={bookingHref}
              className={cn(
                "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-bold shadow-sm transition-all duration-200 hover:scale-[1.02] sm:px-5 sm:text-[13.5px]",
                dark
                  ? "bg-accent-2 text-navy shadow-accent-2/20 hover:bg-emerald-300"
                  : "bg-navy text-white shadow-navy/20 hover:bg-navy-light",
              )}
            >
              <span className="sm:hidden">{t("Book")}</span>
              <span className="hidden sm:inline">{t("Book a Call")}</span>
              <ArrowUpRight size={14} aria-hidden />
            </Link>

            <button
              type="button"
              ref={toggleRef}
              className={cn(
                "grid h-10 w-10 place-items-center rounded-full lg:hidden",
                dark ? "bg-white/10 text-white" : "bg-black/5 text-navy",
              )}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t("Close menu") : t("Open menu")}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open ? (
          <div
            id="mobile-menu"
            className="mt-3 max-h-[calc(100dvh-8rem)] overflow-y-auto border-t border-current/10 px-2 py-4 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {nav.map((item) =>
                item.children ? (
                  <div key={item.href}>
                    <div className="flex items-center gap-1">
                      <Link
                        href={item.href}
                        className={cn(
                          "flex-1 rounded-xl px-3.5 py-2 text-sm font-semibold transition",
                          dark ? "text-white hover:bg-white/10" : "text-navy hover:bg-black/5",
                        )}
                        onClick={() => setOpen(false)}
                      >
                        {t(item.label)}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={mobileSubmenu === item.href}
                        aria-label={`${mobileSubmenu === item.href ? "Collapse" : "Expand"} ${t(item.label)}`}
                        onClick={() =>
                          setMobileSubmenu((current) => (current === item.href ? null : item.href))
                        }
                        className={cn(
                          "grid h-9 w-9 shrink-0 place-items-center rounded-xl",
                          dark ? "bg-white/10 text-white" : "bg-black/5 text-navy",
                        )}
                      >
                        <ChevronDown
                          size={16}
                          aria-hidden
                          className={cn("transition-transform", mobileSubmenu === item.href && "rotate-180")}
                        />
                      </button>
                    </div>
                    {mobileSubmenu === item.href ? (
                      <ul className="mt-1 mb-2 ml-3 space-y-0.5 border-l border-current/10 pl-3">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={() => setOpen(false)}
                              className={cn(
                                "block rounded-lg px-3 py-2 text-sm transition",
                                dark ? "text-white/80 hover:bg-white/10" : "text-navy/80 hover:bg-black/5",
                              )}
                            >
                              {t(child.label)}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "rounded-xl px-3.5 py-2 text-sm font-semibold transition",
                      dark ? "text-white hover:bg-white/10" : "text-navy hover:bg-black/5",
                    )}
                    onClick={() => setOpen(false)}
                  >
                    {t(item.label)}
                  </Link>
                ),
              )}
            </div>
            <Link
              href={bookingHref}
              className={cn(
                "mt-3 block rounded-full px-4 py-2.5 text-center text-sm font-bold shadow-md",
                dark ? "bg-accent-2 text-navy" : "bg-navy text-white",
              )}
              onClick={() => setOpen(false)}
            >
              {t("Book a Discovery Call")}
            </Link>
          </div>
        ) : null}
      </div>
    </header>
  );
}

/** Icon and accent colour per menu entry, keyed by destination. */
const menuIcons: Record<string, { icon: LucideIcon; tone: string }> = {
  "/solutions/app-development": { icon: Smartphone, tone: "from-sky-500/15 to-sky-500/5 text-sky-700" },
  "/solutions/web-platforms": { icon: LayoutDashboard, tone: "from-indigo-500/15 to-indigo-500/5 text-indigo-700" },
  "/solutions/ai-development": { icon: Sparkles, tone: "from-violet-500/15 to-violet-500/5 text-violet-700" },
  "/solutions/product-design": { icon: PenTool, tone: "from-rose-500/15 to-rose-500/5 text-rose-700" },
  "/solutions/mvp-prototyping": { icon: Rocket, tone: "from-amber-500/20 to-amber-500/5 text-amber-700" },
  "/solutions/cloud": { icon: ServerCog, tone: "from-emerald-500/15 to-emerald-500/5 text-emerald-700" },
  "/solutions/cms": { icon: FileText, tone: "from-teal-500/15 to-teal-500/5 text-teal-700" },
  "/talent": { icon: Users, tone: "" },
  "/rescue": { icon: LifeBuoy, tone: "" },
};
/** Entries that are ways of working with us, not things we build. */
const engagementHrefs = new Set(["/talent", "/rescue"]);

function MenuIcon({ href, light = false }: { href: string; light?: boolean }) {
  const entry = menuIcons[href];
  if (!entry) return null;
  const Icon = entry.icon;
  return (
    <span
      aria-hidden
      className={cn(
        "grid h-10 w-10 shrink-0 place-items-center rounded-xl transition duration-300 group-hover:scale-105",
        light ? "bg-white/10 text-white" : cn("bg-gradient-to-br", entry.tone),
      )}
    >
      <Icon size={19} strokeWidth={1.9} />
    </span>
  );
}

/** The right-hand panel: real shipped work, the live offer, and a way to book. */
function MenuFeature({ promoLive, onNavigate }: { promoLive: boolean; onNavigate: () => void }) {
  const { t } = useI18n();
  return (
    <aside className="flex w-[272px] shrink-0 flex-col gap-3 rounded-[22px] bg-gradient-to-b from-[#eef2ff] via-paper to-[#e9fbf4] p-3">
      <Link
        href="/work"
        onClick={onNavigate}
        className="group relative block overflow-hidden rounded-2xl bg-navy shadow-sm"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- same plain-img convention as the rest of the site */}
        <img
          src="/media/menu/featured-flight-tracker.jpg"
          alt=""
          width={560}
          height={350}
          decoding="async"
          className="aspect-[16/10] w-full object-cover object-top"
        />
        <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wide text-navy shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />
          {t("Live on Google Play")}
        </span>
      </Link>

      <div className="px-1">
        <p className="text-[14px] font-bold leading-snug text-navy">{t("See what we have shipped")}</p>
        <p className="mt-1 text-xs leading-snug text-muted">{t("Real apps and client sites you can open and review.")}</p>
        <Link
          href="/work"
          onClick={onNavigate}
          className="group/link mt-2 inline-flex items-center gap-1 text-[13px] font-bold text-navy underline-offset-4 hover:underline"
        >
          {t("Explore Our Work")}
          <ArrowRight size={14} aria-hidden className="transition-transform group-hover/link:translate-x-0.5" />
        </Link>
      </div>

      {promoLive ? (
        <Link
          href="/pricing"
          onClick={onNavigate}
          className="flex items-center gap-2.5 rounded-2xl border border-emerald-600/20 bg-white/80 px-3 py-2.5 transition hover:border-emerald-600/40 hover:bg-white"
        >
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-500/15 text-emerald-700">
            <Tag size={15} aria-hidden />
          </span>
          <span className="min-w-0">
            <span className="block text-[13px] font-bold text-navy">{t(promo.navLabel)}</span>
            <span className="block text-[11.5px] leading-tight text-muted">{t(promo.endsLabel)}</span>
          </span>
        </Link>
      ) : null}

      <Link
        href={bookingHref}
        onClick={onNavigate}
        className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-navy px-4 py-2.5 text-[13px] font-bold text-white shadow-md transition hover:bg-navy-2"
      >
        <CalendarCheck size={15} aria-hidden />
        {t("Book a 20-minute call")}
      </Link>
    </aside>
  );
}

function MegaMenu({
  item,
  onNavigate,
  promoLive,
}: {
  item: NavItem;
  onNavigate: () => void;
  promoLive: boolean;
}) {
  const { t } = useI18n();
  const practices = item.children?.filter((child) => !engagementHrefs.has(child.href)) ?? [];
  const engagements = item.children?.filter((child) => engagementHrefs.has(child.href)) ?? [];
  return (
    <div
      id={`menu-${item.label.toLowerCase()}`}
      // Spans the header pill (no centring transform: a half-pixel offset blurs everything inside).
      className="absolute inset-x-0 top-full z-50 pt-3"
    >
      <div className="flex gap-3 overflow-hidden rounded-[28px] border border-black/8 bg-white p-3 shadow-[0_24px_60px_rgba(9,6,26,0.16)]">
       <div className="min-w-0 flex-1">
        <p className="px-3.5 pb-1.5 pt-2 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">{t("What we build")}</p>
        <ul className="grid gap-0.5 sm:grid-cols-2">
          {practices.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                onClick={onNavigate}
                className="group flex items-center gap-3.5 rounded-2xl px-3 py-2.5 transition hover:bg-paper"
              >
                <MenuIcon href={child.href} />
                <span className="min-w-0">
                  <span className="block text-[13.5px] font-bold text-navy">{t(child.label)}</span>
                  <span className="mt-0.5 block text-xs leading-snug text-muted">{t(child.note)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {engagements.length > 0 ? (
          <>
            <p className="px-3.5 pb-1.5 pt-4 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">{t("Work with us")}</p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {engagements.map((child) => (
                <li key={child.href}>
                  <Link
                    href={child.href}
                    onClick={onNavigate}
                    className="group flex h-full items-center gap-3.5 rounded-2xl bg-navy px-3.5 py-3 text-white transition hover:bg-navy-2"
                  >
                    <MenuIcon href={child.href} light />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[13.5px] font-bold">{t(child.label)}</span>
                      <span className="mt-0.5 block text-xs leading-snug text-white/65">{t(child.note)}</span>
                    </span>
                    <ArrowUpRight size={15} aria-hidden className="shrink-0 text-white/50 transition group-hover:text-white" />
                  </Link>
                </li>
              ))}
            </ul>
          </>
        ) : null}

        <Link
          href={item.href}
          onClick={onNavigate}
          className="mt-2 flex items-center justify-between rounded-2xl bg-paper px-4 py-3 text-[13.5px] font-bold text-navy transition hover:bg-black/5"
        >
          {t("All solutions")}
          <ArrowUpRight size={15} aria-hidden />
        </Link>
       </div>
       <MenuFeature promoLive={promoLive} onNavigate={onNavigate} />
      </div>
    </div>
  );
}
