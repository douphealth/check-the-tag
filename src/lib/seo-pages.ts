// Every indexable page, for /sitemap.xml and /llms.txt. Server only: it reads all article texts.
import { FABRIC_ARTICLES, GUIDE_ARTICLES } from "@/lib/articles";
import { SYMBOL_GROUPS } from "@/lib/symbol-groups";
import { SYMBOL_PAGE_TEXT } from "@/lib/symbol-page";

export type SeoPage = { path: string; title: string; section?: string; desc?: string; lastmod?: string };

/** Day of the last real rewrite of the texts; change it only together with the texts. */
const REWRITTEN = "2026-12-25";

export function seoPages(): SeoPage[] {
  return [
    { path: "/", title: "Check The Tag — laundry care label decoder", section: "Start here" },
    { path: "/symbols", title: "All laundry care symbols explained", section: "Start here", lastmod: REWRITTEN },
    { path: "/label-clinic", title: "Care Label Clinic: eight worked examples", section: "Start here", desc: "Annotated laundry tags with practical decisions, decoder links and source notes.", lastmod: "2026-12-16" },
    { path: "/fabrics", title: "Fabric care guides", section: "Start here", lastmod: REWRITTEN },
    { path: "/guides", title: "Laundry guides", section: "Start here", lastmod: REWRITTEN },
    { path: "/wash-day", title: "Wash day planner", section: "Start here", lastmod: REWRITTEN },
    { path: "/sources", title: "Sources and standards", section: "Start here", lastmod: REWRITTEN },
    { path: "/about", title: "About this site", section: "Start here", desc: "How the pages are made and checked, and what is not claimed.", lastmod: REWRITTEN },
    { path: "/contact", title: "Contact and corrections", section: "Start here", desc: "How to report a mistake.", lastmod: REWRITTEN },
    ...SYMBOL_GROUPS.map((g) => ({ path: `/symbols/${g.slug}`, title: g.title, section: "Care symbols", desc: SYMBOL_PAGE_TEXT[g.slug]!.description, lastmod: REWRITTEN })),
    ...FABRIC_ARTICLES.map((a) => ({ path: `/fabrics/${a.slug}`, title: a.title, section: "Fabric guides", desc: a.description, lastmod: REWRITTEN })),
    ...GUIDE_ARTICLES.map((a) => ({ path: `/guides/${a.slug}`, title: a.title, section: "Laundry guides", desc: a.description, lastmod: REWRITTEN })),
  ];
}
