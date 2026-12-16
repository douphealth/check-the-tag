import { SYMBOLS, STANDARDS, type CareSymbol } from "@/lib/ctt/catalog";
import { GROUP_LABEL } from "@/lib/groups";
import { isProhibitedTreatment } from "@/lib/symbol-tips";

/** Long-form symbol copy derived from catalog glyph fields only. */
export type QA = { q: string; a: string };

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const barsTxt = (b?: number) => (b === 1 ? " One bar underneath means a mild process (reduced agitation and spin)." : b === 2 ? " Two bars underneath mean a very mild process (minimal agitation)." : "");

export function howToRead(s: CareSymbol): string {
  const g = s.glyph as CareSymbol["glyph"] & { letter?: string; ambient?: boolean; fill?: boolean; steamOnly?: boolean };
  const iso = s.standard === "iso";
  switch (g.type) {
    case "wash":
      if (g.mode === "none") return "A washtub crossed out.";
      if (g.mode === "hand") return "A washtub with a hand reaching into the water. Read any temperature marking with it.";
      return `A washtub${g.dots ? ` with ${plural(g.dots, "dot")} (US labels use dots for temperature; here up to about ${g.temp}°C)` : g.temp ? ` with ${g.temp}°C written inside` : ""}.${barsTxt(g.bars)}`;
    case "bleach":
      return g.mode === "none" ? "A triangle crossed out." : g.mode === "oxygen" ? "A triangle with two diagonal lines inside." : "An empty triangle.";
    case "tumble":
      if (g.heat === "none") return "A square with a circle inside, crossed out.";
      if (g.fill) return "A square with a filled (black) circle inside, meaning tumble dry without heat.";
      return `A square with a circle inside${g.dots ? ` containing ${plural(g.dots, "dot")} for the heat level` : g.heat === "any" ? " and no dots, meaning any heat" : ""}.${barsTxt(g.bars)}`;
    case "natural": {
      const iso_ = { line: "one vertical line", "drip-line": "two vertical lines", flat: "one horizontal line", "drip-flat": "two horizontal lines" } as Record<string, string>;
      const us_ = { line: "a curved line along the top", "drip-line": "three vertical lines", flat: "one horizontal line" } as Record<string, string>;
      const inner = (iso ? iso_ : us_)[g.mode ?? ""];
      return `A square (natural drying)${inner ? ` with ${inner} inside` : ""}${g.shade ? (iso ? ", plus a diagonal line in the top-left corner for drying in shade" : ", plus a shade marker in the corner") : ""}.`;
    }
    case "iron":
      if (g.mode === "none") return "An iron crossed out.";
      if (g.mode === "no-steam") return `An iron with crossed-out steam markings${g.dots ? ` and ${plural(g.dots, "dot")}` : ""}.`;
      return `An iron with ${plural(g.dots ?? 0, "dot")}, meaning a maximum soleplate temperature of about ${g.temp}°C.`;
    case "dryclean":
      if (g.mode === "none") return "A circle crossed out.";
      return `A circle with the letter ${g.letter} inside.${barsTxt(g.bars)}`;
    case "wetclean":
      if (g.mode === "none") return "A circle with the letter W, crossed out.";
      return `A circle with the letter W inside, for professional wet cleaning.${barsTxt(g.bars)}`;
    case "extras":
      if (g.mode === "no-wring") return "A twisted cloth crossed out.";
      if (g.mode === "no-dry") return "A plain square crossed out, with no circle inside.";
      return s.title;
    default:
      return `A ${GROUP_LABEL[s.group]?.toLowerCase() ?? "care"} mark: ${s.title}.`;
  }
}

const DRY_CLEAN_LETTERS: Record<CareSymbol["standard"], Record<string, string>> = {
  iso: {
    P: "P indicates professional dry cleaning with perchloroethylene or permitted hydrocarbon solvents.",
    F: "F indicates professional dry cleaning with hydrocarbon solvents.",
  },
  us: {
    A: "In the FTC-hosted U.S. chart, A means any dry-cleaning solvent.",
    P: "In the FTC-hosted U.S. chart, P means any dry-cleaning solvent except trichloroethylene.",
    F: "In the FTC-hosted U.S. chart, F means petroleum solvent only.",
  },
};

export function counterpart(s: CareSymbol): CareSymbol | undefined {
  const g = s.glyph;
  return SYMBOLS.find((x) => {
    if (x.standard === s.standard || x.group !== s.group) return false;
    const o = x.glyph;
    if (g.mode !== o.mode || g.temp !== o.temp || g.heat !== o.heat || g.letter !== o.letter ||
      (g.bars ?? 0) !== (o.bars ?? 0) || !!g.shade !== !!o.shade || !!g.ambient !== !!o.ambient ||
      !!g.modifier !== !!o.modifier) return false;
    // The regional dryer heat bands and professional solvent sets are not interchangeable.
    if (g.type === "tumble" || g.type === "dryclean") return isProhibitedTreatment(s);
    return true;
  });
}

export function symbolAnswer(s: CareSymbol) {
  const appearance = howToRead(s);
  return `${s.meaning} ${/^(A|An) /.test(appearance) ? `Look for ${appearance.replace(/^(A|An) /, (prefix) => prefix.toLowerCase())}` : appearance}`;
}

export function symbolFaq(s: CareSymbol): QA[] {
  const g = s.glyph as CareSymbol["glyph"] & { letter?: string };
  const c = counterpart(s);
  const std = STANDARDS[s.standard];
  const out: QA[] = [
    { q: `What does the "${s.title}" laundry symbol mean?`, a: s.meaning },
    { q: `What does the ${s.title.toLowerCase()} symbol look like?`, a: howToRead(s) },
  ];
  if (s.risk) out.push({ q: `What happens if I ignore this symbol?`, a: s.risk });
  if (g.type === "wash" && g.temp && g.mode !== "none") out.push({ q: `Can I wash it below ${g.temp}°C?`, a: `${g.temp}°C is a maximum. ${g.mode === "hand" ? "Wash by hand even with cooler water." : "Use the indicated machine cycle."} Follow any stricter written instructions.` });
  if (g.type === "iron" && g.temp) out.push({ q: `What iron setting matches ${plural(g.dots ?? 0, "dot")}?`, a: `Set the soleplate no higher than ${g.temp}°C under ${std.name}.${g.mode === "no-steam" ? " Use dry heat only: no steam." : " Follow any separate no-steam warning."}` });
  const letterMeaning = g.type === "dryclean" && g.letter ? DRY_CLEAN_LETTERS[s.standard][g.letter] : undefined;
  if (letterMeaning) out.push({ q: `What does the letter ${g.letter} in the circle mean?`, a: `${letterMeaning} It is an instruction for professional cleaners.` });
  out.push({ q: `Is this symbol the same on ${s.standard === "iso" ? "US" : "European and international"} labels?`, a: c ? `The closest ${STANDARDS[c.standard].short} mark is "${c.title}": ${c.meaning}` : `There is no direct equivalent in the ${s.standard === "iso" ? "US (FTC / ASTM)" : "ISO 3758"} system in our catalogue, so read the full label and any written instructions.` });
  out.push({ q: `Which standard defines this symbol?`, a: s.standard === "iso" ? `${std.name}, used on ${std.region.toLowerCase()} in Europe and most of the world. Each ISO symbol shows the most severe treatment the article tolerates.` : `This page follows ${std.name}, the historical chart hosted by the U.S. Federal Trade Commission. It does not cover the full current ASTM edition.` });
  return out;
}
