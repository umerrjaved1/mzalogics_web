import type { MouseEvent } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "dark";
  className?: string;
  type?: "button" | "submit";
  onClick?: (event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  disabled?: boolean;
  "aria-label"?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  type = "button",
  onClick,
  disabled,
  "aria-label": ariaLabel,
}: ButtonProps) {
  const styles = cn(
    "group/btn inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full text-[15px] font-semibold transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy",
    // Primary is symmetrical by default; with an ArrowDisc inside it tucks the disc into the right edge.
    variant === "primary" &&
      "bg-navy px-6 py-2.5 text-white shadow-[0_8px_20px_-8px_rgba(9,6,26,0.55)] hover:-translate-y-0.5 hover:bg-navy-2 hover:shadow-[0_12px_26px_-8px_rgba(9,6,26,0.6)] has-[[data-disc]]:py-1.5 has-[[data-disc]]:pl-5 has-[[data-disc]]:pr-1.5",
    variant === "dark" && "bg-navy px-6 py-2.5 text-white hover:-translate-y-0.5 hover:bg-navy-2",
    variant === "secondary" &&
      "border border-navy/15 bg-white px-6 py-2.5 text-navy shadow-sm hover:-translate-y-0.5 hover:border-navy/35 hover:shadow-md",
    variant === "ghost" && "px-4 py-2 text-navy hover:bg-white/60",
    disabled && "pointer-events-none opacity-60",
    className,
  );

  if (href) {
    const external = /^(https?:|mailto:|tel:)/.test(href);
    if (external) {
      return (
        <a href={href} className={styles} aria-label={ariaLabel} onClick={onClick} target="_blank" rel="noreferrer">
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={styles} aria-label={ariaLabel} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={styles} aria-label={ariaLabel}>
      {children}
    </button>
  );
}

export function ArrowDisc() {
  return (
    <span data-disc className="grid h-8 w-8 place-items-center rounded-full bg-white text-navy transition-transform duration-200 group-hover/btn:translate-x-0.5">
      <svg viewBox="0 0 16 16" className="arrow-onward h-3.5 w-3.5" fill="none" aria-hidden>
        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
