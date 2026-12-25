import { describe, expect, it } from "vitest";
import { isEditorialAdEntry } from "@/lib/ad-entry";
import { SYMBOLS } from "@/lib/ctt/catalog";
import { seoPreflight } from "@/lib/seo-edge";
import { SYMBOL_GROUPS, groupOf, movedSymbolPath, symbolsOf } from "@/lib/symbol-groups";
import { SYMBOL_PAGE_TEXT } from "@/lib/symbol-page";
import { seoPages } from "@/lib/seo-pages";

const origin = "https://checkthetag.shop";
const get = (url: string, method = "GET") => seoPreflight(new Request(url, { method }));

describe("joined symbol pages", () => {
  it("puts each of the 78 marks on exactly one page, with its own text", () => {
    expect(SYMBOLS).toHaveLength(78);
    expect(SYMBOL_GROUPS).toHaveLength(13);
    const placed = SYMBOL_GROUPS.flatMap((g) => symbolsOf(g).map((s) => s.id));
    expect([...placed].sort()).toEqual(SYMBOLS.map((s) => s.id).sort());
    const seen = new Set<string>();
    for (const group of SYMBOL_GROUPS) {
      const text = SYMBOL_PAGE_TEXT[group.slug]!;
      expect(Object.keys(text.notes).sort(), group.slug).toEqual(symbolsOf(group).map((s) => s.id).sort());
      expect(text.description.length, group.slug).toBeLessThanOrEqual(175);
      for (const row of text.table.rows) expect(row, group.slug).toHaveLength(text.table.head.length);
      for (const source of text.sources) expect(source.href).toMatch(/^https:\/\//);
      for (const note of Object.values(text.notes)) {
        for (const paragraph of note.body) {
          expect(seen.has(paragraph), paragraph).toBe(false);
          seen.add(paragraph);
        }
      }
    }
  });

  it.each(SYMBOLS.map((s) => s.id))("sends the old address of %s to its anchor in one permanent step", (id) => {
    const target = `${origin}/symbols/${groupOf(SYMBOLS.find((s) => s.id === id)!).slug}`;
    for (const [from, to] of [
      [`${origin}/symbols/${id}`, `${target}#${id}`],
      [`${origin}/symbols/${id}/`, `${target}#${id}`],
      [`https://www.checkthetag.shop/symbols/${id}`, `${target}#${id}`],
      [`https://check-the-tag.pages.dev/symbols/${id}`, `${target}#${id}`],
      [`${origin}/symbols/${id}?utm_source=x`, `${target}?utm_source=x#${id}`],
    ] as const) {
      const response = get(from)!;
      expect(response.status, from).toBe(301);
      expect(response.headers.get("location"), from).toBe(to);
    }
  });

  it("leaves the new pages, the index and unknown addresses alone", () => {
    for (const group of SYMBOL_GROUPS) expect(get(`${origin}/symbols/${group.slug}`)).toBeNull();
    expect(get(`${origin}/symbols`)).toBeNull();
    expect(get(`${origin}/symbols/no-such-mark`)).toBeNull();
    expect(get(`${origin}/symbols/iso-wash-none`, "POST")).toBeNull();
    expect(movedSymbolPath("/guides/iso-wash-none")).toBeNull();
  });

  it("lists the 13 pages in the sitemap instead of the 78 old addresses", () => {
    const paths = seoPages().map((p) => p.path);
    expect(new Set(paths).size).toBe(paths.length);
    expect(paths.filter((p) => p.startsWith("/symbols/"))).toEqual(SYMBOL_GROUPS.map((g) => `/symbols/${g.slug}`));
    for (const group of SYMBOL_GROUPS) expect(isEditorialAdEntry(new URL(`/symbols/${group.slug}`, origin))).toBe(true);
    for (const s of SYMBOLS) expect(isEditorialAdEntry(new URL(`/symbols/${s.id}`, origin))).toBe(false);
  });
});