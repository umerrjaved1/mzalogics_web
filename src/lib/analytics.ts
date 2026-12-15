/**
 * Thin GA4 wrapper. Rules:
 *  - never pass personal data (names, emails, phone numbers, free text);
 *  - parameters are short category strings only;
 *  - a no-op when GA4 is not configured, so nothing breaks in development.
 *
 * Events are NOT to be marked as conversions in GA4 until each has been
 * tested in DebugView (see docs/ANALYTICS_EVENTS.md).
 */
export type AnalyticsEvent =
  | "lead_form_started"
  | "lead_form_submitted"
  | "whatsapp_clicked"
  | "email_clicked"
  | "phone_clicked"
  | "booking_started"
  | "booking_completed"
  | "pricing_viewed"
  | "case_study_viewed"
  | "prototype_offer_clicked"
  | "solution_viewed"
  | "work_project_clicked"
  | "play_store_clicked"
  | "social_clicked"
  | "hero_slide_selected"
  | "scroll_depth";

type Params = Record<string, string | number | boolean>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    plausible?: (name: string, options?: { props?: Params }) => void;
  }
}

export function track(event: AnalyticsEvent, params: Params = {}) {
  if (typeof window === "undefined") return;
  const page = window.location.pathname;
  window.gtag?.("event", event, { page_path: page, ...params });
  window.plausible?.(event, { props: { page_path: page, ...params } });
}
