/**
 * Language + GCC region configuration. Pure data, safe on server and client.
 *
 * Language and region are independent: a visitor in Riyadh can read English
 * and still see riyal prices. Both are detected automatically (see proxy.ts);
 * there is no visitor-facing switcher.
 */
export type Lang = "en" | "ar";
export type RegionCode = "ae" | "sa" | "qa" | "kw" | "bh" | "om";
/** "intl" = everyone outside the GCC: English, USD. */
export type Region = RegionCode | "intl";
export type CurrencyCode = "USD" | "AED" | "SAR" | "QAR" | "KWD" | "BHD" | "OMR";

/**
 * Only set when a link carries an explicit `?lang=` / `?region=` override
 * (for ads and testing). Normal visitors are detected on every request.
 * The names differ from the old auto-saved cookies on purpose, so a choice
 * remembered before detection became automatic can't pin anyone to a language.
 */
export const LANG_COOKIE = "mza_lang_override";
export const REGION_COOKIE = "mza_region_override";
export const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export const LANGS: readonly Lang[] = ["en", "ar"];

export type CurrencyInfo = {
  code: CurrencyCode;
  /** Units per 1 USD. AED, SAR, QAR, BHD and OMR are pegged; KWD tracks a basket (approximate). */
  perUsd: number;
  decimals: 0 | 3;
  symbolAr: string;
};

export const CURRENCIES: Record<CurrencyCode, CurrencyInfo> = {
  USD: { code: "USD", perUsd: 1, decimals: 0, symbolAr: "$" },
  AED: { code: "AED", perUsd: 3.6725, decimals: 0, symbolAr: "د.إ" },
  SAR: { code: "SAR", perUsd: 3.75, decimals: 0, symbolAr: "ر.س" },
  QAR: { code: "QAR", perUsd: 3.64, decimals: 0, symbolAr: "ر.ق" },
  KWD: { code: "KWD", perUsd: 0.307, decimals: 3, symbolAr: "د.ك" },
  BHD: { code: "BHD", perUsd: 0.376, decimals: 3, symbolAr: "د.ب" },
  OMR: { code: "OMR", perUsd: 0.3845, decimals: 3, symbolAr: "ر.ع" },
};

export type RegionInfo = {
  code: Region;
  currency: CurrencyCode;
  en: string;
  ar: string;
  flag: string;
};

export const REGIONS: Record<Region, RegionInfo> = {
  intl: { code: "intl", currency: "USD", en: "International", ar: "دولي", flag: "🌐" },
  ae: { code: "ae", currency: "AED", en: "United Arab Emirates", ar: "الإمارات العربية المتحدة", flag: "🇦🇪" },
  sa: { code: "sa", currency: "SAR", en: "Saudi Arabia", ar: "المملكة العربية السعودية", flag: "🇸🇦" },
  qa: { code: "qa", currency: "QAR", en: "Qatar", ar: "قطر", flag: "🇶🇦" },
  kw: { code: "kw", currency: "KWD", en: "Kuwait", ar: "الكويت", flag: "🇰🇼" },
  bh: { code: "bh", currency: "BHD", en: "Bahrain", ar: "البحرين", flag: "🇧🇭" },
  om: { code: "om", currency: "OMR", en: "Oman", ar: "عُمان", flag: "🇴🇲" },
};

export const REGION_ORDER: readonly Region[] = ["intl", "ae", "sa", "qa", "kw", "bh", "om"];

export function isLang(value: unknown): value is Lang {
  return value === "en" || value === "ar";
}

export function isRegion(value: unknown): value is Region {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(REGIONS, value);
}

/** ISO-3166 alpha-2 (from a CDN geo header) to one of our regions. */
export function regionFromCountry(country: string | null | undefined): Region {
  const code = (country ?? "").trim().toLowerCase();
  return isRegion(code) && code !== "intl" ? code : "intl";
}

/** True when the first language the browser asks for is Arabic. */
export function prefersArabic(acceptLanguage: string | null | undefined): boolean {
  const first = (acceptLanguage ?? "").split(",")[0]?.trim().toLowerCase() ?? "";
  return first === "ar" || first.startsWith("ar-");
}
