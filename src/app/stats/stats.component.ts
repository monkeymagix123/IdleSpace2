import { Component, OnInit } from "@angular/core";
import { MainService } from "../main.service";

@Component({
  selector: "app-stats",
  templateUrl: "./stats.component.html",
  styleUrls: ["./stats.component.scss"]
})
export class StatsComponent implements OnInit {
  constructor(public ms: MainService) {}

  ngOnInit(): void {}
}
