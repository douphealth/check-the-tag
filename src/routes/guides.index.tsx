import { SiteLink as Link } from "@/components/ctt/SiteLink";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ctt/SiteChrome";

export const Route = createFileRoute("/guides/")({
  loader: async () => {
    const [{ GUIDE_ARTICLES, toCard }, { guideGroup }] = await Promise.all([import("@/lib/articles"), import("@/lib/related")]);
    return GUIDE_ARTICLES.map((a) => ({ ...toCard(a), topic: guideGroup(a.slug) }));
  },
  head: () => ({
    meta: [
      { title: "Laundry care guides & problem solvers | Check The Tag" },
      { name: "description", content: "Shrunken sweaters, faded blacks, missing labels and how ISO differs from U.S. marks." },
      { property: "og:title", content: "Laundry care guides & problem solvers" },
      { property: "og:description", content: "Shrunken sweaters, faded blacks, missing labels and how ISO differs from U.S. marks." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

/** One line per guide that says what is in it. */
const HINTS: Record<string, string> = {
  "bleach-symbols": "Empty, two lines or crossed, how much bleach goes in a washer, and the powder that contains it without saying so on the front.",
  "faded-black-clothes": "Wet the hem first: that shows whether you see leftover detergent or lost dye.",
  "how-to-read-a-care-label": "Five shapes in a fixed order, four small marks that change them, and one label read out loud.",
  "iso-vs-astm-care-symbols": "Two dots in the dryer do not mean the same thing on both sides of the Atlantic.",
  "missing-care-symbols": "Where a second label hides, how to read worn print with a torch, and careful settings when nothing is left.",
  "shrunken-sweater": "Look for the stitches. If you can still see them, a soak and patient hands may get it back.",
  "wash-temperature-symbols": "The number is a ceiling. The lines below it are about movement and how full the drum may be.",
  "how-to-wash-a-weighted-blanket": "Glass beads may go in the wash, rice may not, and above a certain weight the laundromat takes over.",
  "how-to-wash-a-hat": "Flick the brim: a hollow sound means cardboard, and cardboard means no soaking.",
  "how-to-wash-pillows": "Two in the drum, one tablespoon of detergent, and a middle that is really dry.",
  "how-to-wash-a-backpack": "Nylon, polyester, canvas and leather each have their own limit, and none of them likes the dryer.",
  "how-to-wash-a-comforter": "Three quarters of the drum is the most it may fill. Then low heat with a stop every half hour.",
  "how-to-wash-shoes": "Why Nike advises against the machine, and what a brush and a bowl do for mesh, canvas and suede.",
  "how-to-wash-a-down-jacket": "It comes out flat and lumpy. Three hours of low heat put that right.",
  "how-to-wash-towels": "Stiff, musty or thirsty: three faults with three causes, and softener is one of them.",
  "how-to-clean-a-leather-jacket": "Smooth leather takes a damp cloth, suede takes a brush, and both want to stay away from radiators.",
  "how-to-wash-a-stuffed-animal": "Feel for a battery box, tug the eyes, then choose between the bag, the bucket and the cloth.",
  "how-to-wash-a-sleeping-bag": "Front loader only, little soap, and both arms under the bag when you lift it out.",
  "how-to-clean-a-yoga-mat": "One drop of water tells you whether the surface is open or closed, and so how to clean it.",
  "how-to-clean-a-tie": "Dab, do not rub. For grease, use talcum powder and leave the water out of it.",
  "how-to-wash-a-dog-bed": "Hair off before anything gets wet, then the warmest water the cover allows and a second rinse.",
  "how-to-wash-a-bra": "Fifteen minutes in a cool bowl, cups pushed back into shape, and never the dryer.",
  "how-to-wash-a-mattress-protector": "Blood, urine and sweat need three different starts, and the film underneath fears heat.",
  "how-to-wash-an-electric-blanket": "Controller off, short and gentle wash, slow spin, and no power until it is dry throughout.",
  "how-to-wash-microfiber-cloths": "A teaspoon or two of plain detergent, no cotton in the load, and never any softener.",
  "how-to-wash-a-shower-curtain": "Two bath towels in the drum scrub what a smooth liner cannot scrub by itself.",
  "how-to-wash-a-bath-mat": "Turn it over. Cotton, rubber or a two-part system decides about water and heat.",
  "how-to-wash-a-memory-foam-pillow": "The cover goes in the machine. The block gets baking soda, a damp cloth and a fan.",
  "how-to-wash-a-rug": "What may go in the drum, what is beaten over a line, and when to ring a professional.",
  "how-to-wash-curtains": "Unlined ones wash cold and hang back up damp. Lined and blackout ones usually do not wash at all.",
  "how-to-wash-a-fleece-blanket": "Prickly fleece is singed fleece. Cool water and a rack keep the pile alive.",
};

const TOPICS = [
  { key: "labels", heading: "Reading the label", text: "Start here if the tag is the problem: marks you cannot place, a number without a unit, a row with a gap, or a garment that came out of the wash wrong although you did what it said." },
  { key: "bedding", heading: "Bedding", text: "Big, thick things have two questions in common: does it fit in the drum, and is the middle dry? The filling answers the rest, so each of these guides sorts by filling first." },
  { key: "home", heading: "Around the house", text: "Textiles without a wearer often have no care label, or one nobody has read. Look at the back and the edges here: rubber, lining and hooks set the limits more often than the cloth does." },
  { key: "gear", heading: "Clothes and gear with parts", text: "Wire, foam, glue, brims, soles. When something is built rather than sewn, water reaches places that dry slowly, and hands usually do better than a machine." },
] as const;

function Page() {
  const guides = Route.useLoaderData();
  return (
    <>
      <PageHero eyebrow="Care guides" title="Answers for laundry-day mishaps." lead="Shrunken sweaters, faded blacks, missing labels and how ISO differs from U.S. marks." />
      <div className="mx-auto mb-7 max-w-7xl px-5">
        <Link to="/label-clinic" className="flex min-h-14 items-center justify-between gap-4 rounded-2xl border bg-sage/30 px-5 py-4 font-bold hover:bg-sage/50">
          <span>Care Label Clinic: eight annotated examples</span>
          <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
        </Link>
      </div>
      {TOPICS.map((t) => (
        <section key={t.key} aria-labelledby={`topic-${t.key}`} className="mx-auto max-w-7xl px-5 pb-14">
          <h2 id={`topic-${t.key}`} className="text-3xl">{t.heading}</h2>
          <p className="mb-6 mt-3 max-w-2xl leading-relaxed text-muted-foreground">{t.text}</p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {guides.filter((a) => a.topic === t.key).map((a, i) => (
          <Link key={a.slug} to="/guides/$slug" params={{ slug: a.slug }} className="tile group relative flex flex-col overflow-hidden rounded-3xl border bg-card">
            
            <div className="flex flex-1 flex-col p-6">
              <p className="eyebrow text-muted-foreground">{String(i + 1).padStart(2, "0")} · {a.slug.replace(/-/g, " ")}</p>
              <p className="mt-2 font-display text-2xl leading-snug">{a.title}</p>
              <p className="mt-3 line-clamp-3 flex-1 text-sm text-muted-foreground">{HINTS[a.slug] ?? a.description}</p>
              <ArrowUpRight className="mt-4 h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
          </div>
        </section>
      ))}
    </>
  );
}
