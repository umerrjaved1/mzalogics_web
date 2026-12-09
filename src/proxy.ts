import { NextResponse, type NextRequest } from "next/server";
import {
  COOKIE_MAX_AGE,
  LANG_COOKIE,
  REGION_COOKIE,
  isLang,
  isRegion,
  prefersArabic,
  regionFromCountry,
} from "@/lib/i18n/config";

/**
 * Picks the visitor's language and GCC region and hands them to the page.
 *
 *  - Region (and so currency): the CDN's country header (Vercel / Cloudflare).
 *    Anything outside the GCC is "intl" (USD).
 *  - Language: the browser's first language (Accept-Language).
 *  - `?region=ae` / `?lang=ar` override both, and are remembered in a cookie so
 *    the override survives navigation. That is for ads and testing; visitors
 *    have no switcher.
 *
 * Without an override nothing is stored: every request is detected fresh, so
 * someone travelling or changing browser language is never stuck.
 */
export function proxy(request: NextRequest) {
  const { searchParams } = request.nextUrl;

  const queryLang = searchParams.get("lang");
  const queryRegion = searchParams.get("region");
  const cookieLang = request.cookies.get(LANG_COOKIE)?.value;
  const cookieRegion = request.cookies.get(REGION_COOKIE)?.value;

  const lang = isLang(queryLang)
    ? queryLang
    : isLang(cookieLang)
      ? cookieLang
      : prefersArabic(request.headers.get("accept-language"))
        ? "ar"
        : "en";

  const geoCountry = request.headers.get("x-vercel-ip-country") ?? request.headers.get("cf-ipcountry");
  const region = isRegion(queryRegion)
    ? queryRegion
    : isRegion(cookieRegion)
      ? cookieRegion
      : regionFromCountry(geoCountry);

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-mza-lang", lang);
  requestHeaders.set("x-mza-region", region);

  const response = NextResponse.next({ request: { headers: requestHeaders } });

  const cookieOptions = { maxAge: COOKIE_MAX_AGE, path: "/", sameSite: "lax" as const };
  if (isLang(queryLang) && cookieLang !== queryLang) response.cookies.set(LANG_COOKIE, queryLang, cookieOptions);
  if (isRegion(queryRegion) && cookieRegion !== queryRegion) response.cookies.set(REGION_COOKIE, queryRegion, cookieOptions);

  // The same URL now renders differently per visitor.
  response.headers.append("Vary", "Cookie, Accept-Language");
  return response;
}

export const config = {
  matcher: [
    // Pages only: skip API routes, Next internals, and anything with a file extension.
    "/((?!api|_next|opengraph-image|apple-icon|icon|manifest|sitemap|robots|.*\\..*).*)",
  ],
};
