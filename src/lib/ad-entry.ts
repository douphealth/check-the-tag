const DECODER_INPUTS = [
  "system",
  "symbols",
  "fabric",
  "absent",
  "unreadable",
  "std",
  "s",
  "f",
  "demo",
];

// The 13 joined symbol pages (src/lib/symbol-groups.ts). Old one-mark addresses redirect and never load ads.
const SYMBOL_GROUP_PAGE = /^\/symbols\/(?:international|us)-(?:washing|bleaching|tumble-drying|natural-drying|ironing|dry-cleaning|wet-cleaning)$/;

// A fresh document only loads the ad tag on substantive editorial entries.
// Publisher verification is kept separate and remains available elsewhere.
export function isEditorialAdEntry({ pathname, searchParams }: URL): boolean {
  if (pathname === "/") {
    return !DECODER_INPUTS.some((key) => searchParams.has(key));
  }
  return pathname === "/label-clinic" || /^\/(?:fabrics|guides)\/[a-z\d-]+$/.test(pathname) || SYMBOL_GROUP_PAGE.test(pathname);
}

// A loaded third-party runtime outlives TanStack's in-document route changes.
// Use a new document when the current and destination routes differ in policy.
export function crossesAdEntryBoundary(currentHref: string, nextHref: string): boolean {
  const localOrigin = "https://check-the-tag.invalid";
  try {
    const current = new URL(currentHref, localOrigin);
    const next = new URL(nextHref, current);
    if (current.origin !== next.origin) return false;
    return isEditorialAdEntry(current) !== isEditorialAdEntry(next);
  } catch {
    return false;
  }
}
