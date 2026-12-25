import { SiteLink as Link } from "@/components/ctt/SiteLink";
import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { STANDARDS } from "@/lib/ctt/catalog";
import { SymbolIcon } from "@/components/ctt/SymbolIcon";
import { TextTable } from "@/components/ctt/TextTable";
import { counterpart } from "@/lib/symbol-content";
import { clinicCasesForSymbol } from "@/lib/clinic-cases";
import { SYMBOL_DECISIONS } from "@/lib/symbol-decisions";
import { SYMBOL_GROUPS, SYMBOL_GROUP_BY_SLUG, movedSymbolPath, symbolTarget, symbolsOf } from "@/lib/symbol-groups";

export const Route = createFileRoute("/symbols/$id")({
  loader: async ({ params }) => {
    const group = SYMBOL_GROUP_BY_SLUG.get(params.id);
    if (group) {
      const { SYMBOL_PAGE_TEXT } = await import("@/lib/symbol-page");
      return { slug: group.slug, text: SYMBOL_PAGE_TEXT[group.slug]! };
    }
    // The address of a single mark from before the pages were joined. The server answers these
    // in seo-edge.ts; this covers links followed inside the running app.
    const moved = movedSymbolPath(`/symbols/${params.id}`);
    if (moved) throw redirect({ to: "/symbols/$id", params: { id: moved.path.slice("/symbols/".length) }, hash: moved.hash, statusCode: 301, replace: true });
    throw notFound();
  },
  head: ({ loaderData }) => {
    const group = loaderData ? SYMBOL_GROUP_BY_SLUG.get(loaderData.slug) : undefined;
    if (!loaderData || !group) return { meta: [{ title: "Symbol not found | Check The Tag" }, { name: "robots", content: "noindex" }] };
    const title = `${group.title}: ${symbolsOf(group).length} marks explained | Check The Tag`;
    const { description } = loaderData.text;
    return { meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary" }] };
  },
  component: SymbolGroupPage,
});

const linkClass = "inline-flex min-h-11 items-center gap-1.5 font-semibold underline decoration-ink/35 underline-offset-4 hover:decoration-ink";

function SymbolGroupPage() {
  const { slug, text } = Route.useLoaderData();
  const group = SYMBOL_GROUP_BY_SLUG.get(slug)!;
  const marks = symbolsOf(group);
  const at = SYMBOL_GROUPS.indexOf(group);
  const other = group.standard === "iso" ? "U.S." : "international";
  return (
    <div className="mx-auto max-w-6xl px-5 pt-10">
      <Link to="/symbols" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" aria-hidden="true" />All symbols</Link>
      <header className="mt-6 max-w-3xl">
        <p className="eyebrow text-muted-foreground">{STANDARDS[group.standard].name}</p>
        <h1 className="mt-3 text-4xl leading-tight md:text-6xl">{group.title}</h1>
        <p className="mt-6 text-xl leading-relaxed">{text.lead}</p>
      </header>

      <nav aria-label="Marks on this page" className="mt-10">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {marks.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="tile flex h-full flex-col items-center gap-2 rounded-2xl border bg-card p-4 text-center">
                <SymbolIcon symbol={s} className="h-12 w-12 text-ink" /><span className="text-xs font-semibold">{s.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-4 text-lg leading-relaxed">{text.intro.map((p) => <p key={p}>{p}</p>)}</div>
        <TextTable table={text.table} className="self-start" />
      </section>

      <div className="mt-16 space-y-6">
        {marks.map((s) => {
          const note = text.notes[s.id]!;
          const decision = SYMBOL_DECISIONS[s.id];
          const twin = counterpart(s);
          const example = clinicCasesForSymbol(s.id)[0];
          return (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="grid scroll-mt-24 gap-5 rounded-3xl border bg-card p-5 target:border-clay target:ring-2 target:ring-clay sm:grid-cols-[9rem_1fr] sm:gap-8 md:p-8">
              <div className="relative grid h-36 w-36 place-items-center overflow-hidden rounded-3xl bg-ink-gradient grain"><SymbolIcon symbol={s} className="h-3/5 w-3/5" /></div>
              <div className="min-w-0">
                <h2 id={`${s.id}-title`} className="text-2xl md:text-3xl">{s.title}</h2>
                <p className="mt-2 text-sm font-semibold text-muted-foreground">{note.looks}</p>
                {note.body.map((p) => <p key={p} className="mt-3 leading-relaxed">{p}</p>)}
                {decision && (
                  <div className="mt-5 rounded-2xl border bg-sage/25 p-5">
                    <h3 className="text-lg font-semibold">{decision.question}</h3>
                    <p className="mt-2 leading-relaxed">{decision.answer}</p>
                  </div>
                )}
                <p className="mt-3 flex flex-wrap gap-x-6 text-sm">
                  <Link to="/" hash="decoder" search={{ std: s.standard, s: s.id }} className={linkClass}>Decode with this mark</Link>
                  {twin && <Link to="/symbols/$id" params={{ id: symbolTarget(twin.id).slug }} hash={twin.id} className={linkClass}>Closest {other} mark</Link>}
                  {example && <Link to="/label-clinic" hash={example.slug} className={linkClass}>Worked example</Link>}
                </p>
              </div>
            </section>
          );
        })}
      </div>

      <div className="mt-16 grid gap-10 md:grid-cols-2">
        {text.closing.map((c) => (
          <section key={c.heading}>
            <h2 className="text-3xl">{c.heading}</h2>
            {c.body.map((p) => <p key={p} className="mt-4 text-lg leading-relaxed text-muted-foreground">{p}</p>)}
          </section>
        ))}
      </div>

      <section className="mt-16 rounded-3xl border bg-muted/60 p-6" aria-labelledby="sources">
        <h2 id="sources" className="text-xl font-semibold">Sources</h2>
        <ul className="mt-2">
          {text.sources.map((s) => <li key={s.href}><a href={s.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline">{s.label}<ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /></a></li>)}
        </ul>
      </section>

      <nav aria-label="Other symbol pages" className="mt-10 flex flex-wrap justify-between gap-x-6 text-sm">
        {at > 0 && <Link to="/symbols/$id" params={{ id: SYMBOL_GROUPS[at - 1]!.slug }} className={linkClass}><ArrowLeft className="h-4 w-4" aria-hidden="true" />{SYMBOL_GROUPS[at - 1]!.title}</Link>}
        {at < SYMBOL_GROUPS.length - 1 && <Link to="/symbols/$id" params={{ id: SYMBOL_GROUPS[at + 1]!.slug }} className={linkClass}>{SYMBOL_GROUPS[at + 1]!.title}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>}
      </nav>
    </div>
  );
}