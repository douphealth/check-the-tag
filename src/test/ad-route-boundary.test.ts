import { describe, expect, it } from "vitest";
import { crossesAdEntryBoundary } from "@/lib/ad-entry";

describe("ad placement boundary navigation", () => {
  it.each([
    ["/label-clinic", "/sources"],
    ["/sources", "/label-clinic"],
    ["/", "/symbols"],
    ["/wash-day", "/"],
    ["/label-clinic#wool-jumper", "/symbols/iso-tumble-none"],
    ["/guides/bleach-symbols", "/guides"],
    ["/fabrics", "/fabrics/wool"],
    ["/", "/?demo=1&system=us&symbols=us-wash-none#decoder"],
    ["/?std=us&s=us-iron-none#decoder", "/"],
  ])("uses a new document from %s to %s", (source, target) => {
    expect(crossesAdEntryBoundary(source, target)).toBe(true);
  });

  it.each([
    ["/label-clinic", "/guides/bleach-symbols"],
    ["/label-clinic", "#one-dot-no-steam"],
    ["/?utm_source=guide", "/label-clinic"],
    ["/sources", "/symbols"],
    ["/symbols/iso-wash-none", "/?std=iso&s=iso-wash-none#decoder"],
    ["/symbols/us-iron-none", "/symbols/iso-iron-none"],
    ["/sources", "https://example.com/"],
  ])("does not enforce a redundant reload from %s to %s", (source, target) => {
    expect(crossesAdEntryBoundary(source, target)).toBe(false);
  });
});
