import { IBase } from "../iBase";
import {
  TEN,
  ZERO,
  ONE,
  PRESTIGE_FULL_VALUE_RANKS,
  PRESTIGE_POINT_QUANTITY,
  PRESTIGE_POINT_ICON
} from "../CONSTANTS";
import { Game } from "../game";

export class PrestigePoint implements IBase {
  id: string;
  name: string;
  description?: string;
  icon?: string;
  colorClass?: string;
  price = TEN;
  maxBuy = ZERO;
  max = Decimal.MAX_VALUE;
  realQuantity = ZERO;
  requiredPoint: PrestigePoint;
  requiredQuantity = PRESTIGE_POINT_QUANTITY;
  dependantPoints: PrestigePoint[];
  unLocked = true;
  typeIcon = PRESTIGE_POINT_ICON;
  multiplied = true;

  onBuy: (quantity: Decimal) => void;
  reload() {
    const pm = Game.getGame().prestigeManager;
    this.maxBuy = pm.experience.div(this.price).floor();
    this.maxBuy = Decimal.min(this.maxBuy, this.max.minus(this.realQuantity));
  }
  buy(quantity: Decimal = ONE): boolean {
    if (!this.unLocked) return false;

    const pm = Game.getGame().prestigeManager;
    const price = this.price.times(quantity);
    if (pm.experience.lt(price)) return false;
    if (this.realQuantity.plus(quantity).gt(this.max)) return false;
    this.realQuantity = this.realQuantity.plus(quantity);
    pm.experience = pm.experience.minus(price);
    if (this.dependantPoints) {
      this.dependantPoints.forEach((point) => point.checkLock());
    }
    Game.getGame().prestigeManager.reloadSpentPoints();
    if (this.onBuy) this.onBuy(quantity);
    return true;
  }
  get quantity(): Decimal {
    if (!this.multiplied) return this.realQuantity;

    const fullValueRanks = PRESTIGE_FULL_VALUE_RANKS;
    let effectiveRanks = this.realQuantity;
    if (this.max.eq(Decimal.MAX_VALUE) && effectiveRanks.gt(fullValueRanks)) {
      effectiveRanks = effectiveRanks
        .minus(fullValueRanks)
        .div(fullValueRanks)
        .plus(1)
        .pow(0.5)
        .minus(1)
        .times(2 * fullValueRanks)
        .plus(fullValueRanks);
    }
    return effectiveRanks.times(Game.getGame().prestigeManager.prestigeMultiplier);
  }
  checkLock(): boolean {
    if (!this.requiredPoint) this.unLocked = true;
    else {
      this.unLocked = this.requiredPoint.realQuantity.gte(
        this.requiredQuantity
      );
    }
    return this.unLocked;
  }
  //#region
  getSave() {
    return { i: this.id, r: this.realQuantity };
  }
  load(data: any) {
    if (!("i" in data && data.i === this.id)) return false;
    if ("r" in data) this.realQuantity = new Decimal(data.r);
  }
  //#endregion
}
