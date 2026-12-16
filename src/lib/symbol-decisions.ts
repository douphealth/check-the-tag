type SymbolDecision = { question: string; answer: string };

export const SYMBOL_DECISIONS: Readonly<Record<string, SymbolDecision>> = {
  "iso-wash-30-normal": {
    question: "Can this go in the same load as a 30°C one-bar item?",
    answer:
      "Their temperature ceilings match, but their cycles do not. If you combine them, the more restrictive cycle applies. Also check colour and any garment-specific reasons to wash separately.",
  },
  "iso-wash-30-mild": {
    question: "Is there a separate spin setting I should check?",
    answer:
      "A single bar calls for reduced mechanical action. Use the manufacturer’s programme guidance; the number inside the tub does not tell you how to set agitation or spin.",
  },
  "iso-wash-30-very-mild": {
    question: "The machine has a 30°C cotton programme but no obvious wool setting. What now?",
    answer:
      "Don’t assume it qualifies. Look up which programme delivers very mild mechanical treatment. If you can’t establish that from the manual or garment maker, don’t run the normal programme as a workaround.",
  },
  "iso-wash-hand-ambient": {
    question: "Is this the same as the hand-wash mark that says 40°C?",
    answer:
      "No. This version specifies ambient water, about 20–30°C in the GINETEX guide. The 40°C version sets a different maximum. Read the actual mark and any care text before choosing the water.",
  },
  "iso-wash-none": {
    question: "A care site says this fibre can be washed. Which should I follow?",
    answer:
      "Follow the garment’s crossed-out tub. A fabric suggestion cannot account for this item’s lining, trims, finish or construction. Look for its professional-care instructions rather than trying a cold soak.",
  },
  "us-wash-none": {
    question: "Does ‘Do not wash’ also mean I can’t dry clean it?",
    answer:
      "The crossed tub is about washing. Look separately for a professional dry-cleaning instruction or prohibition. An unmarked professional-care category does not give you permission to use a solvent.",
  },
  "iso-bleach-none": {
    question: "My stain remover says ‘oxygen’ and ‘colour-safe’. Is that allowed?",
    answer:
      "Not if it contains bleach. The crossed triangle rules out oxygen bleach as well as chlorine bleach. Check laundry boosters and detergents too, not just products named ‘bleach’.",
  },
  "us-bleach-none": {
    question: "Can I override the triangle on white cotton?",
    answer:
      "No. Colour and fibre do not cancel the garment’s care warning. Read the labels on the detergent and any booster, then look for a compatible non-bleaching option if the garment can be washed.",
  },
  "iso-bleach-oxygen": {
    question: "What if the only product in the cupboard is chlorine bleach?",
    answer:
      "Skip the bleach; permission isn’t a requirement. The lined triangle allows only non-chlorine bleach, and that permission doesn’t alter the garment’s wash or dry instructions.",
  },
  "iso-tumble-none": {
    question: "Will an air-fluff cycle get around the crossed-out dryer?",
    answer:
      "No. Air fluff still tumbles the garment. Check for the separate natural-drying square: a horizontal line tells you to lay the garment flat, whereas a vertical line indicates line drying in this system.",
  },
  "us-tumble-none": {
    question: "How do I tell ‘Do not tumble dry’ from the older ‘Do not dry’?",
    answer:
      "Look inside the crossed-out square. If there is a circle, the mark bans tumble drying. Without the circle, check the older U.S. broader warning and the written care instructions before starting any drying method.",
  },
  "us-tumble-no-heat": {
    question: "My dryer has low heat and a separate air-only button. Which matches?",
    answer:
      "Choose air-only. Low heat still adds heat. A separate bar beneath the dryer symbol can also set the cycle, so check both controls.",
  },
  "iso-natural-drip-flat-shade": {
    question: "Can I put it on a shaded clothesline?",
    answer:
      "Shade meets only part of the mark. The two horizontal lines ask you to keep it flat and let it drip rather than spinning it first. Support the full garment as you move it.",
  },
  "iso-iron-none": {
    question: "Can I test a cooler iron inside the hem?",
    answer:
      "No. The crossed-out iron is a prohibition, not a temperature level. Don’t automatically switch to a steamer either; first check what else the maker permits.",
  },
  "us-iron-none": {
    question: "Does a pressing cloth make a hot press suitable?",
    answer:
      "A cloth changes how the heat contacts the fabric, not whether pressing is allowed. Leave the garment unpressed and check the maker’s guidance if it needs another finish.",
  },
  "iso-iron-dots-1": {
    question: "Is the one-dot setting the same on a U.S. tag?",
    answer:
      "No. ISO 3758:2023 uses 120°C for this mark; the historical FTC-hosted U.S. chart uses 110°C. Check which system the garment follows and whether a separate mark rules out steam.",
  },
  "us-iron-no-steam": {
    question: "Does the crossed-out steam symbol mean ‘iron on low’?",
    answer:
      "It only rules out steam. Find a separate iron-temperature mark or written permission before choosing a dry-iron setting.",
  },
  "iso-dryclean-p-mild": {
    question: "Should I tell the cleaner about the line or just show them the letter?",
    answer:
      "Show both. P indicates the solvent class and the line asks for a mild professional process. The shape, lining and stain may also matter, so hand over the complete label rather than a description of one mark.",
  },
  "us-extras-no-dry": {
    question: "What if another square looks like it permits flat drying?",
    answer:
      "Read the garment’s full written label and check whether the marks apply to different pieces. If the readings still disagree, don’t guess a drying method; get help from the maker or a cleaner.",
  },
};
