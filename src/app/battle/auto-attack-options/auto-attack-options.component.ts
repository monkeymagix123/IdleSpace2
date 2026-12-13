import { Component, ChangeDetectionStrategy } from "@angular/core";
import { BaseComponentComponent } from "src/app/base-component/base-component.component";

@Component({
  selector: "app-auto-attack-options",
  templateUrl: "./auto-attack-options.component.html",
  styleUrls: ["./auto-attack-options.component.scss"],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AutoAttackOptionsComponent extends BaseComponentComponent {
  allMinPercent: number | null = null;

  setAllMinPercent() {
    if (!Number.isFinite(this.allMinPercent)) return;

    const minPercent = Math.max(0, Math.min(100, this.allMinPercent));
    this.allMinPercent = minPercent;
    for (const option of this.ms.game.enemyManager.autoAttackOptions) {
      option.minPercent = minPercent;
    }
  }
}
