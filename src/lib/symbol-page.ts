import { ISO_PAGES } from "@/data/symbol-pages-iso";
import { US_PAGES } from "@/data/symbol-pages-us";

export type TextTable = { caption: string; head: string[]; rows: string[][] };
export type TextSection = { heading: string; body: string[] };
/** The written part of a symbol group page. Marks are keyed by catalogue id, which is also the anchor. */
export type SymbolPageText = {
  description: string;
  lead: string;
  intro: string[];
  table: TextTable;
  notes: Record<string, { looks: string; body: string[] }>;
  closing: TextSection[];
  sources: { label: string; href: string }[];
};

export const SYMBOL_PAGE_TEXT: Record<string, SymbolPageText> = { ...ISO_PAGES, ...US_PAGES };