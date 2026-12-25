// Site-wide SEO settings used by src/lib/seo-edge.ts, /sitemap.xml and /llms.txt.
// The list of pages is in src/lib/seo-pages.ts, because this file is also part of the browser script.

export const SEO = {
  origin: "https://checkthetag.shop",
  pagesDevHost: "check-the-tag.pages.dev",
  name: "Check The Tag",
  description: "Decode any laundry care label in seconds: tap the symbols on a clothing tag and get one clear washing instruction, risk warnings and fabric advice (ISO 3758:2023 and U.S. ASTM D5489 symbols).",
  lang: "en",
  logo: "/mark.svg" as string | undefined,
  sameAs: [] as string[],
  sectionNames: { "label-clinic": "Care Label Clinic" } as Record<string, string>,
  keepTrailingSlash: false,
  // Google AdSense publisher ID ("ca-pub-…"). Empty = no verifier, ad loader or /ads.txt.
  adsenseClient: "ca-pub-1683804561757910",
};

export const LLMS_NOTES: string[] = [
  "Symbol meanings follow ISO 3758:2023 and ASTM D5489; the 78 marks stand on 13 pages by treatment and system, each mark with its own anchor.",
  "Advice is general fabric-care guidance; follow the garment manufacturer's label when it differs."
];
