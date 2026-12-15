/**
 * Client sites, best-looking first. This is an editorial call made by looking at
 * every card image side by side (strong photography and a polished, distinctive
 * page first; plain, dense or faded screenshots last). Reorder the list to
 * change it everywhere (the Work page and the home page); any site not listed
 * falls to the end.
 */
export const siteRanking = [
  "grace-bay-resorts",
  "laugh-factory",
  "glore-sense",
  "digsup",
  "real-chemistry",
  "bumayed",
  "caredox",
  "afzalmart",
  "ranoy",
  "educon-international",
  "ecommerce-data-aggregator",
  "agr-marketing-solution",
  "ic-legal",
  "eshaafi",
  "tempura-food-usa",
  "inro",
  "marqon",
  "dynamic-growth",
  "logisnext-americas",
  "unicarriers",
  "sellio",
  "voice-actor-studio",
];

export function rankSites<T extends { slug: string }>(items: T[]): T[] {
  const rank = new Map(siteRanking.map((slug, index) => [slug, index]));
  return [...items].sort(
    (a, b) => (rank.get(a.slug) ?? siteRanking.length) - (rank.get(b.slug) ?? siteRanking.length),
  );
}
