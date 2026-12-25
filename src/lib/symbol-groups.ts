// Which full page explains which care mark. The 78 marks used to have a page each;
// they now stand together on 13 pages, and the old mark id is the anchor on the page.
// Kept free of page text, because the edge redirects and the symbol index import it too.
import { SYMBOLS, SYMBOL_BY_ID, type CareSymbol, type Standard } from "@/lib/ctt/catalog";

export type SymbolGroup = {
  slug: string;
  standard: Standard;
  /** Catalogue groups that stand on this page. */
  groups: readonly string[];
  /** Headline of the page. */
  title: string;
};

export const SYMBOL_GROUPS: readonly SymbolGroup[] = [
  { slug: "international-washing", standard: "iso", groups: ["wash"], title: "International washing symbols" },
  { slug: "international-bleaching", standard: "iso", groups: ["bleach"], title: "International bleaching symbols" },
  { slug: "international-tumble-drying", standard: "iso", groups: ["tumble"], title: "International tumble drying symbols" },
  { slug: "international-natural-drying", standard: "iso", groups: ["natural"], title: "International natural drying symbols" },
  { slug: "international-ironing", standard: "iso", groups: ["iron"], title: "International ironing symbols" },
  { slug: "international-dry-cleaning", standard: "iso", groups: ["dryclean"], title: "International dry cleaning symbols" },
  { slug: "international-wet-cleaning", standard: "iso", groups: ["wetclean"], title: "International wet cleaning symbols" },
  { slug: "us-washing", standard: "us", groups: ["wash"], title: "U.S. washing symbols" },
  { slug: "us-bleaching", standard: "us", groups: ["bleach"], title: "U.S. bleaching symbols" },
  { slug: "us-tumble-drying", standard: "us", groups: ["tumble"], title: "U.S. tumble drying symbols" },
  { slug: "us-natural-drying", standard: "us", groups: ["natural", "extras"], title: "U.S. natural drying symbols and warnings" },
  { slug: "us-ironing", standard: "us", groups: ["iron"], title: "U.S. ironing symbols" },
  { slug: "us-dry-cleaning", standard: "us", groups: ["dryclean"], title: "U.S. dry cleaning symbols" },
];

export const SYMBOL_GROUP_BY_SLUG = new Map(SYMBOL_GROUPS.map((g) => [g.slug, g]));

export function groupOf(symbol: Pick<CareSymbol, "standard" | "group">): SymbolGroup {
  return SYMBOL_GROUPS.find((g) => g.standard === symbol.standard && g.groups.includes(symbol.group))!;
}

export function symbolsOf(group: SymbolGroup): CareSymbol[] {
  return SYMBOLS.filter((s) => s.standard === group.standard && group.groups.includes(s.group));
}

/** Link target of a mark: its anchor on the group page. */
export function symbolTarget(id: string): { slug: string; id: string } {
  return { slug: groupOf(SYMBOL_BY_ID.get(id)!).slug, id };
}

/** New address for an old one-mark page, or null when the path is something else. */
export function movedSymbolPath(pathname: string): { path: string; hash: string } | null {
  const id = /^\/symbols\/([a-z\d-]+)\/*$/i.exec(pathname)?.[1]?.toLowerCase();
  const symbol = id ? SYMBOL_BY_ID.get(id) : undefined;
  return symbol ? { path: `/symbols/${groupOf(symbol).slug}`, hash: symbol.id } : null;
}
