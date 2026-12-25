import { describe, expect, it } from "vitest";
import { FABRIC_ARTICLES, GUIDE_ARTICLES } from "@/lib/articles";
import { isEditorialAdEntry } from "@/lib/ad-entry";
import { SYMBOL_BY_ID } from "@/lib/ctt/catalog";
import { seoPages } from "@/lib/seo-pages";
import { guideFaqFor } from "@/components/GuideFaq";

const ALL = [...FABRIC_ARTICLES, ...GUIDE_ARTICLES];
const words = (s: string) => s.split(/\s+/).length;

describe("fabric pages and guides", () => {
  it("keeps every address", () => {
    expect(FABRIC_ARTICLES).toHaveLength(10);
    expect(GUIDE_ARTICLES).toHaveLength(31);
  });

  it.each(ALL.map((a) => [a.slug, a] as const))("%s has substance, sources, known marks and whole tables", (_, a) => {
    const text = a.sections.flatMap((s) => [s.heading, ...s.body, ...(s.table?.rows.flat() ?? [])]).join(" ");
    expect(words(text)).toBeGreaterThan(350);
    expect(new Set(a.sections.map((s) => s.heading)).size).toBe(a.sections.length);
    expect(a.sources.length).toBeGreaterThan(0);
    for (const s of a.sources) expect(s.href).toMatch(/^https:\/\//);
    expect(a.marks.items.length).toBeGreaterThanOrEqual(3);
    for (const m of a.marks.items) expect(SYMBOL_BY_ID.has(m.id), m.id).toBe(true);
    for (const s of a.sections) {
      if (!s.table) expect(s.body.length).toBeGreaterThan(0);
      for (const row of s.table?.rows ?? []) expect(row).toHaveLength(s.table!.head.length);
    }
  });

  it("does not repeat a paragraph on two pages", () => {
    const seen = new Map<string, string>();
    for (const a of ALL) {
      for (const p of [...a.sections.flatMap((s) => s.body), ...a.marks.items.map((m) => m.text), ...guideFaqFor(a.slug).map((x) => x.a)]) {
        expect(seen.get(p), `${a.slug}: ${p.slice(0, 60)}`).toBeUndefined();
        seen.set(p, a.slug);
      }
    }
  });

  it("lists About and Contact without advertising code", () => {
    const paths = seoPages().map((p) => p.path);
    for (const path of ["/about", "/contact"]) {
      expect(paths).toContain(path);
      expect(isEditorialAdEntry(new URL(path, "https://checkthetag.shop"))).toBe(false);
    }
  });
});
