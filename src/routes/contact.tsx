import { SiteLink as Link } from "@/components/ctt/SiteLink";
import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact and corrections | Check The Tag" },
    { name: "description", content: "How to report a mistake on Check The Tag, what to include so that it can be checked, and which questions a garment maker answers better." },
    { property: "og:title", content: "Contact and corrections" },
    { property: "og:description", content: "How to report a mistake on Check The Tag, what to include so that it can be checked, and which questions a garment maker answers better." },
    { property: "og:type", content: "website" },
  ] }),
  component: Page,
});

const linkClass = "font-semibold text-foreground underline underline-offset-4";

function Page() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="text-4xl leading-tight md:text-5xl">Contact and corrections</h1>
      <p className="mt-6 text-lg leading-relaxed">The way to reach us is the public list of reports for this site on GitHub. Anybody can read it. To write there you need a free GitHub account.</p>
      <p className="mt-6"><a href="https://github.com/douphealth/check-the-tag/issues/new?title=Care%20guidance%20correction" target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-ink-foreground">Report a mistake on GitHub<ExternalLink className="h-4 w-4" aria-hidden="true" /></a></p>
      <p className="mt-4"><a href="https://github.com/douphealth/check-the-tag/issues" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Read the reports so far</a></p>
      <section className="mt-10">
        <h2 className="text-2xl">What to write</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
          <li>The address of the page, or the name of the mark.</li>
          <li>The sentence that you think is wrong.</li>
          <li>What should stand there instead, with a link if you have one. A page of the maker or of a standards body helps most.</li>
          <li>For the decoder: the marks you chose and the label system, international or American.</li>
        </ul>
        <p className="mt-3 leading-relaxed text-muted-foreground">We compare the report with the source. If the page was wrong, it is changed, and a change to the care advice is noted with its date on the <Link to="/sources" className={linkClass}>sources page</Link>.</p>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl">Please leave out</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">The list is public and stays public. Do not write your address, telephone number, order numbers or anything about your health, and do not attach photos that show people. A close picture of the label is fine.</p>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl">Questions others can answer better</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
          <li><strong className="text-foreground">Is this very garment washable?</strong> The maker or the shop knows. The brand and the style number are on the label or on a small strip beside it.</li>
          <li><strong className="text-foreground">It is already damaged.</strong> A dry cleaner can look at it, which no website can. Take the label along, and tell them what you have tried.</li>
          <li><strong className="text-foreground">I want to print care symbols on my products.</strong> For the international marks ask <a href="https://www.ginetex.net/thematique/GB/textile/how-to-join-ginetex" target="_blank" rel="noreferrer" className={linkClass}>GINETEX</a> or its committee in your country. We cannot give permission for them.</li>
          <li><strong className="text-foreground">Which mark is this?</strong> Compare it on the page with <Link to="/symbols" className={linkClass}>all symbols</Link>. If it is not there, a report with a photo of the label is welcome.</li>
        </ul>
      </section>
    </div>
  );
}
