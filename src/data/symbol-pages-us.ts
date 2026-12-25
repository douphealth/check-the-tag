import type { SymbolPageText } from "@/lib/symbol-page";

// Own wording of facts published by the U.S. Federal Trade Commission (chart, business guide, 16 CFR 423),
// Whirlpool, GE Appliances, Clorox and the U.S. EPA.
const CHART = { label: "FTC: chart of the ASTM D5489-96c care symbols (PDF)", href: "https://www.ftc.gov/system/files/documents/rules/care-labeling-textile-wearing-apparel-certain-piece-goods/astm_care_symbols_chart.pdf" };
const CAPTIONING = { label: "FTC: Clothes Captioning, complying with the Care Labeling Rule", href: "https://www.ftc.gov/business-guidance/resources/clothes-captioning-complying-care-labeling-rule" };
const RULE = { label: "16 CFR 423.6: the care labeling rule (Cornell law library)", href: "https://www.law.cornell.edu/cfr/text/16/423.6" };
const PRESS = { label: "Whirlpool: what the permanent press cycle does", href: "https://www.whirlpool.com/blog/washers-and-dryers/what-is-permanent-press.html" };

export const US_PAGES: Record<string, SymbolPageText> = {
  "us-washing": {
    description: "All ten U.S. wash tub marks: one to six dots from 30 to 95°C, permanent press, gentle, hand wash and do not wash, plus what the words Machine wash mean by law.",
    lead: "American tubs use dots for heat and lines for the cycle. More dots mean hotter water, more lines mean a gentler cycle.",
    intro: [
      "The dots run from one (cold, 30°C) to six (95°C). You will rarely meet the upper three on clothes, but the set goes that far. The lines are read separately: one for permanent press, two for the delicate cycle.",
      "Symbols are optional in the United States. Many labels use words only, and the words have fixed meanings. Machine wash with no temperature permits hot water up to 145°F, about 63°C, because the rule demands a temperature only when hot water would do harm.",
    ],
    table: {
      caption: "Dots, degrees and the words that go with them",
      head: ["Dots", "Celsius", "Fahrenheit", "Dial"],
      rows: [
        ["One", "30°C", "65 to 85°F", "Cold"],
        ["Two", "40°C", "105°F", "Warm"],
        ["Three", "50°C", "120°F", "Hot"],
        ["Four", "60°C", "140°F", "Hot"],
        ["Five", "70°C", "160°F", "Above most home machines"],
        ["Six", "95°C", "200°F", "Above most home machines"],
      ],
    },
    notes: {
      "us-wash-dots-1": {
        looks: "A tub with one dot.",
        body: [
          "Cold water, up to 85°F. In winter the tap may deliver much less than that, and powder dissolves badly in very cold water; a liquid detergent avoids white traces on dark cloth.",
        ],
      },
      "us-wash-dots-2": {
        looks: "A tub with two dots.",
        body: [
          "Warm water, up to 105°F, a little above body heat. This is where most washer dials say warm. Colours that have not been washed before still deserve a first wash alone.",
        ],
      },
      "us-wash-dots-3": {
        looks: "A tub with three dots.",
        body: [
          "Fifty degrees has no partner in the international set, which jumps from 40 to 60. If you use a machine with European numbers, choose 40 and not 60 for this mark.",
        ],
      },
      "us-wash-dots-4": {
        looks: "A tub with four dots.",
        body: [
          "Hot water up to 140°F, near the 145°F that the rule takes as the top of a normal hot wash. A label reading only Machine wash allows about the same.",
        ],
      },
      "us-wash-dots-5": {
        looks: "A tub with five dots.",
        body: [
          "Up to 160°F. Water of that heat comes from a machine with its own heater or from a laundry service, not from a household tap. A cooler hot wash also respects the mark.",
        ],
      },
      "us-wash-dots-6": {
        looks: "A tub with six dots.",
        body: [
          "Nearly boiling, 200°F. It tells you that the cloth and its dyes withstand institutional washing. For ordinary dirt at home there is no need to go there.",
        ],
      },
      "us-wash-press": {
        looks: "A tub with one line below.",
        body: [
          "Permanent press is a cycle, not a heat. Whirlpool describes it as warm water with a slower spin, so that creases relax and few new ones form, and sells it today under names like Casual or Wrinkle Control. GE adds a longer cool rinse at the end as the main point.",
          "It is gentler than normal but not gentle enough for underwear, sweaters and lace. For the water look for dots or words beside it.",
        ],
      },
      "us-wash-gentle": {
        looks: "A tub with two lines below.",
        body: [
          "The delicate cycle: low spin, little movement and usually cold water in plenty. Lace, silk and knits are the examples Whirlpool gives. A mesh bag helps against snagging but does not turn a normal cycle into a gentle one.",
        ],
      },
      "us-wash-hand": {
        looks: "A tub with a hand in it.",
        body: [
          "The American mark leaves the water open unless dots or words are added. The rule says a label must name a water temperature when hot water would do harm, so read the line of text before you fill the basin. Without one, lukewarm is the careful choice.",
        ],
      },
      "us-wash-none": {
        looks: "A tub crossed out.",
        body: [
          "The words Dryclean only carry the same warning: a maker may use them only with evidence that washing would harm the garment. The plain word Dryclean is weaker. It names one safe method and does not claim that washing fails.",
        ],
      },
    },
    closing: [
      {
        heading: "What silence means on an American label",
        body: [
          "The maker has to give one safe method, either washing or dry cleaning, not every safe method. A label that speaks only of dry cleaning does not prove that water is harmful, and a label that speaks only of washing does not promise that solvents are safe.",
          "Some things carry no permanent label at all: shoes, gloves, hats, belts, neckties and suspenders are outside the rule. For those, the maker's website is the first place to look.",
        ],
      },
    ],
    sources: [CHART, CAPTIONING, RULE, PRESS, { label: "GE Appliances: permanent press cycle on a washer", href: "https://products.geappliances.com/appliance/gea-support-search-content?contentId=17997" }],
  },

  "us-bleaching": {
    description: "U.S. bleach triangles and the exact label words behind them: any bleach, only non-chlorine bleach when needed, and do not bleach, with doses named by Clorox.",
    lead: "Three triangles, and one surprise: when an American label does not mention bleach at all, every bleach is allowed.",
    intro: [
      "The Federal Trade Commission tells makers that they need not mention bleach if any product on the market can be used regularly without harm. So a label with washing and drying words but no bleach line is a permission. International labels work the other way: there a missing mark is simply missing information.",
      "When there is a limit, the wording is fixed. A label that says only Do not use chlorine bleach is not accepted, because it leaves open whether the other kind is safe.",
    ],
    table: {
      caption: "Words, triangle and meaning",
      head: ["Words on the label", "Triangle", "You may use"],
      rows: [
        ["Bleach when needed, or no bleach line", "Empty", "Chlorine or oxygen bleach"],
        ["Only non-chlorine bleach, when needed", "Two slanted lines", "Oxygen bleach only"],
        ["Do not bleach, No bleach", "Filled and crossed out", "Neither"],
      ],
    },
    notes: {
      "us-bleach-any": {
        looks: "An empty triangle.",
        body: [
          "For chlorine bleach Clorox names a third of a cup in a standard washer and a quarter of a cup in a high-efficiency one, thinned with a quart of water or put in the dispenser, never poured on cloth. In a standard washer it goes in about five minutes after the cycle starts, so that the detergent works first.",
        ],
      },
      "us-bleach-oxygen": {
        looks: "A triangle with two slanted lines inside.",
        body: [
          "The packet should say non-chlorine, oxygen or colour-safe. The active part is hydrogen peroxide or something that releases it. It brightens and lifts stains but does not disinfect, so do not count on it after an illness in the house.",
        ],
      },
      "us-bleach-none": {
        looks: "A dark triangle crossed out.",
        body: [
          "The older U.S. chart draws this triangle filled in black, which can look like a warning sign at small size. It covers both kinds of bleach. A detergent advertised with bleach or with oxygen is out as well; choose one that names neither.",
        ],
      },
    },
    closing: [
      {
        heading: "Where bleach does harm even when allowed",
        body: [
          "A permission is written for regular, correct use. Too much product, an undiluted splash or an hour of soaking are not regular use. Wool, silk, mohair, leather and spandex are named by Clorox as materials to keep away from chlorine altogether, so a triangle without limits on such a garment is worth a second look at the fibre line.",
        ],
      },
    ],
    sources: [CHART, CAPTIONING, { label: "Clorox: how to use bleach in laundry", href: "https://www.clorox.com/learn/how-to-use-bleach-in-laundry/" }, { label: "Clorox: chlorine and non-chlorine bleach compared", href: "https://www.clorox.com/learn/difference-between-chlorine-and-non-chlorine-bleach/" }],
  },

  "us-tumble-drying": {
    description: "Eight U.S. dryer marks: any heat, high, medium, low, air only, permanent press, gentle and do not tumble dry, with the dryer setting that matches each.",
    lead: "Empty circle, dots or a filled circle: the American dryer marks set the heat inside the circle and the cycle in the lines below.",
    intro: [
      "This set is finer than the international one. It has three levels of heat, a mark for no heat at all and two cycle lines. Heat and cycle can stand together, for instance one dot with two lines: low heat on the gentle cycle.",
      "In words, Tumble dry with nothing after it allows any heat. If heat did harm, the label would have to say so.",
    ],
    table: {
      caption: "From the circle to the button",
      head: ["Circle", "Heat", "Button on the dryer"],
      rows: [
        ["Empty", "Any", "Your choice"],
        ["Three dots", "High", "High, heavy duty, cottons"],
        ["Two dots", "Medium", "Medium, permanent press"],
        ["One dot", "Low", "Low, delicates"],
        ["Filled black", "None", "Air only, air fluff"],
      ],
    },
    notes: {
      "us-tumble-any": {
        looks: "A square with an empty circle.",
        body: [
          "No limit from the maker. That is not a recommendation for the hottest button: lower heat simply takes longer and is kinder to elastic and prints. Choose by the most sensitive piece in the drum.",
        ],
      },
      "us-tumble-high": {
        looks: "A square with a circle and three dots.",
        body: [
          "High heat is safe for the garment as sold. A decoration you added, such as an iron-on patch, was never part of the maker's test. Take the load out when it is dry rather than letting the timer run on.",
        ],
      },
      "us-tumble-medium": {
        looks: "A square with a circle and two dots.",
        body: [
          "Two dots mean medium here but normal, the highest level, on an international label. Check which system you hold before you copy the setting. On many dryers permanent press is the medium programme.",
        ],
      },
      "us-tumble-low": {
        looks: "A square with a circle and one dot.",
        body: [
          "Low heat, often called delicates. Drying takes noticeably longer, so dry fewer pieces at a time instead of turning the dial up. A sensor programme set to less dry stops before the cloth is baked.",
        ],
      },
      "us-tumble-no-heat": {
        looks: "A square with a black circle.",
        body: [
          "Room air and movement, nothing else. It suits pieces that must be shaken loose but would melt or shrink when warm. It hardly dries a soaked garment; expect to finish it on a rack.",
        ],
      },
      "us-tumble-press": {
        looks: "A square with a circle and one line below.",
        body: [
          "Medium heat followed by a cool-down. Whirlpool gives about 135°F for its own dryers and says other makes differ. The cool part at the end is what keeps creases from setting, so do not stop the machine early, and take the clothes out when it ends.",
        ],
      },
      "us-tumble-gentle": {
        looks: "A square with a circle and two lines below.",
        body: [
          "Less movement and, on most dryers, low heat. The mark itself is about the cycle; dots in the circle settle the heat. Close zips and turn knits inside out so that pieces do not rub each other.",
        ],
      },
      "us-tumble-none": {
        looks: "A square with a circle, crossed out.",
        body: [
          "The drum is banned with and without heat. American labels do not need this mark when they already name another way: Dry flat alone is enough, and the rule does not ask the maker to add a warning against the dryer. So treat a flat or line instruction as the only method given.",
        ],
      },
    },
    closing: [
      {
        heading: "Signs of a wrong setting",
        body: [
          "Clothes that are too hot to hold, a waistband that ripples or a print that sticks to itself all mean the heat was too high for that piece, whatever the dial said. Clothes that come out creased and barely dry usually mean an overfull drum, not too little heat.",
          "Dryer drums are larger than washer drums because the load needs room to fall. Half full is a better start than full.",
        ],
      },
    ],
    sources: [CHART, CAPTIONING, RULE, PRESS],
  },

  "us-natural-drying": {
    description: "U.S. line dry, drip dry, dry flat and shade marks, plus the older do not wring and do not dry warnings, and how they differ from international labels.",
    lead: "A curve for the line, three strokes for drip drying, a level stroke for flat, and two older warnings that still turn up.",
    intro: [
      "The American pictures are more literal than the international ones. The curve at the top of the square is a sagging clothesline. Three upright strokes are falling drops. One level stroke is a garment lying down. Strokes in the corner mean shade.",
      "The confusion comes with mixed wardrobes. One upright line hangs and two drip on an international label; neither exists here.",
    ],
    table: {
      caption: "The same instruction in both systems",
      head: ["Instruction", "U.S. drawing", "International drawing"],
      rows: [
        ["Hang to dry", "Curve at the top", "One upright line"],
        ["Hang dripping wet", "Three upright lines", "Two upright lines"],
        ["Lay flat", "One level line", "One level line"],
        ["In the shade", "Strokes in the corner", "One stroke in the corner"],
      ],
    },
    notes: {
      "us-natural-line": {
        looks: "A square with a curved line across the top.",
        body: [
          "Hang the damp garment from a line or bar, indoors or out. The words are Line dry. A normal spin beforehand is fine unless the tub or a warning says otherwise.",
        ],
      },
      "us-natural-drip": {
        looks: "A square with three upright lines.",
        body: [
          "Drip dry means hang it wet, without wringing, and shape it by hand while the water runs off. A plastic hanger is better than metal or bare wood, which can mark wet cloth.",
        ],
      },
      "us-natural-flat": {
        looks: "A square with one level line.",
        body: [
          "For pieces that would lengthen on a hanger. Older labels may say Block to dry, which adds a step: measure or trace the garment before washing and ease it back to that outline while it dries.",
        ],
      },
      "us-natural-line-shade": {
        looks: "A square with a curved line and strokes in the corner.",
        body: [
          "Hang it, but where no sun reaches it. A covered porch, a cellar or a bathroom all count. If the only line is outside, dry on an overcast day or turn the garment inside out and move it before the sun comes round.",
        ],
      },
      "us-natural-flat-shade": {
        looks: "A square with one level line and strokes in the corner.",
        body: [
          "Lying down and out of the sun, typically for dyed knits. Keep it off the car hood, the lawn and the window seat. A net over the bathtub is flat, shaded and may drip.",
        ],
      },
      "us-extras-no-wring": {
        looks: "A twisted cloth, crossed out.",
        body: [
          "Twisting puts the whole force on a few threads. Press the water out against the side of the basin, then roll the piece in a dry towel and lean on the roll. Many labels print Do not wring in words next to a hand-wash line.",
        ],
      },
      "us-extras-no-dry": {
        looks: "A plain square, crossed out.",
        body: [
          "A rare one. In the FTC chart it belongs with Do not wash: a garment that must not get wet has nothing to dry. If you see it on something washable, the label contradicts itself, so look for the printed words or ask the maker.",
        ],
      },
    },
    closing: [
      {
        heading: "Drying indoors without a smell",
        body: [
          "A musty smell is a sign of slow drying. Leave a hand's width between pieces, open a window or run a fan, and turn thick seams outward. Flat pieces need turning once, since the side on the towel stays wet longest.",
        ],
      },
    ],
    sources: [CHART, CAPTIONING, RULE],
  },

  "us-ironing": {
    description: "One, two and three dots in the U.S. iron: 110, 150 and 200°C or 230, 300 and 390°F, plus the crossed-out steam mark and when a label may leave ironing out.",
    lead: "The American iron runs a little cooler than the international one: 230, 300 and 390°F for one, two and three dots.",
    intro: [
      "Dots set the heat, and lines of steam under the iron, when crossed out, forbid the steam. The two are separate marks, so a label can give a heat and ban the steam in the same picture.",
      "If nothing is said about ironing, the rule offers two readings. Either the garment does not need ironing in normal use, or a hot iron does it no harm. Where a touch-up could cause damage the maker must warn, for example with Do not iron or Cool iron, if needed.",
    ],
    table: {
      caption: "American and international iron temperatures",
      head: ["Dots", "U.S. chart", "International", "Words on U.S. labels"],
      rows: [
        ["One", "110°C / 230°F", "120°C / 248°F", "Cool iron"],
        ["Two", "150°C / 300°F", "160°C / 320°F", "Warm iron"],
        ["Three", "200°C / 390°F", "210°C / 410°F", "Hot iron"],
      ],
    },
    notes: {
      "us-iron-dots-1": {
        looks: "An iron with one dot.",
        body: [
          "The coolest usable setting. If the dial of your iron shows words, start at the lowest and wait a few minutes when you turn down from cotton, because the sole holds its heat. Test on a seam allowance: the iron should glide, not drag.",
        ],
      },
      "us-iron-dots-2": {
        looks: "An iron with two dots.",
        body: [
          "Medium heat, 300°F. On mixed cloth this is often the limit set by the synthetic part, even when the rest is cotton. Iron from the inside where there is a print and stop short of the edges of the design.",
        ],
      },
      "us-iron-dots-3": {
        looks: "An iron with three dots.",
        body: [
          "Hot, up to 390°F. Heavy cotton and linen need it to lose their folds. Keep the iron moving, and leave zips, buttons and elastic edges out, since the dots speak for the cloth.",
        ],
      },
      "us-iron-no-steam": {
        looks: "Steam lines below an iron, crossed out.",
        body: [
          "The mark bans moisture from the iron and is not a heat level. Also skip the spray button and the damp press cloth. On a dry-clean label the same wish appears as No steam, addressed to the presser.",
        ],
      },
      "us-iron-none": {
        looks: "An iron crossed out.",
        body: [
          "The maker needs evidence for this warning, so take it seriously. Folding the piece while it is still slightly damp and smoothing it by hand prevents most creases. A travel press or a hair straightener is an iron by another name.",
        ],
      },
    },
    closing: [
      {
        heading: "Small habits that save clothes",
        body: [
          "Sort the ironing by dots and begin with the coolest. Clean a sticky sole before a white shirt meets it. If an iron-on repair is on the garment, its heat limit is on its own packet and may be lower than the label.",
        ],
      },
    ],
    sources: [CHART, CAPTIONING, RULE],
  },

  "us-dry-cleaning": {
    description: "A, P and F on U.S. labels, the crossed circle, and the small strokes around the circle, with what Dryclean, Dryclean only and Professionally dryclean mean by law.",
    lead: "The circle speaks to the cleaner. The words next to it, Dryclean or Dryclean only, speak to you.",
    intro: [
      "The American letters are not the international ones. A allows any solvent, P any except trichloroethylene, F only petroleum solvents. Small strokes at four places around the circle add limits: a shorter cycle, less moisture, lower drying heat or no steam in finishing.",
      "Behind the simple word Dryclean stands a defined process: machine cleaning with added moisture up to 75 percent relative humidity, hot tumble drying up to 160°F and finishing with steam. If any part of that would harm the garment, the label must say which.",
    ],
    table: {
      caption: "Three wordings that sound alike",
      head: ["Words", "What they say", "May it be washed?"],
      rows: [
        ["Dryclean", "The normal process is safe", "Not stated"],
        ["Dryclean only", "Safe to dry clean, and washing does harm", "No"],
        ["Professionally dryclean, with a note", "Safe only when the process is changed as noted", "Not stated"],
      ],
    },
    notes: {
      "us-dryclean-a": {
        looks: "A circle with the letter A.",
        body: [
          "Any solvent on the market. It is the older American letter and has no partner in today's international set. For you it means that every ordinary cleaner can take the garment, and that no special request is needed at the counter.",
        ],
      },
      "us-dryclean-p": {
        looks: "A circle with the letter P.",
        body: [
          "All solvents but trichloroethylene. Perchloroethylene, the best-known one, is being phased out of American dry cleaning over ten years under an EPA rule of December 2024, which the agency opened for reconsideration in 2025. Shops are moving to other solvents, and this letter allows those too.",
        ],
      },
      "us-dryclean-f": {
        looks: "A circle with the letter F.",
        body: [
          "Petroleum solvent only. In words the label would read Dryclean, petroleum solvent. Ask the shop what is in its machine; the person at the counter may have to check, and that question is worth the wait.",
        ],
      },
      "us-dryclean-none": {
        looks: "A circle crossed out.",
        body: [
          "No solvent process. When a tub is crossed out on the same label, the maker found no safe way at all; the FTC lets such garments be sold, but only with the words Do not wash, Do not dryclean. Airing, brushing and spot care with a barely damp cloth are then what remains.",
        ],
      },
    },
    closing: [
      {
        heading: "Asking for another method",
        body: [
          "A cleaner may agree to wash something labelled for dry cleaning, or the reverse, but may ask you to sign that you know the risk. The label protects you only for the method it names.",
          "If a garment is ruined although it was cleaned as labelled, keep the label and the receipt and go back to the seller or maker first. The care instruction has to rest on evidence, and that is theirs to answer for.",
        ],
      },
    ],
    sources: [CHART, CAPTIONING, RULE, { label: "U.S. EPA: risk management for perchloroethylene", href: "https://www.epa.gov/assessing-and-managing-chemicals-under-tsca/risk-management-perchloroethylene-pce" }],
  },
};
