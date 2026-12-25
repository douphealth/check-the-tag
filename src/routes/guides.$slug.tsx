import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArticleView } from "@/components/ctt/ArticleView";
import { AmazonPicks } from "@/components/AmazonPicks";
import { guidePicks } from "@/lib/picks";
import { GuideFaq } from "@/components/GuideFaq";
import { RelatedLinks } from "@/components/RelatedLinks";

export const Route = createFileRoute("/guides/$slug")({
  loader: async ({ params }) => {
    const [{ GUIDE_ARTICLES, toCard }, { guideFabrics, relatedGuides }] = await Promise.all([import("@/lib/articles"), import("@/lib/related")]);
    const a = GUIDE_ARTICLES.find((x) => x.slug === params.slug);
    if (!a) throw notFound();
    return { a, fabrics: guideFabrics(a).map(toCard), guides: relatedGuides(a.slug).map(toCard) };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? ((a) => [{ title: `${a.title} | Check The Tag` }, { name: "description", content: a.description }, { property: "og:title", content: a.title }, { property: "og:description", content: a.description }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary" }])(loaderData.a)
      : [{ title: "Unavailable | Check The Tag" }, { name: "robots", content: "noindex" }],
  }),
  component: Page,
});

function Page() {
  const { a, fabrics, guides } = Route.useLoaderData();
  return <><ArticleView a={a} back="/guides" kind="guides" /><GuideFaq slug={a.slug} /><AmazonPicks title="Products for this job" picks={guidePicks(a.slug)} /><RelatedLinks title="Fabric care for this job" items={fabrics} kind="fabrics" /><RelatedLinks title="Related care guides" items={guides} kind="guides" /></>;
}
