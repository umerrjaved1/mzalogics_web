import { cookies, headers } from "next/headers";
import { LANG_COOKIE, REGION_COOKIE, isLang, isRegion, type Lang, type Region } from "./config";
import { localize, localizeDeep, type I18n } from "./localize";

/**
 * The visitor's language and region. The proxy writes both onto the request
 * (so the very first visit is already right) and into cookies (so it sticks).
 * Reading them opts the page into per-request rendering, which is what makes
 * localized prices and Arabic possible without duplicating every route.
 */
export async function getI18n(): Promise<I18n> {
  const [h, c] = await Promise.all([headers(), cookies()]);
  const langRaw = h.get("x-mza-lang") ?? c.get(LANG_COOKIE)?.value;
  const regionRaw = h.get("x-mza-region") ?? c.get(REGION_COOKIE)?.value;
  const lang: Lang = isLang(langRaw) ? langRaw : "en";
  const region: Region = isRegion(regionRaw) ? regionRaw : "intl";
  return { lang, region };
}

/** Server-side helpers bound to the current visitor. */
export async function getLocalizer() {
  const ctx = await getI18n();
  return {
    ...ctx,
    t: (text: string) => localize(text, ctx),
    deep: <T,>(value: T) => localizeDeep(value, ctx),
  };
}
