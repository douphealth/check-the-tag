import { describe, expect, it } from "vitest";
import { computePlan } from "@/lib/ctt/planner";

const g = (id: string, fabric: string, mark: string) => ({ id, name: id, standard: "iso" as const, fabric, selected: [mark] });

describe("example on the wash-day page", () => {
  it("is what the planner really answers", () => {
    const items = [g("shirt", "cotton", "iso-wash-40-normal"), g("towels", "cotton", "iso-wash-60-normal"), g("blouse", "viscose", "iso-wash-30-mild"), g("jeans", "denim", "iso-wash-30-normal"), g("leggings", "activewear", "iso-wash-40-mild"), g("jumper", "wool", "iso-wash-40-very-mild"), g("bra", "", "iso-wash-hand-40")];
    const plan = computePlan(items, { shirt: "light", towels: "light", blouse: "light", bra: "light", jeans: "dark", leggings: "dark", jumper: "dark" });
    expect(plan.batches.map((b) => [b.items.join("+"), b.kind, b.maxTemp, b.cycle])).toEqual([["shirt+towels", "general", 40, 0], ["blouse", "delicates", 30, 1], ["jeans+leggings", "general", 30, 1], ["jumper", "delicates", 40, 2]]);
    expect(plan.pending.map((p) => p.item.id)).toEqual(["bra"]);
  });
});