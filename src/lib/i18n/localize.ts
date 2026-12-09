import { REGIONS, type Lang, type Region } from "./config.ts";
import { convertUsdInText } from "./money.ts";
import { ar } from "./dictionary-ar.ts";

export type I18n = { lang: Lang; region: Region };

/** Unit phrases that follow a price: "$1,010 / month", "From $9,150". */
const PRICE_PHRASES: readonly [RegExp, string][] = [
  [/^From (?=\$)/, "ابتداءً من "],
  [/ \/ hour blended$/, " / ساعة (متوسط)"],
  [/ \/ month$/, " / شهرياً"],
  [/ \/ 3 weeks$/, " / ٣ أسابيع"],
  [/ \/ 2 weeks$/, " / أسبوعان"],
  [/ \/ hr$/, " / ساعة"],
  [/ fixed$/, " سعر ثابت"],
  [/ for 1 week$/, " لمدة أسبوع"],
];

function translate(text: string, lang: Lang): string {
  if (lang !== "ar") return text;
  const exact = ar[text];
  if (exact !== undefined) return exact;
  if (!text.includes("$")) return text;
  let out = text;
  for (const [pattern, replacement] of PRICE_PHRASES) out = out.replace(pattern, replacement);
  return out;
}

/** Translate one string, then express any USD amounts in the visitor's currency. */
export function localize(text: string, { lang, region }: I18n): string {
  return convertUsdInText(translate(text, lang), region, lang);
}

const SKIP_KEYS = new Set(["href", "slug", "id", "src", "image", "icon", "track", "kind"]);

/** Localize every string in a content object (arrays, nested objects, tuples). */
export function localizeDeep<T>(value: T, ctx: I18n): T {
  if (ctx.lang === "en" && ctx.region === "intl") return value;
  const walk = (node: unknown, key?: string): unknown => {
    if (typeof node === "string") return key && SKIP_KEYS.has(key) ? node : localize(node, ctx);
    if (Array.isArray(node)) return node.map((item) => walk(item));
    if (node && typeof node === "object") {
      return Object.fromEntries(Object.entries(node).map(([k, v]) => [k, walk(v, k)]));
    }
    return node;
  };
  return walk(value) as T;
}

export function regionLabel(region: Region, lang: Lang): string {
  return REGIONS[region][lang];
}

export function dirFor(lang: Lang): "rtl" | "ltr" {
  return lang === "ar" ? "rtl" : "ltr";
}
