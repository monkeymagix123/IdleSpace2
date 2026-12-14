
import { Game } from "../game";

describe("PrestigeManager", () => {
  it("applies module price tiers in prerequisite order when loading cards", () => {
    const { prestigeManager } = new Game();
    expect(prestigeManager.modulePriceGrowthRate).toBe(1.06);

    prestigeManager.load({ c: ["w9"] });
    expect(prestigeManager.modulePriceGrowthRate).toBe(1.05);

    prestigeManager.load({ c: ["w9--"] });
    expect(prestigeManager.modulePriceGrowthRate).toBe(1.05);

    prestigeManager.load({ c: ["w9-"] });
    expect(prestigeManager.modulePriceGrowthRate).toBe(1.03);

    const savedCards = prestigeManager.getSave().c;
    expect(savedCards).toEqual(["w9", "w9-", "w9--"]);

    const restored = new Game().prestigeManager;
    restored.load({ c: ["w9", "w9-"] });
    expect(restored.modulePriceGrowthRate).toBe(1.04);
  });

  it("prestige points should have unique ids", () => {
    const game = new Game();
    const ids = game.prestigeManager.prestigePoints.map((u) => u.id);
    const ok = new Set(ids).size === ids.length;

    if (!ok) {
      const count = new Array<{ id: string; quantity: number }>();
      ids.forEach((id) => {
        let item = count.find((i) => i.id === id);
        if (!item) {
          item = { id, quantity: 0 };
          count.push(item);
        }
        item.quantity++;
      });
      const nonUnique = count.filter((c) => c.quantity > 1);
      console.log(JSON.stringify(nonUnique));
    }
    expect(ok).toBeTruthy();
  });
});
