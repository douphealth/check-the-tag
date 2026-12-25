import { SiteLink as Link } from "@/components/ctt/SiteLink";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, BookOpen, ExternalLink } from "lucide-react";
import { SymbolIcon } from "@/components/ctt/SymbolIcon";
import {
  CLINIC_CASES,
  CLINIC_REVIEWED,
  clinicDecoderHref,
  type ClinicCase,
} from "@/lib/clinic-cases";
import { STANDARDS, SYMBOL_BY_ID } from "@/lib/ctt/catalog";
import { SOURCES } from "@/lib/ctt/provenance";
import { symbolTarget } from "@/lib/symbol-groups";

const TITLE = "Care Label Clinic: 8 worked laundry-tag examples | Check The Tag";
const DESCRIPTION =
  "Read eight illustrated laundry tags. See how mixed symbols, missing marks and regional differences change what you should wash, dry or iron.";

export const Route = createFileRoute("/label-clinic")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
    ],
  }),
  component: LabelClinic,
});

const number = (index: number) => String(index + 1).padStart(2, "0");

function LabelClinic() {
  return (
    <>
      <header className="relative overflow-hidden bg-paper-glow">
        <div className="mx-auto max-w-7xl px-5 pb-12 pt-9 sm:px-8 md:pb-16 md:pt-14">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-end">
            <div>
              <p className="eyebrow flex items-center gap-2 text-muted-foreground">
                <BookOpen className="h-4 w-4" aria-hidden="true" /> Check The Tag field guide
              </p>
              <h1 className="mt-4 max-w-4xl text-5xl font-medium leading-[0.98] sm:text-6xl md:text-7xl">
                Care Label Clinic
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
                Practise on eight laundry labels before you try yours. Learn which small mark
                changes the decision, what to check on your machine, and when to leave a setting
                unknown.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#cases"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-ink-foreground"
                >
                  Choose an example <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="/#decoder"
                  className="inline-flex min-h-11 items-center rounded-full border bg-card px-5 py-3 text-sm font-bold hover:bg-muted"
                >
                  Decode my own tag
                </a>
              </div>
            </div>
            <aside
              className="rounded-3xl border bg-card/95 p-5 shadow-soft sm:p-6"
              aria-label="About these examples"
            >
              <p className="eyebrow text-muted-foreground">How to use this guide</p>
              <p className="mt-3 text-sm leading-relaxed">
                These are original teaching scenarios and diagrams, not photographs of real labels
                or garment tests. They’re based on public references. Your own garment’s complete
                tag comes first.
              </p>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                Check The Tag editorial guide · Sources checked{" "}
                <time dateTime={CLINIC_REVIEWED}>16 Dec 2026</time>
              </p>
              <Link
                to="/sources"
                className="mt-3 inline-flex min-h-10 items-center text-sm font-bold underline underline-offset-4"
              >
                Method and corrections
              </Link>
            </aside>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <section
          className="grid gap-3 md:grid-cols-3"
          aria-label="Three checks before you choose a setting"
        >
          {[
            [
              "01",
              "Read the prohibition first",
              "A crossed-out process is still prohibited at its lowest setting.",
            ],
            [
              "02",
              "Set temperature and cycle separately",
              "A low number does not make a normal cycle gentle. Read the dots, bars and written limits together.",
            ],
            [
              "03",
              "Keep missing information unresolved",
              "An unreadable, absent or unentered mark does not grant permission.",
            ],
          ].map(([n, heading, body]) => (
            <div key={n} className="rounded-2xl border bg-card p-5">
              <p className="eyebrow text-muted-foreground">{n}</p>
              <h2 className="mt-2 text-2xl">{heading}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </div>
          ))}
        </section>

        <nav
          id="cases"
          aria-labelledby="cases-heading"
          className="mt-12 scroll-mt-24 rounded-3xl border bg-card p-5 sm:p-7"
        >
          <h2 id="cases-heading" className="text-3xl">
            Pick the problem on your tag
          </h2>
          <ol className="mt-4 grid gap-2 sm:grid-cols-2">
            {CLINIC_CASES.map((example, i) => (
              <li key={example.slug}>
                <a
                  href={`#${example.slug}`}
                  className="group flex min-h-12 items-center gap-3 rounded-xl border bg-background px-3 py-2.5 hover:bg-muted sm:px-4"
                >
                  <span className="font-mono text-xs text-muted-foreground" aria-hidden="true">
                    {number(i)}
                  </span>
                  <span className="min-w-0 flex-1 text-sm font-bold">{example.title}</span>
                  <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-12 space-y-8 md:space-y-12">
          {CLINIC_CASES.map((example, index) => (
            <CaseStudy key={example.slug} example={example} index={index} />
          ))}
        </div>
      </div>
    </>
  );
}

function CaseStudy({ example, index }: { example: ClinicCase; index: number }) {
  const titleId = `${example.slug}-heading`;

  return (
    <article
      id={example.slug}
      aria-labelledby={titleId}
      className="scroll-mt-24 overflow-hidden rounded-3xl border bg-card"
    >
      <header className="bg-ink-gradient p-5 sm:p-8">
        <p className="eyebrow text-ink-foreground/80">
          Case {number(index)} · {example.category} · {STANDARDS[example.standard].short}
        </p>
        <h2 id={titleId} className="mt-2 max-w-4xl text-3xl font-medium leading-tight sm:text-4xl">
          {example.title}
        </h2>
        <p className="mt-3 text-sm text-ink-foreground/85 sm:text-base">{example.question}</p>
        <p className="mt-3 max-w-3xl text-lg font-bold leading-snug sm:text-xl">{example.answer}</p>
      </header>

      <div className="grid gap-7 p-5 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] md:p-8">
        <div className="min-w-0">
          <p className="text-sm leading-relaxed text-muted-foreground">{example.context}</p>
          <figure className="mt-5 rounded-2xl border border-dashed bg-background p-4 sm:p-5">
            <figcaption className="eyebrow text-muted-foreground">
              Illustrative tag · annotated marks
            </figcaption>
            <ol className="mt-3 divide-y">
              {example.marks.map(({ id, note }) => {
                const mark = SYMBOL_BY_ID.get(id);
                if (!mark) return null;
                return (
                  <li
                    key={id}
                    className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-3 py-3 last:pb-1"
                  >
                    <div className="rounded-md bg-muted p-1.5" aria-hidden="true">
                      <SymbolIcon symbol={mark} className="h-7 w-7 text-ink" />
                    </div>
                    <div className="min-w-0">
                      <Link
                        to="/symbols/$id"
                        params={{ id: symbolTarget(id).slug }}
                  hash={id}
                        className="inline-flex min-h-7 max-w-full items-center text-sm font-bold underline decoration-ink/35 underline-offset-4 hover:decoration-ink"
                      >
                        {mark.title}
                      </Link>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{note}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </figure>
          <a
            href={clinicDecoderHref(example)}
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-ink-foreground"
          >
            Try these marks in the decoder <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="min-w-0">
          <h3 className="text-2xl">What to do</h3>
          <ol className="mt-3 space-y-3">
            {example.steps.map((step, i) => (
              <li
                key={step}
                className="grid grid-cols-[1.65rem_minmax(0,1fr)] gap-2.5 text-sm leading-relaxed"
              >
                <span
                  className="grid h-6 w-6 place-items-center rounded-full bg-sage/65 font-mono text-[11px] font-bold text-ink"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <div className="mt-5 rounded-2xl bg-caution/35 p-4 text-sm leading-relaxed">
            <h3 className="font-sans font-bold">Easy mistake</h3>
            <p className="mt-1">{example.commonMistake}</p>
          </div>
          <div className="mt-4 text-sm leading-relaxed">
            <h3 className="font-sans font-bold">What the tag doesn’t tell you</h3>
            <p className="mt-1 text-muted-foreground">{example.unknown}</p>
          </div>
          <ul
            className="mt-4 flex flex-wrap gap-x-4 text-xs font-bold"
            aria-label="Sources for this example"
          >
            {example.refs.map((ref) => {
              const source = SOURCES[ref]!;
              return (
                <li key={source.url}>
                  <a
                    href={source.url}
                    className="inline-flex min-h-10 items-center gap-1 underline underline-offset-4"
                  >
                    {source.name}
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </article>
  );
}
