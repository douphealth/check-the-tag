import { describe, expect, it } from "vitest";
import { SYMBOLS, SYMBOL_BY_ID } from "@/lib/ctt/catalog";
import { iconSvg } from "@/lib/ctt/icons";
import { decodeCare } from "@/lib/ctt/engine";
import { computePlan } from "@/lib/ctt/planner";
import { symbolPicks } from "@/lib/picks";
import { counterpart, howToRead, symbolFaq } from "@/lib/symbol-content";
import { isProhibitedTreatment, symbolTips } from "@/lib/symbol-tips";

const symbol = (id: string) => SYMBOL_BY_ID.get(id)!;
const tips = (id: string) => symbolTips(symbol(id)).join(" ");

describe("laundry advice on the symbol pages", () => {
  it.each(["iso", "us"])("keeps crossed-out marks prohibitions in the %s library", (standard) => {
    expect(tips(`${standard}-wash-none`)).toMatch(
      /Do not machine wash or hand wash, even in cold water/,
    );
    expect(tips(`${standard}-bleach-none`)).toMatch(/Skip both chlorine and oxygen bleach/);
    expect(tips(`${standard}-tumble-none`)).toMatch(/including low-heat and air-only cycles/);
    expect(tips(`${standard}-iron-none`)).toMatch(
      /Do not use an iron or heated press, even at its lowest setting/,
    );
    expect(tips(`${standard}-dryclean-none`)).toMatch(
      /Do not use a professional dry-cleaning process/,
    );
  });

  it("does not display product suggestions on prohibitions, standalone modifiers, or no-heat drying", () => {
    for (const mark of SYMBOLS) {
      expect(symbolTips(mark)[0], mark.id).toBeTruthy();
      if (isProhibitedTreatment(mark) || mark.glyph.modifier || mark.glyph.heat === "no-heat") {
        expect(symbolPicks(mark), mark.id).toEqual([]);
      }
    }
    expect(symbolPicks(symbol("iso-wash-30-normal")).length).toBeGreaterThan(0);
  });

  it("makes hand-wash, no-heat and no-steam limits explicit", () => {
    expect(tips("iso-wash-hand-40")).toMatch(/not on a machine’s hand-wash cycle/);
    expect(symbolFaq(symbol("iso-wash-hand-40")).find(({ q }) => q.includes("below"))?.a).toMatch(
      /Wash by hand/,
    );
    expect(tips("us-tumble-no-heat")).toMatch(/Low heat still adds heat and does not match/);
    expect(tips("iso-iron-no-steam")).toMatch(/120°C/);
    expect(tips("us-iron-no-steam")).not.toMatch(/120°C/);
  });

  it("keeps regional solvent, shade and heat distinctions", () => {
    expect(symbolFaq(symbol("us-dryclean-p")).find(({ q }) => q.includes("letter P"))?.a).toContain(
      "except trichloroethylene",
    );
    expect(
      symbolFaq(symbol("iso-dryclean-p")).find(({ q }) => q.includes("letter P"))?.a,
    ).toContain("perchloroethylene");
    expect(counterpart(symbol("iso-dryclean-p"))).toBeUndefined();
    expect(counterpart(symbol("iso-tumble-low"))).toBeUndefined();
    expect(counterpart(symbol("iso-iron-no-steam"))).toBeUndefined();
    expect(counterpart(symbol("iso-natural-line-shade"))?.id).toBe("us-natural-line-shade");
    expect(counterpart(symbol("iso-natural-drip-line-shade"))).toBeUndefined();
    expect(counterpart(symbol("iso-tumble-none"))?.id).toBe("us-tumble-none");
  });

  it("draws the regional line and drip marks as described in the text", () => {
    expect(howToRead(symbol("us-natural-line"))).toContain("curved line");
    expect(iconSvg(symbol("us-natural-line"))).toContain("M17 16 Q50 48 83 16");
    expect(howToRead(symbol("us-natural-drip"))).toContain("three vertical lines");
    expect(iconSvg(symbol("us-natural-drip"))).toContain("M68 27 V71");
    expect(iconSvg(symbol("iso-wetclean-none"))).toContain(">W</text>");
  });
});

describe("decoder and planner do-not-dry handling", () => {
  it("preserves the entered marks but does not tell users to follow a conflicting drying method", () => {
    const input = ["us-extras-no-dry", "us-tumble-low", "us-natural-flat-shade"];
    const decoded = decodeCare(input, "us", "unknown");
    expect(decoded.selected.map((s) => s.id)).toEqual(input);
    expect(decoded.sentence).toBe("Do not dry; check the full printed label.");
    expect(decoded.details.some(({ group }) => group === "tumble" || group === "natural")).toBe(
      false,
    );
    expect(
      decoded.risks.some(({ message }) => message.includes("No drying method is recommended")),
    ).toBe(true);
    expect(decoded.risks.some(({ title }) => title === "Keep out of direct sun")).toBe(false);
  });

  it("still allows a separate air-drying method when only tumble drying is banned", () => {
    const decoded = decodeCare(["us-tumble-none", "us-natural-flat"], "us", "unknown");
    expect(decoded.sentence).toBe("Do not tumble dry; Dry flat.");
  });

  it("sets a garment aside if the saved label pairs a machine wash with a do-not-dry warning", () => {
    const plan = computePlan(
      [
        {
          id: "x",
          name: "Shirt",
          standard: "us",
          fabric: "unknown",
          selected: ["us-wash-dots-1", "us-extras-no-dry"],
        },
      ],
      { x: "dark" },
    );
    expect(plan.batches).toEqual([]);
    expect(plan.pending[0]?.reason).toContain("Recheck the label");
  });
});
