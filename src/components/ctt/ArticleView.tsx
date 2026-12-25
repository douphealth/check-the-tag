import { SiteLink as Link } from "@/components/ctt/SiteLink";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { SymbolIcon } from "@/components/ctt/SymbolIcon";
import { TextTable } from "@/components/ctt/TextTable";
import type { Article } from "@/lib/articles";
import { SYMBOL_BY_ID } from "@/lib/ctt/catalog";
import { symbolTarget } from "@/lib/symbol-groups";

/** "www.ginetex.net/gb/..." labels read badly; show the publisher's host instead. */
function sourceLabel(s: { label?: string; href: string }) {
  const raw = (s.label || "").trim();
  if (raw && !/^(https?:\/\/|www\.)/.test(raw) && !/^[a-z0-9.-]+\.[a-z]{2,}\//i.test(raw)) return raw;
  try { return new URL(s.href).hostname.replace(/^www\./, ""); } catch { return s.href; }
}

export function ArticleView({ a, back, image, kind }: { a: Article; back: "/fabrics" | "/guides"; image?: string; kind: string }) {
  return (
    <article>
      <header className="relative overflow-hidden bg-ink-gradient grain">
        {image && <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-luminosity" />}
        <div className="relative mx-auto max-w-4xl px-5 pb-16 pt-12">
          <Link to={back} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold opacity-90 hover:opacity-100"><ArrowLeft className="h-4 w-4" aria-hidden="true" />All {kind}</Link>
          <h1 className="mt-5 animate-rise text-4xl leading-[1.05] md:text-6xl">{a.title}</h1>
          <p className="mt-6 max-w-2xl animate-rise text-lg opacity-80">{a.lead}</p>
          <p className="mt-5 text-xs opacity-90">Check The Tag editorial guide · <Link to="/about" className="underline underline-offset-4">how it is made</Link></p>
        </div>
      </header>
      <div className="mx-auto max-w-4xl px-5 pt-14">
        <ol className="space-y-6">
          {a.sections.map((s, i) => (
            <li key={s.heading} className="grid gap-4 rounded-3xl border bg-card p-6 md:grid-cols-[4rem_1fr] md:p-8">
              <span aria-hidden="true" className="font-display text-4xl text-clay">{String(i + 1).padStart(2, "0")}</span>
              <div className="min-w-0">
                <h2 className="text-2xl">{s.heading}</h2>
                {s.body.map((p) => <p key={p} className="mt-3 leading-relaxed text-muted-foreground">{p}</p>)}
                {s.table && <TextTable table={s.table} hideCaption={!s.body.length} className="mt-5" />}
              </div>
            </li>
          ))}
        </ol>
        <section className="mt-6 rounded-3xl border bg-card p-6 md:p-8" aria-labelledby="marks">
          <h2 id="marks" className="text-2xl">{a.marks.heading}</h2>
          <ul className="mt-5 space-y-5">
            {a.marks.items.map((m) => {
              const symbol = SYMBOL_BY_ID.get(m.id)!;
              const target = symbolTarget(m.id);
              return (
                <li key={m.id} className="grid grid-cols-[4rem_1fr] gap-4">
                  <span className="grid h-16 w-16 place-items-center rounded-2xl bg-ink-gradient grain"><SymbolIcon symbol={symbol} className="h-10 w-10" /></span>
                  <div className="min-w-0">
                    <Link to="/symbols/$id" params={{ id: target.slug }} hash={target.id} className="inline-flex min-h-11 items-center font-semibold underline decoration-ink/35 underline-offset-4 hover:decoration-ink">{symbol.title}</Link>
                    <p className="leading-relaxed text-muted-foreground">{m.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
        {a.sources.length > 0 && (
          <div className="mt-10 rounded-3xl border bg-muted/60 p-6">
            <p className="eyebrow text-muted-foreground">Sources</p>
            <ul className="mt-2">
              {a.sources.map((s) => <li key={s.href}><a href={s.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold hover:underline">{sourceLabel(s)}<ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /></a></li>)}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">Read, not lab-tested. The item&apos;s own label comes first.</p>
          </div>
        )}
        <div className="mt-10 rounded-3xl bg-sage/50 p-8 text-center">
          <p className="font-display text-2xl">Have the garment in hand?</p>
          <Link to="/" hash="decoder" className="mt-4 inline-block rounded-full bg-ink px-6 py-3 font-semibold text-ink-foreground">Decode its label</Link>
        </div>
      </div>
    </article>
  );
}
