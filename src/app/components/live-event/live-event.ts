import { Component, input } from "@angular/core";
import { LiveEvent } from "../../models/types";

@Component({
  selector: 'app-live-event',
  styleUrl: './live-event.css',
  templateUrl: './live-event.html',
})
export class LiveEventComponent {
  liveEvent = input.required<LiveEvent>();
}
