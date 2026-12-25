import data from "@/data/articles.json";
import type { TextTable } from "@/lib/symbol-page";

export interface Article {
  slug: string; title: string; description: string; lead: string;
  /** Care marks a reader will meet on this very item, shown as drawings that link to their explanation. */
  marks: { heading: string; items: { id: string; text: string }[] };
  sections: { heading: string; body: string[]; table?: TextTable }[];
  sources: { label: string; href: string }[];
}
export const FABRIC_ARTICLES = data.fabrics as Article[];
export const GUIDE_ARTICLES = data.guides as Article[];
export { fabricImage } from "@/lib/fabric-image";
/** The few fields a list or a link needs. Routes return these from their loader, so the full texts stay out of the main script. */
export type ArticleCard = Pick<Article, "slug" | "title" | "description">;
export const toCard = ({ slug, title, description }: Article): ArticleCard => ({ slug, title, description });
export const FABRIC_DECODER_ID: Record<string, string> = { blends: "blend" };
