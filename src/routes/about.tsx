import { SiteLink as Link } from "@/components/ctt/SiteLink";
import { createFileRoute } from "@tanstack/react-router";
import { SYMBOLS } from "@/lib/ctt/catalog";
import { SYMBOL_GROUPS } from "@/lib/symbol-groups";

export const Route = createFileRoute("/about")({
  loader: async () => {
    const [{ FABRIC_ARTICLES, GUIDE_ARTICLES }, { CLINIC_CASES }] = await Promise.all([import("@/lib/articles"), import("@/lib/clinic-cases")]);
    return { fabrics: FABRIC_ARTICLES.length, guides: GUIDE_ARTICLES.length, examples: CLINIC_CASES.length };
  },
  head: () => ({ meta: [
    { title: "About this site | Check The Tag" },
    { name: "description", content: "What Check The Tag is, how its pages are made and checked, which sources it uses, how it earns money, and what it does not claim." },
    { property: "og:title", content: "About this site" },
    { property: "og:description", content: "What Check The Tag is, how its pages are made and checked, which sources it uses, how it earns money, and what it does not claim." },
    { property: "og:type", content: "website" },
  ] }),
  component: Page,
});

const linkClass = "font-semibold text-foreground underline underline-offset-4";

function Page() {
  const count = Route.useLoaderData();
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="text-4xl leading-tight md:text-5xl">About Check The Tag</h1>
      <p className="mt-6 text-lg leading-relaxed">Check The Tag answers one question: what do the marks on this label allow me to do? You tap the marks you see and get one instruction in plain words. Around that tool stand {SYMBOLS.length} explained care marks on {SYMBOL_GROUPS.length} pages, {count.fabrics} fabric pages, {count.guides} care guides and {count.examples} worked examples.</p>
      <section className="mt-10">
        <h2 className="text-2xl">How a page is made</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">We begin with the source, not with the text. For the marks that is GINETEX, which looks after the international symbols, and the chart of the American symbols on the site of the U.S. Federal Trade Commission. For a guide it is the page of somebody who makes or sells the thing: a washing machine maker on the drum and the programme, a mattress brand on its own protector, a university on clothes moths.</p>
        <p className="mt-3 leading-relaxed text-muted-foreground">Then we write down what the source says about temperature, amount and time, and put it into our own words. Where we saw two sources disagree, both answers are on the page with their names, so that you can see the difference. Every guide, fabric page and symbol page ends with the list of sources it was written from. The small tables of faults in the guides draw everyday conclusions from the same reading; they are advice and not test results.</p>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl">What software does here</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">The texts are drafted with the help of AI software and then compared with the listed sources. The decoder itself is not a chat program. It is a fixed set of rules: the same marks always give the same answer, and a set of automatic tests covers those rules.</p>
        <p className="mt-3 leading-relaxed text-muted-foreground">This kind of work can still go wrong. A source can change after we have read it, and a sentence can be shorter than the truth. That is why the sources are linked and mistakes can be reported in public.</p>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl">What we do not claim</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
          <li>We have not washed the things we write about in a laboratory, and we do not publish test results.</li>
          <li>No textile expert has reviewed these pages. If that ever changes, the page will name the person.</li>
          <li>We are not connected with GINETEX, ASTM, the Federal Trade Commission or any maker named in the guides.</li>
          <li>No page knows your garment. If its label says something else, the label is right.</li>
        </ul>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl">How the site earns money</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">Some pages may show advertising by Google, and some carry links to searches on Amazon. If you buy something after such a link, the site may receive a commission. These product suggestions stand in a box of their own, marked as shopping. Which marks mean what does not depend on it. The <a href="/privacy" className={linkClass}>privacy policy</a> explains what the advertising services may store.</p>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl">Corrections</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">Changes to the care advice are listed with their date on the <Link to="/sources" className={linkClass}>sources page</Link>. To report an error, use the way described under <Link to="/contact" className={linkClass}>contact</Link>.</p>
      </section>
    </div>
  );
}
