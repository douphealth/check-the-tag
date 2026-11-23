import guideFaq from "@/data/guide-faq.json";

type Qa = { q: string; a: string };
const FAQ: Record<string, Qa[]> = guideFaq;

export function guideFaqFor(slug: string): Qa[] {
  return FAQ[slug] ?? [];
}

/** Common questions for a guide, with FAQPage structured data. Renders nothing when the guide has none. */
export function GuideFaq({ slug }: { slug: string }) {
  const faq = guideFaqFor(slug);
  if (!faq.length) return null;
  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
  }).replace(/</g, "\\u003c");
  return (
    <section className="mx-auto max-w-3xl px-5 pt-12" aria-labelledby="guide-faq">
      <h2 id="guide-faq" className="text-3xl">Common questions</h2>
      <div className="mt-6 divide-y rounded-3xl border bg-card">
        {faq.map((x) => (
          <details key={x.q} className="group p-5" open>
            <summary className="cursor-pointer list-none text-lg font-semibold">{x.q}</summary>
            <p className="mt-3 leading-relaxed text-muted-foreground">{x.a}</p>
          </details>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
    </section>
  );
}
