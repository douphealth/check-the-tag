import type { Standard } from "@/lib/ctt/catalog";
import { serializeShare, type CategoryStates } from "@/lib/ctt/engine";

export const CLINIC_REVIEWED = "2026-12-16";

type MarkNote = { id: string; note: string };
export type ClinicCase = {
  slug: string;
  category: string;
  title: string;
  question: string;
  answer: string;
  standard: Standard;
  fabric: string;
  context: string;
  marks: readonly MarkNote[];
  states?: CategoryStates;
  relatedIds?: readonly string[];
  steps: readonly string[];
  commonMistake: string;
  unknown: string;
  refs: readonly ("ginetex" | "ftc" | "woolmark")[];
};

export const CLINIC_CASES: readonly ClinicCase[] = [
  {
    slug: "wool-jumper",
    category: "Washing & drying",
    title: "A wool jumper with a 30°C tub and two bars",
    question: "Can I put it in my normal 30°C load?",
    answer: "No. This tag calls for a very mild wash as well as a 30°C maximum.",
    standard: "iso",
    fabric: "wool",
    context:
      "This example is a machine-washable wool jumper with a visible drying mark. You have a 30°C cotton load ready and wonder whether the jumper can go in with it.",
    marks: [
      {
        id: "iso-wash-30-very-mild",
        note: "The number limits water temperature. The two bars limit mechanical action.",
      },
      { id: "iso-bleach-none", note: "Neither chlorine nor oxygen bleach is permitted." },
      { id: "iso-tumble-none", note: "No tumble cycle, including air-only." },
      {
        id: "iso-natural-flat-shade",
        note: "The horizontal line says to lay it flat. The diagonal line adds shade.",
      },
      {
        id: "iso-iron-no-steam",
        note: "If ironing, use dry heat at or below 120°C. That instruction does not permit steam.",
      },
    ],
    relatedIds: ["iso-wash-30-normal", "iso-wash-30-mild", "iso-natural-flat"],
    steps: [
      "Check the washer manual for a programme that meets the very mild label requirement. A normal cycle at the same temperature does not.",
      "Keep the jumper out of the tumble dryer. Reshape it gently on a flat, supported surface and dry it away from direct sun.",
      "If you need to iron it, switch steam off before you start. Ironing is optional.",
    ],
    commonMistake:
      "Turning the temperature down on the usual cotton cycle and leaving everything else unchanged.",
    unknown:
      "The label gives treatment limits, not the name of the right button on your machine. Check the manual rather than matching by temperature alone.",
    refs: ["ginetex", "woolmark"],
  },
  {
    slug: "lined-blazer",
    category: "Professional care",
    title: "A lined blazer with a crossed tub and a barred P",
    question: "Would a cold hand wash be gentle enough?",
    answer:
      "No. Cold hand washing is still washing. Show the barred P and the complete tag to a professional cleaner.",
    standard: "iso",
    fabric: "blend",
    context:
      "The outer cloth feels familiar, but the blazer has a lining and shaped panels. In this example the label rules out home washing and identifies a mild professional process.",
    marks: [
      { id: "iso-wash-none", note: "The wash prohibition covers machine and hand washing." },
      { id: "iso-bleach-none", note: "Do not bleach." },
      { id: "iso-tumble-none", note: "No tumble cycle is allowed." },
      { id: "iso-iron-none", note: "Do not use an iron or heated press." },
      {
        id: "iso-dryclean-p-mild",
        note: "P specifies a solvent class for the cleaner. The bar requires a mild process.",
      },
    ],
    relatedIds: ["iso-dryclean-p", "us-dryclean-p", "iso-wetclean-none"],
    steps: [
      "Keep it out of the sink and washer. Treat the full garment label as the limit for the shell, lining and trim together.",
      "Show the complete tag and point out the bar under P. Mention the stain or damage you are trying to deal with.",
      "Ask what process the cleaner can use before leaving the garment. Don’t substitute a solvent or spot-cleaner at home based on the P alone.",
    ],
    commonMistake: "Reading the P but overlooking the small horizontal bar beneath it.",
    unknown:
      "It does not tell you how to remove a particular stain, which solvent to use at home, or whether professional wet cleaning is allowed.",
    refs: ["ginetex"],
  },
  {
    slug: "two-dots-permanent-press",
    category: "Washer & dryer settings",
    title: "Two U.S. wash dots, permanent press and a filled dryer circle",
    question: "Is low dryer heat close enough to no heat?",
    answer:
      "No. The filled circle means tumble without heat. Permanent press is a washer-cycle instruction here.",
    standard: "us",
    fabric: "polyester",
    context:
      "An example U.S. tag has two dots inside the washtub and one bar beneath it. We draw the temperature and cycle cues as separate tiles because the decoder lets you enter them independently.",
    marks: [
      {
        id: "us-wash-dots-2",
        note: "Two dots are a 40°C maximum in the historical FTC-hosted chart.",
      },
      {
        id: "us-wash-press",
        note: "The bar under the washtub indicates permanent press, not another temperature.",
      },
      { id: "us-bleach-none", note: "This garment’s example tag does not permit bleach." },
      {
        id: "us-tumble-no-heat",
        note: "A filled circle inside the square allows tumbling only on the no-heat setting.",
      },
    ],
    relatedIds: ["us-wash-dots-1", "us-tumble-low", "us-tumble-press"],
    steps: [
      "On the washer, choose permanent press and check the water temperature for that programme. Some machines set those independently.",
      "On the dryer, choose air-only or no heat. If your dryer cannot run without heat, don’t substitute its lowest heat setting.",
      "Read the rest of the label for any written drying instructions or separate cycle restriction.",
    ],
    commonMistake:
      "Seeing one dryer control labelled “delicate” and assuming it fulfils both a cycle and a no-heat instruction.",
    unknown:
      "The washer mark does not tell you how your particular machine is preset. The dryer mark does not name a separate dryer cycle.",
    refs: ["ftc"],
  },
  {
    slug: "oxygen-bleach-only",
    category: "Bleaching",
    title: "A stained cotton shirt with two lines inside the triangle",
    question: "Can I use a little chlorine bleach on the stain?",
    answer: "No. This mark permits non-chlorine bleach only. It does not require bleach at all.",
    standard: "iso",
    fabric: "cotton",
    context:
      "You are reading a triangle with two diagonal lines inside it. The shirt also has a 40°C wash limit and a separate air-drying instruction.",
    marks: [
      { id: "iso-wash-40-normal", note: "The shirt’s maximum wash temperature is 40°C." },
      {
        id: "iso-bleach-oxygen",
        note: "The two lines are inside the triangle. A cross through the triangle would mean no bleach at all.",
      },
      {
        id: "iso-natural-line",
        note: "Hang this example shirt to dry. That mark alone says nothing about tumble drying.",
      },
    ],
    relatedIds: ["iso-bleach-none", "iso-bleach-any", "us-bleach-oxygen"],
    steps: [
      "Check the product label rather than relying on words such as “whitening” or “colour-safe” on the front.",
      "If you choose a permitted non-chlorine product, follow the product and garment directions. Start by checking colourfastness where the product instructions recommend it.",
      "Keep the other limits in place. Permission to bleach does not increase the wash temperature or make tumble drying suitable.",
    ],
    commonMistake:
      "Using chlorine bleach on white cotton just because the fabric usually tolerates it. The garment’s tag overrides that assumption.",
    unknown:
      "A bleach symbol does not identify a stain or guarantee it can be removed without affecting colour.",
    refs: ["ginetex"],
  },
  {
    slug: "unreadable-drying-mark",
    category: "Incomplete labels",
    title: "A silk scarf with a readable hand-wash mark and a faded drying mark",
    question: "Does the wash symbol tell me how to dry it?",
    answer: "No. Record what you can read and leave the drying method unresolved.",
    standard: "iso",
    fabric: "silk",
    context:
      "The washtub with a hand is clear. You can identify the ambient hand-wash version, and the crossed bleach mark is readable. There is a faint square you cannot identify. You have checked both sides and found no separate ironing instructions.",
    marks: [
      {
        id: "iso-wash-hand-ambient",
        note: "A hand wash at ambient water temperature, about 20–30°C. Do not select a machine programme instead.",
      },
      { id: "iso-bleach-none", note: "Skip all bleach." },
    ],
    states: { dry: "unreadable", iron: "absent" },
    relatedIds: ["iso-wash-hand-40", "iso-tumble-none"],
    steps: [
      "Enter only the marks you can distinguish. In the drying category, choose “Can’t read this category”.",
      "Reserve “Not on my label” for a category you have checked and found absent. Keep categories you haven’t inspected as unknown.",
      "Look for a second care label, readable written instructions or a garment-specific listing from the maker. Don’t infer dryer or iron settings from the fibre alone.",
    ],
    commonMistake:
      "Using a general ‘how to wash silk’ tip as permission for a treatment the garment maker did not specify.",
    unknown:
      "Drying is unreadable, ironing is absent, and professional care is still unknown. None of those states grants permission.",
    refs: ["ginetex"],
  },
  {
    slug: "one-dot-no-steam",
    category: "Regional differences",
    title: "A U.S. one-dot iron plus a no-steam warning",
    question: "Can I copy the temperature from an ISO one-dot label?",
    answer:
      "No. The example uses the U.S. limit of 110°C, and the separate warning rules out steam.",
    standard: "us",
    fabric: "blend",
    context:
      "Two marks are visible on this section of the tag: a one-dot iron and a no-steam warning. You are comparing it to an international label with a similar appearance.",
    marks: [
      {
        id: "us-iron-dots-1",
        note: "One dot is a 110°C maximum in the historical FTC-hosted chart.",
      },
      {
        id: "us-iron-no-steam",
        note: "This separate warning changes how you iron. On its own it gives no maximum temperature.",
      },
    ],
    relatedIds: ["iso-iron-dots-1", "iso-iron-no-steam", "us-iron-none"],
    steps: [
      "Use the correct regional system. GINETEX’s ISO 3758:2023 guidance uses 120°C for a one-dot iron; that is not this U.S. mark.",
      "Apply both U.S. cues together: at or below 110°C, with steam turned off. This does not advise ironing at all if another written instruction prohibits it.",
      "If the iron has only fabric labels or unnumbered settings, look up its manual before guessing the soleplate temperature.",
    ],
    commonMistake:
      "Seeing a one-dot iron online and assuming the same temperature applies in both systems.",
    unknown:
      "These two markings do not say how to wash or dry the garment. The U.S. comparison refers to the FTC-hosted historical chart, not a review of every current ASTM mark.",
    refs: ["ftc", "ginetex"],
  },
  {
    slug: "do-not-dry-conflict",
    category: "Conflicting marks",
    title: "An older U.S. label that seems to prohibit drying and say dry flat",
    question: "Should I choose the gentler of the two drying instructions?",
    answer: "No. Recheck the label rather than choosing an apparent workaround.",
    standard: "us",
    fabric: "unknown",
    context:
      "This case models an ambiguous reading, not a valid tag with both instructions. One square looks crossed out, and another looks as if it has a horizontal line. Entering both shows what the decoder does when the readings conflict.",
    marks: [
      {
        id: "us-extras-no-dry",
        note: "The FTC’s older chart pairs this broad do-not-dry warning with do-not-wash. It is not the crossed-out tumble symbol.",
      },
      {
        id: "us-natural-flat",
        note: "A horizontal line indicates flat drying when that reading is confirmed and does not conflict.",
      },
    ],
    relatedIds: ["us-tumble-none", "us-wash-none"],
    steps: [
      "Look for a circle inside the crossed square. Crossed square with a circle means do not tumble dry; the older crossed square without the circle is a different warning.",
      "Check whether both marks belong to the same part of the garment, especially if it has a removable liner or cover.",
      "If you still cannot reconcile the notes, identify the garment and ask the maker or a professional cleaner. The decoder preserves what you entered but withholds a drying method.",
    ],
    commonMistake:
      "Assuming a prohibition applies only to the dryer because air-drying sounds gentler.",
    unknown:
      "A conflict could come from a faded mark, a separate care instruction for another component, or a misread symbol. The tool cannot decide which.",
    refs: ["ftc"],
  },
  {
    slug: "drip-flat-in-shade",
    category: "Natural drying",
    title: "A soft knit with two horizontal lines and a shade mark",
    question: "Can I hang it under cover to drip dry?",
    answer: "The shade part is right, but hanging is not. This mark says drip dry flat in shade.",
    standard: "iso",
    fabric: "viscose",
    context:
      "The diagonal mark catches your eye, but the two horizontal lines inside the square carry a second instruction. The example also shows a separate do-not-tumble-dry mark.",
    marks: [
      { id: "iso-wash-hand-40", note: "Hand wash only, with water no warmer than 40°C." },
      { id: "iso-tumble-none", note: "Keep it out of the dryer." },
      {
        id: "iso-natural-drip-flat-shade",
        note: "Two horizontal lines mean drip dry flat. The diagonal mark means shade.",
      },
    ],
    relatedIds: ["iso-natural-flat-shade", "iso-natural-drip-line-shade", "iso-natural-drip-flat"],
    steps: [
      "After hand washing, support the garment when moving it. Do not wring it or use a spin cycle to speed up drip drying.",
      "Place it on a flat, supported surface where water can drain without stretching the fabric and keep it out of direct sun.",
      "If the marks are vertical rather than horizontal, recheck the diagram; that changes the drying position.",
    ],
    commonMistake:
      "Reading the shade instruction and missing the difference between ‘drip line’ and ‘drip dry flat’.",
    unknown:
      "This does not give a drying time. Air movement, the fabric and the thickness of the garment all affect it.",
    refs: ["ginetex"],
  },
];

export function clinicDecoderHref(example: ClinicCase) {
  const params = serializeShare(
    example.marks.map(({ id }) => id),
    example.standard,
    example.fabric,
    example.states,
  );
  params.set("demo", "1");
  return `/?${params}#decoder`;
}

export function clinicCasesForSymbol(id: string) {
  return CLINIC_CASES.filter(
    (example) => example.marks.some((mark) => mark.id === id) || example.relatedIds?.includes(id),
  );
}
