import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  OnDestroy,
  AfterViewInit
} from "@angular/core";
import { BaseComponentComponent } from "../base-component/base-component.component";
import {
  ENEMY_EXP_START_LEVEL,
  PRESTIGE_MULTI_PER_LEVEL,
  PRESTIGE_MULTI_EXP
} from "../model/CONSTANTS";

@Component({
  selector: "app-prestige",
  templateUrl: "./prestige.component.html",
  styleUrls: ["./prestige.component.scss"],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PrestigeComponent
  extends BaseComponentComponent
  implements OnInit, OnDestroy, AfterViewInit {
  PRESTIGE_MULTI_PER_LEVEL = PRESTIGE_MULTI_PER_LEVEL;
  PRESTIGE_MULTI_EXP = PRESTIGE_MULTI_EXP;
  newSlots = 0;
  nextEnemy = 0;
  ngOnInit() {
    this.ms.game.prestigeManager.prestigePage = true;
    this.ms.game.prestigeManager.loadNextMultiplier();
    this.newSlots = this.getNextCardSlots();
    this.nextEnemy = Math.max(
      this.ms.game.enemyManager.maxLevel,
      ENEMY_EXP_START_LEVEL
    );
    super.ngOnInit();
    this.subscriptions.push(
      this.ms.updateEmitter.subscribe((ev) => {
        this.nextEnemy = Math.max(
          this.ms.game.enemyManager.maxLevel,
          ENEMY_EXP_START_LEVEL
        );
        this.newSlots = this.getNextCardSlots();
      })
    );
  }
  ngOnDestroy() {
    this.ms.game.prestigeManager.prestigePage = true;
    super.ngOnDestroy();
  }
  getMultiplierClass() {
    if (
      this.ms.game.prestigeManager.nextPrestigeMultiplier.gt(
        this.ms.game.prestigeManager.prestigeMultiplier
      )
    ) {
      return "text-success";
    }
    if (
      this.ms.game.prestigeManager.nextPrestigeMultiplier.lt(
        this.ms.game.prestigeManager.prestigeMultiplier
      )
    ) {
      return "text-danger";
    }
    return "";
  }
  getNextCardSlots(): number {
    const game = this.ms.game;
    return game.nextCardSlotTotal - game.prestigeManager.maxCards;
  }
  quitChallenge() {
    this.ms.game.quitChallenge();
  }
}
