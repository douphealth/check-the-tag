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

// A fresh document only loads the ad tag on substantive editorial entries.
// Publisher verification is kept separate and remains available elsewhere.
export function isEditorialAdEntry({ pathname, searchParams }: URL): boolean {
  if (pathname === "/") {
    return !DECODER_INPUTS.some((key) => searchParams.has(key));
  }
  return pathname === "/label-clinic" || /^\/(?:fabrics|guides)\/[a-z\d-]+$/.test(pathname);
}
