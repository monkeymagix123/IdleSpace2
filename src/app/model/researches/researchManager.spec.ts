import { Game } from "../game";

describe("ResearchManager", () => {
  it("charges the configured science costs from the start of a fresh game", () => {
    const game = new Game();
    const { researchManager, resourceManager } = game;
    const metallurgist = researchManager.toDo[0];
    const physics = metallurgist.researchToUnlock.find((res) => res.id === "p");

    expect(metallurgist.total.toNumber()).toBe(500);
    expect(physics.total.toNumber()).toBe(1000);

    resourceManager.miner.quantity = new Decimal(30);
    resourceManager.technician.quantity = new Decimal(30);
    resourceManager.miner.afterBuy();
    resourceManager.metal.quantity = new Decimal(100);
    expect(resourceManager.scientist.buy(new Decimal(1))).toBeTrue();

    game.update(10);
    game.postUpdate(10);

    expect(researchManager.done).toEqual([]);
    expect(metallurgist.progress.toNumber()).toBe(10);
  });
});
