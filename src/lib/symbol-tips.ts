import type { CareSymbol } from "@/lib/ctt/catalog";

// A crossed-out treatment is a prohibition, not a milder setting.
export function isProhibitedTreatment({ glyph: g }: CareSymbol): boolean {
  return g.mode === "none" || g.heat === "none" || g.mode === "no-dry" || g.mode === "no-wring";
}

export function symbolTips({ glyph: g, standard }: CareSymbol): string[] {
  switch (g.type) {
    case "wash":
      if (g.mode === "none")
        return [
          "Do not machine wash or hand wash, even in cold water.",
          "Check the professional-care marks or ask the garment maker; this symbol alone does not permit dry cleaning or spot cleaning.",
        ];
      if (g.mode === "hand")
        return [
          g.ambient
            ? "Hand wash in ambient-temperature water (about 20–30°C), not on a machine’s hand-wash cycle."
            : "Wash by hand, not on a machine’s hand-wash cycle.",
          g.temp
            ? `Keep the water at or below ${g.temp}°C and follow any stricter written instruction.`
            : "Check the label for any written temperature instructions.",
          "Move the item gently in the water; do not rub, twist or wring it.",
        ];
      return [
        g.temp
          ? `${g.temp}°C is a ceiling, not a target. Observe any stricter written instructions on the garment.`
          : "The cycle mark does not tell you the water temperature. Check the rest of the label for dots or written directions.",
        (g.bars ?? 0) === 2
          ? standard === "us"
            ? "Choose a delicate or gentle machine cycle."
            : "Use a very mild cycle with substantially reduced agitation, not a standard wash."
          : g.bars === 1
            ? standard === "us"
              ? "Use the machine’s permanent-press cycle."
              : "Use a mild cycle with reduced mechanical action."
            : "Follow any separate cycle mark or stricter written warning on the label.",
      ];
    case "bleach":
      if (g.mode === "none")
        return [
          "Skip both chlorine and oxygen bleach, including products marketed as colour-safe bleach.",
          "Check detergent, laundry boosters and stain removers for bleach before using them.",
        ];
      if (g.mode === "oxygen")
        return [
          "Use an oxygen or non-chlorine product only if needed; chlorine bleach is not allowed.",
          "Check the product instructions and test colourfastness only with a bleach the label permits.",
        ];
      return [
        "Both chlorine and non-chlorine bleach are allowed by this mark, but neither is required.",
        "Check the full garment label and follow the bleach product’s directions.",
      ];
    case "tumble":
      if (g.heat === "none")
        return [
          "Keep the item out of the tumble dryer, including low-heat and air-only cycles.",
          "Use the natural-drying method shown on the tag. This mark alone does not say whether to hang the item or dry it flat.",
        ];
      if (g.heat === "no-heat")
        return [
          "Choose the dryer’s air-only or no-heat program. Low heat still adds heat and does not match this mark.",
          "Follow any separate dryer-cycle mark too.",
        ];
      if (g.modifier)
        return [
          "This mark sets the dryer cycle, not the heat. Check the separate heat mark or the garment maker’s written instructions.",
        ];
      return [
        g.heat === "any"
          ? "This mark has no separate heat limit; still follow any written restrictions and other drying marks."
          : "Do not select a hotter setting than this mark allows. Check any separate cycle mark too.",
      ];
    case "natural":
      return [
        g.mode?.includes("flat")
          ? "Lay the garment flat on a surface that supports its weight rather than hanging it."
          : "Hang the garment to dry as shown by the mark rather than choosing a dryer setting from it.",
        ...(g.mode?.includes("drip")
          ? ["Let the item drip dry without wringing or spin extraction."]
          : []),
        ...(g.shade ? ["Keep it out of direct sunlight while it dries."] : []),
        "This square does not, by itself, give permission to use a tumble dryer.",
      ];
    case "iron":
      if (g.mode === "none")
        return [
          "Do not use an iron or heated press, even at its lowest setting.",
          "Do not assume steam is a workaround. Check the full garment instructions before choosing another wrinkle-removal method.",
        ];
      if (g.mode === "no-steam")
        return [
          "Do not use a steam setting or direct steam on the garment.",
          g.temp
            ? `If the complete label permits ironing, use dry heat at or below ${g.temp}°C.`
            : "This U.S. warning does not specify whether dry ironing is allowed or how hot the iron can be.",
        ];
      return [
        `Use ${g.temp}°C or lower, and follow any separate no-steam or no-ironing warning.`,
        ...(standard === "iso" && g.dots === 1
          ? [
              "Steam can damage items with this low-temperature mark; check the garment’s instructions.",
            ]
          : []),
      ];
    case "dryclean":
      if (g.mode === "none")
        return [
          "Do not use a professional dry-cleaning process.",
          "Do not infer that home washing or professional wet cleaning is allowed; check those marks separately.",
        ];
      return [
        "Show this mark and any written restrictions to a professional cleaner. The letter tells them which solvent class the label permits.",
        ...(g.bars
          ? ["The bar indicates a mild process; point it out to the cleaner along with the letter."]
          : []),
        "Do not use dry-cleaning solvents at home as a substitute.",
      ];
    case "wetclean":
      if (g.mode === "none")
        return [
          "Do not use a professional wet-cleaning process.",
          "Check the washtub and other professional-care marks separately. This restriction does not decide whether home washing or dry cleaning is allowed.",
        ];
      return [
        "Professional wet cleaning uses different equipment and controls from a domestic wash.",
        "Show the cleaner the W and any bars underneath. Do not treat this mark as permission to machine wash at home.",
      ];
    case "extras":
      if (g.mode === "no-dry")
        return [
          "Do not treat this as only a dryer ban: the older U.S. chart pairs it with ‘Do not wash’.",
          "If another mark seems to allow drying, recheck the complete label before choosing any drying method.",
        ];
      if (g.mode === "no-wring")
        return [
          "Do not twist the wet garment to remove water.",
          "Check the other symbols for the allowed drying method.",
        ];
      break;
  }
  return ["Follow the complete care label and any written instructions."];
}
