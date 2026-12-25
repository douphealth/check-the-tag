import { describe, expect, it } from "vitest";
import { isEditorialAdEntry } from "@/lib/ad-entry";
import { CLINIC_CASES, clinicCasesForSymbol, clinicDecoderHref } from "@/lib/clinic-cases";
import { SYMBOL_BY_ID } from "@/lib/ctt/catalog";
import { decodeCare, parseShare } from "@/lib/ctt/engine";
import { SOURCES } from "@/lib/ctt/provenance";
import { SYMBOL_DECISIONS } from "@/lib/symbol-decisions";
import { seoPages } from "@/lib/seo-pages";

const get = (slug: string) => CLINIC_CASES.find((example) => example.slug === slug)!;

describe("worked care-label examples", () => {
  it("gives all eight examples unique anchors, valid regional marks and clear source references", () => {
    expect(CLINIC_CASES).toHaveLength(8);
    expect(new Set(CLINIC_CASES.map((example) => example.slug)).size).toBe(8);
    for (const example of CLINIC_CASES) {
      expect(example.slug).toMatch(/^[a-z-]+$/);
      expect(example.steps).toHaveLength(3);
      expect(example.refs).toContain(example.standard === "iso" ? "ginetex" : "ftc");
      for (const ref of example.refs) expect(SOURCES[ref]?.url).toMatch(/^https:\/\//);
      for (const mark of example.marks) {
        expect(SYMBOL_BY_ID.get(mark.id)?.standard, example.slug).toBe(example.standard);
        expect(clinicCasesForSymbol(mark.id)).toContain(example);
      }
      for (const id of example.relatedIds ?? []) expect(SYMBOL_BY_ID.has(id)).toBe(true);
    }
    for (const id of Object.keys(SYMBOL_DECISIONS)) expect(SYMBOL_BY_ID.has(id)).toBe(true);
  });

  it.each(CLINIC_CASES.map((example) => example.slug))(
    "opens %s through the existing share format without losing selections",
    (slug) => {
      const example = get(slug);
      const url = new URL(clinicDecoderHref(example), "https://checkthetag.shop");
      expect(url.pathname).toBe("/");
      expect(url.hash).toBe("#decoder");
      expect(parseShare(url.search)).toEqual({
        standard: example.standard,
        fabric: example.fabric,
        selected: example.marks.map(({ id }) => id),
        states: example.states ?? {},
        demo: true,
      });
    },
  );

  it("does not turn a faded mark, absent mark or contradictory mark into permission", () => {
    const faded = get("unreadable-drying-mark");
    const result = decodeCare(
      faded.marks.map(({ id }) => id),
      faded.standard,
      faded.fabric,
      faded.states,
    );
    expect(result.unreadable).toEqual(["dry"]);
    expect(result.absent).toEqual(["iron"]);
    expect(result.missing).toEqual(["professional"]);
    expect(result.sentence).toBe(
      "Hand wash at ambient temperature (about 20–30°C); Do not bleach.",
    );

    const conflict = get("do-not-dry-conflict");
    const conflictingResult = decodeCare(
      conflict.marks.map(({ id }) => id),
      conflict.standard,
      conflict.fabric,
    );
    expect(conflictingResult.sentence).toBe("Do not dry; check the full printed label.");
    expect(
      conflictingResult.risks.some((risk) => risk.title === "Possible conflicting marks"),
    ).toBe(true);
  });

  it("combines, rather than replaces, temperature and cycle or steam restrictions", () => {
    const heat = get("two-dots-permanent-press");
    const dryerResult = decodeCare(
      heat.marks.map(({ id }) => id),
      heat.standard,
      heat.fabric,
    );
    expect(dryerResult.sentence).toContain("40°C on a permanent-press cycle");
    expect(dryerResult.sentence).toContain("air-only / no heat");

    const iron = get("one-dot-no-steam");
    const ironResult = decodeCare(
      iron.marks.map(({ id }) => id),
      iron.standard,
      iron.fabric,
    );
    expect(ironResult.sentence).toContain("Iron at up to 110°C; Do not use steam");
  });

  it("adds a single canonical clinic entry without removing existing routes", () => {
    const pages = seoPages();
    expect(pages.filter(({ path }) => path === "/label-clinic")).toHaveLength(1);
    expect(pages).toContainEqual(expect.objectContaining({ path: "/symbols/international-washing" }));
    expect(pages).toContainEqual(expect.objectContaining({ path: "/wash-day" }));
  });
});

describe("editorial ad entry", () => {
  it.each(["/", "/label-clinic", "/fabrics/wool", "/guides/bleach-symbols", "/symbols/us-washing"])(
    "permits editorial entry %s",
    (path) => {
      expect(isEditorialAdEntry(new URL(path, "https://checkthetag.shop"))).toBe(true);
    },
  );

  it.each([
    "/?demo=1&system=us&symbols=us-wash-none",
    "/?std=us&s=us-wash-none",
    "/wash-day",
    "/privacy",
    "/sources",
    "/symbols",
    "/symbols/iso-wash-none",
    "/about",
    "/contact",
    "/fabrics",
    "/guides",
  ])("excludes lookup, utility and practice entry %s", (path) => {
    expect(isEditorialAdEntry(new URL(path, "https://checkthetag.shop"))).toBe(false);
  });
});
