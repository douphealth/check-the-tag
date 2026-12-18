import { FABRIC_ARTICLES, GUIDE_ARTICLES, type Article } from "@/lib/articles";

/** Topic groups for "related guides". A guide not listed falls into "care". */
const GROUPS: Record<string, string[]> = {
  bedding: ["comforter", "pillow", "blanket", "mattress", "sleeping-bag"],
  home: ["rug", "bath-mat", "shower-curtain", "curtains", "towels", "microfiber", "dog-bed"],
  gear: ["backpack", "hat", "shoes", "bra", "tie", "leather-jacket", "down-jacket", "yoga-mat", "stuffed-animal"],
  labels: ["care-label", "symbols", "faded-black", "shrunken-sweater", "missing-care"],
};
export const guideGroup = (slug: string) =>
  Object.entries(GROUPS).find(([, keys]) => keys.some((k) => slug.includes(k)))?.[0] ?? "care";

/**
 * Six related guides: neighbours in the same topic group on both sides (wrapping round), then the nearest guides overall.
 * Taking neighbours rather than the group's first few means every guide is linked from several others.
 */
export function relatedGuides(slug: string, n = 6): Article[] {
  const out: Article[] = [];
  const add = (a?: Article) => { if (a && a.slug !== slug && !out.some((o) => o.slug === a.slug) && out.length < n) out.push(a); };
  const ring = (list: Article[]) => {
    const i = Math.max(0, list.findIndex((a) => a.slug === slug)), len = list.length;
    for (let k = 1; k < len && out.length < n; k++) add(list[(((i + (k % 2 ? (k + 1) / 2 : -k / 2)) % len) + len) % len]);
  };
  ring(GUIDE_ARTICLES.filter((a) => guideGroup(a.slug) === guideGroup(slug)));
  if (out.length < n) ring(GUIDE_ARTICLES);
  return out;
}

const text = (a: Article) => [a.title, a.description, a.lead, ...a.sections.flatMap((s) => [s.heading, ...s.body])].join(" ").toLowerCase();
/** Words that name each fabric page in running text. */
const FABRIC_WORDS: Record<string, RegExp> = {
  activewear: /\b(activewear|leggings|spandex|elastane|lycra)\b/, blends: /\bblends?\b/, cashmere: /\bcashmere\b/, cotton: /\bcotton\b/,
  denim: /\b(denim|jeans)\b/, linen: /\blinen\b/, polyester: /\b(polyester|synthetic|nylon|microfib(er|re))\b/, silk: /\bsilk\b/,
  viscose: /\b(viscose|rayon)\b/, wool: /\b(wool|merino)\b/,
};
/** Fabric pages a guide's own text mentions (at most four). */
export const guideFabrics = (a: Article): Article[] => {
  const t = text(a);
  return FABRIC_ARTICLES.filter((f) => FABRIC_WORDS[f.slug]?.test(t)).slice(0, 4);
};
/** Guides whose text mentions this fabric, for the fabric page (at most eight). */
export const fabricGuides = (fabricSlug: string): Article[] => {
  const re = FABRIC_WORDS[fabricSlug];
  const hits = re ? GUIDE_ARTICLES.filter((g) => re.test(text(g))).slice(0, 8) : [];
  // Cashmere is a wool: with no guide naming it, show the guides that cover wool.
  return hits.length || !FABRIC_FALLBACK[fabricSlug] ? hits : fabricGuides(FABRIC_FALLBACK[fabricSlug]);
};
const FABRIC_FALLBACK: Record<string, string> = { cashmere: "wool", blends: "cotton" };
/** The other fabric pages, for a fabric page. */
export const otherFabrics = (fabricSlug: string): Article[] => FABRIC_ARTICLES.filter((f) => f.slug !== fabricSlug);
