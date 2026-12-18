import { describe, expect, it } from "vitest";
import { FABRIC_ARTICLES, GUIDE_ARTICLES } from "@/lib/articles";
import { fabricGuides, guideFabrics, relatedGuides } from "@/lib/related";

describe("related links", () => {
  it("links every guide from at least four other guides, never itself", () => {
    const inbound = new Map<string, number>();
    for (const g of GUIDE_ARTICLES) {
      const rel = relatedGuides(g.slug);
      expect(rel).toHaveLength(6);
      expect(rel.some((r) => r.slug === g.slug)).toBe(false);
      for (const r of rel) inbound.set(r.slug, (inbound.get(r.slug) ?? 0) + 1);
    }
    expect(Math.min(...GUIDE_ARTICLES.map((g) => inbound.get(g.slug) ?? 0))).toBeGreaterThanOrEqual(4);
  });
  it("connects fabric pages and the guides that mention them", () => {
    expect(FABRIC_ARTICLES.filter((f) => fabricGuides(f.slug).length > 0).length).toBeGreaterThanOrEqual(FABRIC_ARTICLES.length - 1);
    const linked = new Set(GUIDE_ARTICLES.flatMap((g) => guideFabrics(g).map((f) => f.slug)));
    expect(linked.size).toBeGreaterThanOrEqual(FABRIC_ARTICLES.length - 2);
  });
});
