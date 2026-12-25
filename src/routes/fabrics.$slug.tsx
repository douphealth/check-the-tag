import { createFileRoute, notFound } from "@tanstack/react-router";
import { fabricImage } from "@/lib/fabric-image";
import { ArticleView } from "@/components/ctt/ArticleView";
import { AmazonPicks } from "@/components/AmazonPicks";
import { fabricPicks } from "@/lib/picks";
import { RelatedLinks } from "@/components/RelatedLinks";

export const Route = createFileRoute("/fabrics/$slug")({
  loader: async ({ params }) => {
    const [{ FABRIC_ARTICLES, toCard }, { fabricGuides, otherFabrics }] = await Promise.all([import("@/lib/articles"), import("@/lib/related")]);
    const a = FABRIC_ARTICLES.find((x) => x.slug === params.slug);
    if (!a) throw notFound();
    return { a, guides: fabricGuides(a.slug).map(toCard), fabrics: otherFabrics(a.slug).map(toCard) };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? ((a) => [{ title: `${a.title} | Check The Tag` }, { name: "description", content: a.description }, { property: "og:title", content: a.title }, { property: "og:description", content: a.description }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary" }, { property: "og:image", content: fabricImage(a.slug) }, { name: "twitter:image", content: fabricImage(a.slug) }])(loaderData.a)
      : [{ title: "Unavailable | Check The Tag" }, { name: "robots", content: "noindex" }],
  }),
  component: Page,
});

function Page() {
  const { a, guides, fabrics } = Route.useLoaderData();
  return <><ArticleView a={a} back="/fabrics" kind="fabrics" image={fabricImage(a.slug)} /><AmazonPicks title="Products for caring for this fabric" picks={fabricPicks(a.slug)} /><RelatedLinks title="Care guides that involve this fabric" items={guides} kind="guides" /><RelatedLinks title="Other fabrics" items={fabrics} kind="fabrics" /></>;
}
