import { SiteLink as Link } from "@/components/ctt/SiteLink";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { fabricImage } from "@/lib/fabric-image";
import { PageHero } from "@/components/ctt/SiteChrome";
import { TextTable } from "@/components/ctt/TextTable";

export const Route = createFileRoute("/fabrics/")({
  loader: async () => {
    const { FABRIC_ARTICLES, toCard } = await import("@/lib/articles");
    return FABRIC_ARTICLES.map(toCard);
  },
  head: () => ({
    meta: [
      { title: "Fabric care guides | Check The Tag" },
      { name: "description", content: "Wool, silk, linen, denim and more — what each fibre fears, and how to read its label." },
      { property: "og:title", content: "Fabric care guides" },
      { property: "og:description", content: "Wool, silk, linen, denim and more — what each fibre fears, and how to read its label." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

const AT_A_GLANCE = {
  caption: "Ten fabrics at a glance",
  head: ["Fabric", "Fears most", "Usual tub", "Dry it", "Iron"],
  rows: [
    ["Cotton", "Heat in the first washes", "30 to 95, by colour", "Line, or low to medium dryer", "Up to three dots"],
    ["Linen", "Crowded drum, hot dryer", "30 or 40, one line", "Line, still damp to the board", "Three dots, damp"],
    ["Denim", "Rubbing, dryer heat", "30, inside out", "Hang, pull the seams", "Rarely needed"],
    ["Wool", "Movement, then warmth", "40 with two lines, or a hand", "Flat on a towel", "Two dots, steam"],
    ["Cashmere", "Rubbing, hanging wet", "A hand, or 30 with two lines", "Flat, a full day", "Lowest heat, cloth between"],
    ["Silk", "Rubbing, sun", "A hand, if at all", "Shade, on a broad hanger", "Two dots, from inside, dry"],
    ["Viscose, rayon", "Wet handling, dryer", "30 with one line, or a hand", "Flat, no dryer", "Medium, from inside"],
    ["Polyester, nylon", "Hot iron, hot dryer", "30 or 40, one line", "Hang; nearly dry after the spin", "One or two dots"],
    ["Activewear", "Softener, heat", "30, one line", "Air", "None"],
    ["Blends", "Whatever its weakest part fears", "As the label says", "As the label says", "By the more delicate fibre"],
  ],
};

function Page() {
  const fabrics = Route.useLoaderData();
  return (
    <>
      <PageHero eyebrow="Fabric field guide" title="Know the fibre. Then trust the tag." lead="Wool, silk, linen, denim and more — what each fibre fears, and how to read its label." />
      <div className="mx-auto grid max-w-7xl gap-5 px-5 sm:grid-cols-2 lg:grid-cols-3">
        {fabrics.map((a, i) => (
          <Link key={a.slug} to="/fabrics/$slug" params={{ slug: a.slug }} className="tile group relative flex flex-col overflow-hidden rounded-3xl border bg-card">
            <img src={fabricImage(a.slug)} alt="" loading="lazy" className="h-48 w-full object-cover transition-transform duration-700 group-hover:scale-110" style={{ filter: `hue-rotate(${i * 30}deg)` }} />
            <div className="flex flex-1 flex-col p-6">
              <p className="eyebrow text-muted-foreground">{String(i + 1).padStart(2, "0")} · {a.slug.replace(/-/g, " ")}</p>
              <p className="mt-2 font-display text-2xl leading-snug">{a.title}</p>
              <p className="mt-3 line-clamp-3 flex-1 text-sm text-muted-foreground">{a.description}</p>
              <ArrowUpRight className="mt-4 h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
      <section className="mx-auto mt-16 max-w-7xl px-5" aria-labelledby="glance">
        <h2 id="glance" className="text-3xl">What each one fears</h2>
        <div className="mt-4 grid gap-6 leading-relaxed text-muted-foreground md:grid-cols-2">
          <p>A fibre name on a label tells you which mistakes are expensive. Animal fibres such as wool, cashmere and silk suffer from rubbing. Plant fibres such as cotton and linen forgive rubbing and lose size in heat. Synthetics keep their size and melt before anything else does. Viscose stands between them: made from wood, washed like silk.</p>
          <p>Use the table to know what to expect before you turn the garment inside out and look for the real answer. The columns give the usual care, not a permission. Dye, lining and glue can lower any of these limits, and then the marks on your own label are the ones that count.</p>
        </div>
        <TextTable table={AT_A_GLANCE} className="mt-8" />
      </section>
    </>
  );
}
