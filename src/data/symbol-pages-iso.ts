import type { SymbolPageText } from "@/lib/symbol-page";

// Own wording of facts published by GINETEX (public guide to the ISO 3758:2023 marks),
// Woolmark, Clorox, Whirlpool, the U.S. EPA and the Connecticut environment department.
const GINETEX = { label: "GINETEX: guide to the care symbols under ISO 3758:2023", href: "https://www.ginetex.net/gb/labelling/care-symbols.asp" };
const GINETEX_LABEL = { label: "GINETEX: how care labelling works", href: "https://www.ginetex.net/en/care-labelling/" };

export const ISO_PAGES: Record<string, SymbolPageText> = {
  "international-washing": {
    description: "All 13 international wash tub marks on one page: 30 to 95°C, one or two bars, hand wash and do not wash, with drum fill, spin and typical fabrics for each.",
    lead: "The number in the tub is the hottest water allowed. The lines under the tub say how gently the machine must move.",
    intro: [
      "Read the tub in two passes. First the number: 30, 40, 60, 70 or 95 is a maximum in degrees Celsius, so a cooler programme is always inside the rule. Then the space under the tub. Nothing there means a normal programme. One line asks for less movement, two lines for very little.",
      "A mark is set for the most sensitive part of the garment, not for the main cloth. That is why a cotton shirt with a delicate trim can carry a milder tub than you expect. It also makes no promise about dirt: the label says what the item survives, not that every stain comes out.",
    ],
    table: {
      caption: "Water, movement and load at a glance",
      head: ["Mark", "Hottest water", "Drum and spin", "Often found on"],
      rows: [
        ["95", "95°C / 203°F", "Fill the drum completely", "Cotton and linen that stand boiling"],
        ["70", "70°C / 158°F", "Fill the drum completely", "The same, washed with less energy"],
        ["60", "60°C / 140°F", "Normal programme", "Coloured cotton, modal, polyester, mixed cloth"],
        ["60, one line", "60°C / 140°F", "At most two thirds full, short spin", "Easy-care colours"],
        ["40", "40°C / 104°F", "Normal programme", "Dark cotton, polyester, mixed cloth"],
        ["40, one line", "40°C / 104°F", "Smaller load, short spin or none", "Modal, viscose, synthetics"],
        ["40, two lines", "40°C / 104°F", "At most one third full", "Machine-washable wool"],
        ["30", "30°C / 86°F", "Normal programme", "Dark cotton, polyester, mixed cloth"],
        ["30, one line", "30°C / 86°F", "Smaller load, short spin or none", "Modal, viscose, synthetics"],
        ["30, two lines", "30°C / 86°F", "Much smaller load", "Machine-washable wool"],
      ],
    },
    notes: {
      "iso-wash-30-normal": {
        looks: "A tub with 30 inside and no line below.",
        body: [
          "Usual on dark cotton, polyester and mixed cloth, where the maker wants to protect the colour but sees no reason to slow the machine. Any everyday programme fits as long as its temperature can be held at 30°C or below.",
          "Since cold water is allowed, the choice between cold and 30°C is about dirt and detergent, not about safety for the garment.",
        ],
      },
      "iso-wash-30-mild": {
        looks: "A tub with 30 inside and one line below.",
        body: [
          "GINETEX names modal, viscose, polyacryl, polyester and polyamide as typical. Put fewer pieces in than for a cotton wash and leave the spin out or keep it short. The reason is creasing: wet synthetic and viscose cloth pressed against the drum keeps its folds.",
        ],
      },
      "iso-wash-30-very-mild": {
        looks: "A tub with 30 inside and two lines below.",
        body: [
          "The mark of machine-washable wool. Movement is what turns wool into felt, so the programme must hardly move the load, and the load itself should be much smaller than usual. A programme called wool is the normal match; if yours has another name, the manual says which one has the least movement.",
        ],
      },
      "iso-wash-40-normal": {
        looks: "A tub with 40 inside and no line below.",
        body: [
          "The standard coloured wash for darker cotton, polyester and mixtures. No special limit on load or spin comes with it. If one piece in the basket carries 30 and the rest 40, the whole load runs at 30.",
        ],
      },
      "iso-wash-40-mild": {
        looks: "A tub with 40 inside and one line below.",
        body: [
          "Fine laundry in modal, viscose, polyacryl, polyester or polyamide. Use a prewash only when the pieces are really heavily soiled, because it adds movement that the line is meant to save. Spin briefly or not at all and hang up at once.",
        ],
      },
      "iso-wash-40-very-mild": {
        looks: "A tub with 40 inside and two lines below.",
        body: [
          "Also a wool mark, ten degrees warmer. Here the guide gives a measure you can see: the drum should be no more than one third full. Woolmark describes the matching setting as the wool programme, usually a gentle action at 40°C, with a mild neutral detergent.",
        ],
      },
      "iso-wash-60-normal": {
        looks: "A tub with 60 inside and no line below.",
        body: [
          "For coloured pieces in cotton, modal, polyester or mixtures that would not stand a boil wash. Warmer water brings shrinking and colour loss closer, which is why the number must not be passed even once.",
        ],
      },
      "iso-wash-60-mild": {
        looks: "A tub with 60 inside and one line below.",
        body: [
          "The easy-care version of the 60 wash: hot enough for shirts and table linen, but with the drum at most two thirds full and the spin kept short so that the finish stays smooth. Prewash only for heavy soil.",
        ],
      },
      "iso-wash-70-normal": {
        looks: "A tub with 70 inside and no line below.",
        body: [
          "White, dyed or printed cotton and linen that could also be boiled. GINETEX lists 70°C as the way to do that job with less energy. Treat stubborn stains by hand first and fill the drum, since these sturdy cloths do not need the extra room.",
        ],
      },
      "iso-wash-95-normal": {
        looks: "A tub with 95 inside and no line below.",
        body: [
          "The hottest mark there is, for cotton and linen that stand boiling. It is a permission, not advice: a 60°C wash of the same sheet is also correct. Keep anything with elastic, a print of unknown quality or a lower number out of this load.",
        ],
      },
      "iso-wash-hand-40": {
        looks: "A tub with a hand in it, with 40 as the limit.",
        body: [
          "Dissolve a fine detergent in plenty of water before the garment goes in. Let the cloth float and move it gently; rubbing, pulling and wringing are the three things to avoid. Rinse well, press the water out with flat hands and pull the piece back into shape.",
          "Coloured pieces should be finished quickly. Left lying wet in a heap, one part can stain another.",
        ],
      },
      "iso-wash-hand-ambient": {
        looks: "A tub with a hand in it and the mark for ambient water.",
        body: [
          "The same careful method as for the 40°C hand wash, but with water at room temperature, around 20 to 30°C. That feels cool to the hand, not warm. Do not add hot water to help the detergent; dissolve it in a separate cup of warm water and let that cool instead.",
        ],
      },
      "iso-wash-none": {
        looks: "A tub crossed out.",
        body: [
          "There are two quite different reasons for it. The article may be sensitive to any treatment in water, or it may simply be too large for a household machine. Either way no cold soak and no quick hand wash. The circles further along the label say what a cleaner may do.",
        ],
      },
    },
    closing: [
      {
        heading: "When washing goes wrong",
        body: [
          "Shrinking usually comes from heat, movement or both. Before you blame the number, look at the line below it: a wool sweater washed at the right 30°C but in a cotton programme had the right water and the wrong movement.",
          "Mixed baskets follow the strictest label. Take the lowest number, the highest count of lines and the smallest load of all the pieces, or wash in two loads.",
        ],
      },
      {
        heading: "If the tub is missing",
        body: [
          "No tub means no information, not free choice. Look for a written line on the back of the label or on a second label near the seam, and treat the piece as the most delicate fibre in it until the maker answers.",
        ],
      },
    ],
    sources: [GINETEX, GINETEX_LABEL, { label: "Woolmark: how to wash wool", href: "https://www.woolmark.com/care/how-to-wash-wool/" }],
  },

  "international-bleaching": {
    description: "The three international triangle marks: any bleach, oxygen bleach only, and no bleach at all, with the products each one allows and the detergents that already contain bleach.",
    lead: "The triangle is about bleach only. It says nothing about ordinary detergent, water or heat.",
    intro: [
      "Two families of bleach matter here. Chlorine bleach is sodium hypochlorite, the liquid household bleach. Oxygen bleach works with hydrogen peroxide or with powders that release it, such as sodium percarbonate, and is often sold as colour-safe.",
      "The trap is the detergent itself. According to GINETEX, universal detergents contain oxygen bleach. A garment with a crossed triangle therefore needs a detergent that says it is free of bleach, even if you never buy a bottle called bleach.",
      "This is also the mark people read worst. In a 2016 survey for GINETEX with 6,000 people in six European countries, 39 percent did not know what the triangle means.",
    ],
    table: {
      caption: "Which product fits which triangle",
      head: ["Product", "Empty triangle", "Two lines", "Crossed out"],
      rows: [
        ["Chlorine bleach (sodium hypochlorite)", "Allowed", "No", "No"],
        ["Oxygen bleach (hydrogen peroxide, percarbonate)", "Allowed", "Allowed", "No"],
        ["Universal detergent with oxygen bleach", "Allowed", "Allowed", "No"],
        ["Detergent without bleach", "Allowed", "Allowed", "Allowed"],
      ],
    },
    notes: {
      "iso-bleach-any": {
        looks: "An empty triangle.",
        body: [
          "Both families are permitted. That still leaves the dose and the fabric to you: Clorox tells users never to put undiluted bleach on cloth and to keep it away from wool, silk, mohair, leather, spandex and colours that are not fast.",
          "If you have not bleached the piece before, try a drop of the diluted product on an inside seam, wait a minute, rinse and dry it. A change of colour there settles the question.",
        ],
      },
      "iso-bleach-oxygen": {
        looks: "A triangle with two slanted lines inside.",
        body: [
          "Common on colours and on whites with stretch in them. Oxygen products lift dull stains with less risk to dye and fibre than chlorine, but they work more slowly and whiten less. Soaking time on the packet matters more here than a bigger dose.",
        ],
      },
      "iso-bleach-none": {
        looks: "A triangle crossed out.",
        body: [
          "Read the list on the detergent box as well as on the stain remover. Products for colours or for wool and silk are often made without bleach, but the packet has to say so. A white garment can carry this mark too; whiteness is no permission.",
        ],
      },
    },
    closing: [
      {
        heading: "What bleach damage looks like",
        body: [
          "Chlorine on wool, silk or elastic weakens the fibre itself, so the harm can show later as thin spots or lost stretch. On dyes it shows at once as pale or orange patches that no wash brings back. Whirlpool adds that chlorine bleach used too often wears even tough cotton.",
          "Never mix bleach with another cleaning product to make it stronger.",
        ],
      },
    ],
    sources: [
      GINETEX,
      { label: "GINETEX: membership page with the 2016 survey figures", href: "https://www.ginetex.net/thematique/GB/textile/how-to-join-ginetex" },
      { label: "Clorox: chlorine and non-chlorine bleach compared", href: "https://www.clorox.com/learn/difference-between-chlorine-and-non-chlorine-bleach/" },
      { label: "Whirlpool: chlorine bleach and oxygen bleach", href: "https://www.whirlpool.com/blog/washers-and-dryers/chlorine-bleach-vs-oxygen-bleach.html" },
    ],
  },

  "international-tumble-drying": {
    description: "Two dots, one dot or crossed out: what the international dryer marks allow, at 80°C and 60°C outlet air, and what to do when the label has no dryer mark.",
    lead: "A circle in a square is the tumble dryer. The dots are the heat, counted at the air that leaves the drum.",
    intro: [
      "Only three marks exist in this system. The temperatures behind them, 80°C and 60°C, are those of the air coming out of the drum, so you will not find them on the dial. The dryer's own names, such as normal and low or gentle, are what you match.",
      "Lines inside the square without a circle are something else: they describe drying on a line or flat, and stand on their own page.",
    ],
    table: {
      caption: "The three dryer marks side by side",
      head: ["Mark", "Outlet air", "Load", "Dryer setting to look for"],
      rows: [
        ["Two dots", "Up to 80°C / 176°F", "Normal load", "Normal"],
        ["One dot", "Up to 60°C / 140°F", "Shorter treatment", "Low, gentle or synthetics"],
        ["Crossed out", "None", "Keep it out of the drum", "None, not even cool air"],
      ],
    },
    notes: {
      "iso-tumble-normal": {
        looks: "A square with a circle and two dots.",
        body: [
          "Drying with a normal load at up to 80°C without further limits. Taking clothes out while the seams are still slightly damp is gentler than running the drum until everything is hot.",
        ],
      },
      "iso-tumble-low": {
        looks: "A square with a circle and one dot.",
        body: [
          "GINETEX asks for caution here in two ways: less heat, up to 60°C, and less time. A full normal programme at low heat misses the second half of the rule. Set the time short, check, and add a few minutes if needed.",
          "Some wool garments may carry it. Woolmark says those labelled for tumble drying can go in on low heat or on a programme for wool or delicates.",
        ],
      },
      "iso-tumble-none": {
        looks: "A square with a circle, crossed out.",
        body: [
          "The drum is ruled out, not drying as such. Somewhere on the same label there may be a second square with lines that says hang or lay flat. When there is none, a flat towel away from heat and sun is the careful choice for knitwear, a hanger for woven pieces.",
        ],
      },
    },
    closing: [
      {
        heading: "No dryer mark on the label",
        body: [
          "The guide has a rule of thumb for this. The harsher the washing and ironing the label allows, the easier the drying will be; the milder those two are, the more care the drying needs. A shirt with 60 and three iron dots is a different case from a blouse with 30, two lines and one dot.",
          "If you are unsure, line drying costs only time, while a shrunken garment cannot be undone.",
        ],
      },
      {
        heading: "What too much heat does",
        body: [
          "Cotton draws in, elastic loses its pull, prints crack and synthetic cloth takes on creases that stay. The first sign is often length: hold the piece against one of the same size before you repeat the programme.",
        ],
      },
    ],
    sources: [GINETEX, { label: "Woolmark: how to dry wool", href: "https://www.woolmark.com/care/how-to-dry-wool/" }],
  },

  "international-natural-drying": {
    description: "Eight international marks for drying without a machine: line, drip line, flat and drip flat, each in the open or in the shade, with the garments they are meant for.",
    lead: "A square with lines and no circle means drying without a machine. Upright lines hang, lying lines lie flat.",
    intro: [
      "Three small signs build all eight marks. The direction of the line gives the position: upright for hanging, level for lying. The number gives the water: one line after a spin, two lines dripping wet without a spin. A slanted stroke in the corner adds shade.",
      "The marks matter most for knitwear. A wet sweater on a hanger carries the weight of its own water and grows longer; the same sweater on a towel dries in its shape.",
    ],
    table: {
      caption: "How the eight marks are put together",
      head: ["Lines in the square", "In the open", "With the corner stroke"],
      rows: [
        ["One upright", "Hang after spinning", "Hang after spinning, no sun"],
        ["Two upright", "Hang dripping wet", "Hang dripping wet, no sun"],
        ["One level", "Lay flat after spinning", "Lay flat after spinning, no sun"],
        ["Two level", "Lay flat dripping wet", "Lay flat dripping wet, no sun"],
      ],
    },
    notes: {
      "iso-natural-line": {
        looks: "A square with one upright line.",
        body: [
          "For everything whose colour does not mind light. Shake each piece out after the spin and hang it by the strongest edge: shirts from the hem, trousers from the waistband. Pegs on shoulders leave marks.",
        ],
      },
      "iso-natural-drip-line": {
        looks: "A square with two upright lines.",
        body: [
          "No spin at all. GINETEX gives the reason together with the example: large colourfast textiles that should dry without wrinkles, such as curtains. The weight of the water pulls the cloth smooth. Put a tub or towels below, or hang it over the bath.",
        ],
      },
      "iso-natural-flat": {
        looks: "A square with one level line.",
        body: [
          "Meant for heavy pieces with fast colours. A rack with a net is quicker than a table because air reaches both sides. On a table, change the towel below once it is wet and turn the piece over.",
        ],
      },
      "iso-natural-drip-flat": {
        looks: "A square with two level lines.",
        body: [
          "Colourfast but delicate textiles. Lift the piece out of the water with both arms so that it never hangs from one point, and lay it on something that can get soaked. A dry towel rolled up with it takes out the first litre without a twist.",
        ],
      },
      "iso-natural-line-shade": {
        looks: "A square with one upright line and a slanted stroke in the corner.",
        body: [
          "The colour is the reason: this is for textiles that are not lightfast, with silk as the example. Shade also means away from a sunny window. Turning the piece inside out helps, but does not replace the shade.",
        ],
      },
      "iso-natural-drip-line-shade": {
        looks: "A square with two upright lines and a slanted stroke in the corner.",
        body: [
          "Delicate cloth like silk that would crease in a spin and fade in the sun. A shower rail in a room with an open door does both jobs. Do not press the fold lines out with your fingers while it is wet; let the water do it.",
        ],
      },
      "iso-natural-flat-shade": {
        looks: "A square with one level line and a slanted stroke in the corner.",
        body: [
          "The classic for woollen and other delicate pieces. Woolmark advises a white or pale towel that does not shed lint, and patting the garment into its size while it is damp. A radiator is out: the part on top dries first and can change colour.",
        ],
      },
      "iso-natural-drip-flat-shade": {
        looks: "A square with two level lines and a slanted stroke in the corner.",
        body: [
          "The most careful of the eight, with woollen jackets as the example. Nothing is spun, nothing hangs, nothing stands in the sun. Plan a full day and a waterproof surface, and set the shoulders and lapels by hand at the start, because that is how they will dry.",
        ],
      },
    },
    closing: [
      {
        heading: "Mistakes that are easy to make",
        body: [
          "Counting lines on a U.S. label with this key. There, hanging is a curved line at the top of the square and three upright lines mean drip drying. Two upright lines exist only in the international set.",
          "Spinning a piece with two lines. Creases set by the spin are the very thing the second line is there to prevent.",
        ],
      },
    ],
    sources: [GINETEX, { label: "Woolmark: how to dry wool", href: "https://www.woolmark.com/care/how-to-dry-wool/" }],
  },

  "international-ironing": {
    description: "One, two or three dots in the international iron: 120, 160 and 210°C, with the matching dial setting, steam or no steam, and when a press cloth is needed.",
    lead: "Dots are heat: one for 120°C, two for 160°C, three for 210°C at the sole of the iron.",
    intro: [
      "Set the iron by the label, not by the fibre. GINETEX is plain about this, because a finish, a print or a coating can make a cotton shirt less heat-proof than cotton is. The fibre name on the dial is only a help when no label is left.",
      "Be careful with raised patterns and applied decoration even at the right temperature. They touch the sole first and flatten or stick.",
    ],
    table: {
      caption: "Dots, heat and steam",
      head: ["Dots", "Sole of the iron", "Dial name", "Steam"],
      rows: [
        ["One", "120°C / 248°F", "Acrylic, nylon, acetate", "Risky"],
        ["Two", "160°C / 320°F", "Wool, silk, polyester, viscose", "Yes"],
        ["Three", "210°C / 410°F", "Cotton, linen", "Yes"],
      ],
    },
    notes: {
      "iso-iron-dots-1": {
        looks: "An iron with one dot.",
        body: [
          "For acrylic, nylon and acetate. A steam iron can do lasting harm here, so the dry setting is the safer habit even when steam is not crossed out. Turn shiny or pressure-sensitive pieces inside out or lay a cloth between.",
        ],
      },
      "iso-iron-dots-2": {
        looks: "An iron with two dots.",
        body: [
          "The setting for wool, silk, polyester and viscose. Work under a slightly damp cloth and let the heat do the job: heavy pressure makes wool shine. Woolmark suggests laying the piece flat for about five minutes afterwards, before it is folded or hung.",
        ],
      },
      "iso-iron-dots-3": {
        looks: "An iron with three dots.",
        body: [
          "Cotton and linen, best ironed while still damp; if they have dried out, sprinkle or spray them. Even here a dark or shiny cloth is safer from the inside, since the hot sole can leave a gloss on seams and edges.",
        ],
      },
      "iso-iron-no-steam": {
        looks: "An iron with one dot and crossed-out steam below.",
        body: [
          "Two limits in one mark: at most 120°C, and dry. Empty the tank or switch the steam off before you start, since drops from a filled iron count as steam. A hand steamer is no way round it, because the moisture is what does the damage.",
        ],
      },
      "iso-iron-none": {
        looks: "An iron crossed out.",
        body: [
          "The guide expects irreversible change if an iron is used. For creases, hang the piece in a dry room on a wide hanger and smooth it by hand while it is damp after the next permitted wash. If it has to be sharp, ask the maker or a cleaner.",
        ],
      },
    },
    closing: [
      {
        heading: "Reading the damage",
        body: [
          "A shiny patch is fibre pressed flat: too much weight or no cloth between. A yellow or brown patch is scorching: too hot or too long in one place. A stiff, glassy spot is melted synthetic, and that cannot be repaired.",
          "Iron the pieces with one dot first and go up from there. An iron heats faster than it cools.",
        ],
      },
      {
        heading: "One dot is not the same everywhere",
        body: [
          "The older U.S. chart sets its three dots at 110, 150 and 200°C, ten degrees below the international ones. On an unknown label take the lower figure.",
        ],
      },
    ],
    sources: [GINETEX, { label: "Woolmark: how to iron wool", href: "https://www.woolmark.com/care/how-to-iron-wool/" }],
  },

  "international-dry-cleaning": {
    description: "P, F, the line under the circle and the crossed circle explained: which solvents each mark allows, what to tell the cleaner and what it means for stain removers at home.",
    lead: "The letter in the circle is a note to the cleaner about solvents. For you it also decides which stain removers are safe.",
    intro: [
      "Dry cleaning washes clothes in a solvent instead of water. P covers perchloroethylene and hydrocarbons, F only the hydrocarbons, which are milder. The letters choose the solvent; the line under the circle limits the process, that is the added moisture, the movement and the drying heat.",
      "You do not have to know the chemistry, but the letter has one use at home: spot removers from the shop often contain solvent too.",
    ],
    table: {
      caption: "What the letter means for the cleaner and for you",
      head: ["Mark", "Solvents", "Process", "Solvent spot remover at home"],
      rows: [
        ["P", "Perchloroethylene, hydrocarbons", "Normal", "With care, after a hidden test"],
        ["P, one line", "Perchloroethylene, hydrocarbons", "Mild", "With care, after a hidden test"],
        ["F", "Hydrocarbons only", "Normal", "No"],
        ["F, one line", "Hydrocarbons only", "Mild", "No"],
        ["Crossed out", "None", "None", "No"],
      ],
    },
    notes: {
      "iso-dryclean-p": {
        looks: "A circle with the letter P.",
        body: [
          "The widest permission in this group. The solvent behind the letter is on its way out in the United States: the EPA rule of December 2024 ends the use of perchloroethylene in dry cleaning over ten years, and the agency has been reconsidering the rule since July 2025. The mark still works, because it covers hydrocarbons as well.",
        ],
      },
      "iso-dryclean-p-mild": {
        looks: "A circle with the letter P and one line below.",
        body: [
          "Same solvents, but with strict limits on moisture, movement or drying temperature. A lined jacket can need it even when its outer cloth would not, because the mark follows the weakest part. Say which stain it is and how old; the cleaner has less room to work with and must choose the spot treatment more carefully.",
        ],
      },
      "iso-dryclean-f": {
        looks: "A circle with the letter F.",
        body: [
          "F stands for hydrocarbons, also called heavy benzines. If a shop works only with perchloroethylene, it is the wrong shop for this piece, so ask before you leave it there. Shop-bought solvent spot removers are ruled out as well.",
        ],
      },
      "iso-dryclean-f-mild": {
        looks: "A circle with the letter F and one line below.",
        body: [
          "The narrowest permission: the mild solvent and a restrained process. Point to the line when you hand the garment over, because a letter is easily seen and a thin stroke below it is not. In the GINETEX survey only one person in four paid attention to such lines.",
        ],
      },
      "iso-dryclean-none": {
        looks: "A circle crossed out.",
        body: [
          "No solvent cleaning, and no stain remover that contains solvent. The label does not say which part would suffer, and a print or coating is as likely as the cloth. Check the tub and the W circle; one of them usually shows the way that is left.",
        ],
      },
    },
    closing: [
      {
        heading: "Before you hand it over",
        body: [
          "Leave the label in. Cleaners read it, and a cut-out label leaves them guessing. Empty the pockets, show the stains and say what you have already put on them, since a home remedy can react in the machine.",
          "A circle without a cross is an option, not a duty. If the same label has a tub, you may wash at home.",
        ],
      },
    ],
    sources: [
      GINETEX,
      { label: "U.S. EPA: risk management for perchloroethylene", href: "https://www.epa.gov/assessing-and-managing-chemicals-under-tsca/risk-management-perchloroethylene-pce" },
      { label: "GINETEX: membership page with the 2016 survey figures", href: "https://www.ginetex.net/thematique/GB/textile/how-to-join-ginetex" },
    ],
  },

  "international-wet-cleaning": {
    description: "What W in a circle means: professional cleaning in water, in three strengths, why a home washing machine cannot copy it, and when a cleaner will suggest it.",
    lead: "W is cleaning in water, done by a professional. It is not a wash tub, and your machine at home does not count.",
    intro: [
      "The process follows the steps of dry cleaning but uses water in place of solvent, in computer-controlled washers with special detergents, followed by controlled drying and pressing. GINETEX states that household washing machines cannot meet these requirements.",
      "The mark sits directly below the dry-cleaning circle when both are given. The cleaner may then choose between the two, looking at the cloth and at how dirty it is.",
    ],
    table: {
      caption: "Three strengths of the same process",
      head: ["Mark", "Movement", "Meant for"],
      rows: [
        ["W", "Normal, no restriction", "Sturdy pieces a cleaner may treat in water"],
        ["W, one line", "Reduced", "Sensitive textiles"],
        ["W, two lines", "Much reduced", "Very sensitive textiles"],
        ["W crossed out", "None", "Pieces that must stay out of the process"],
      ],
    },
    notes: {
      "iso-wetclean-w": {
        looks: "A circle with the letter W.",
        body: [
          "Normal professional wet cleaning without limits. Ask whether the shop offers it before you make the trip, because not every cleaner has the machines. If it does not, a P or F on the same label is the other way in.",
        ],
      },
      "iso-wetclean-w-mild": {
        looks: "A circle with the letter W and one line below.",
        body: [
          "For sensitive textiles that need less movement. The cleaner reshapes the piece after drying, which is part of the service, so ask for the collection day before you leave it.",
        ],
      },
      "iso-wetclean-w-very-mild": {
        looks: "A circle with the letter W and two lines below.",
        body: [
          "The gentlest process in water that the system knows, for very sensitive cloth. It is close to what a careful hand wash does, plus the measured drying that keeps the size. That last part is what is missing at home.",
        ],
      },
      "iso-wetclean-none": {
        looks: "A circle with the letter W, crossed out.",
        body: [
          "A ban for the professional process only. It says nothing about the tub: a label may forbid W and still allow a mild machine wash, odd as it looks, because the two use different detergents, movement and drying. Follow each mark for its own process.",
        ],
      },
    },
    closing: [
      {
        heading: "Why cleaners offer it",
        body: [
          "Environmental agencies have promoted wet cleaning as a way to do without perchloroethylene, a solvent that is a probable carcinogen. The Connecticut environment department describes the detergents and finishes used as generally non-toxic, with higher water use as the price.",
        ],
      },
      {
        heading: "Can I copy it at home?",
        body: [
          "No. A hand-wash programme moves gently, but it does not measure the moisture left in the cloth, and a household dryer does not stop at a set humidity. If the label has only a W and no tub, leave the washing to the cleaner.",
        ],
      },
    ],
    sources: [
      GINETEX,
      { label: "Connecticut environment department: wet cleaning fact sheet (PDF)", href: "https://portal.ct.gov/-/media/deep/p2/garment_care/greencleaningpdf.pdf" },
    ],
  },
};
