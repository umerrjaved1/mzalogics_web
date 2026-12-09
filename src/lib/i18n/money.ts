import { CURRENCIES, REGIONS, type Lang, type Region } from "./config.ts";

/** Round to a figure that reads like a price, not a conversion. */
function roundNice(value: number, decimals: 0 | 3): number {
  if (decimals === 3) {
    // Dinar-type currencies: 100+ to the nearest 5, below that to 0.5.
    if (value >= 100) return Math.round(value / 5) * 5;
    if (value >= 10) return Math.round(value);
    return Math.round(value * 2) / 2;
  }
  if (value >= 10000) return Math.round(value / 50) * 50;
  if (value >= 1000) return Math.round(value / 10) * 10;
  if (value >= 100) return Math.round(value / 5) * 5;
  return Math.round(value);
}

function formatNumber(value: number): string {
  // Latin digits in both languages: the Gulf business convention.
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 }).format(value);
}

/** One USD amount in the region's currency, e.g. "AED 3,450" / "3,450 د.إ". */
export function formatUsd(usd: number, region: Region, lang: Lang): string {
  const info = CURRENCIES[REGIONS[region].currency];
  if (info.code === "USD") return `$${formatNumber(usd)}`;
  const amount = formatNumber(roundNice(usd * info.perUsd, info.decimals));
  return lang === "ar" ? `${amount} ${info.symbolAr}` : `${info.code} ${amount}`;
}

// Thousands groups only ("1,420"), so a comma that merely follows a price stays in the text.
const USD_AMOUNT = /\$\s?(\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?)/g;

/**
 * Rewrite every "$1,234" in a string into the visitor's currency. Everything
 * else in the string is left alone, so ranges ("$12 – $17"), "From $940" and
 * "$1,010 / month" all keep their shape.
 */
export function convertUsdInText(text: string, region: Region, lang: Lang): string {
  if (region === "intl") return text;
  return text.replace(USD_AMOUNT, (_match, digits: string) =>
    formatUsd(Number(digits.replace(/,/g, "")), region, lang),
  );
}
