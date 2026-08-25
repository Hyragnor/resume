import { Component, computed, signal } from "@angular/core";
import { LiveEvent } from "../models/types";

@Component({
  'selector': 'app-overview',
  'styleUrl': './overview.css',
  'templateUrl': './overview.html',
})
export class Overview {
  private currentPeriod = signal<null | string>(null);
  protected readonly events: Array<LiveEvent> = [];

  event = computed(() => {
    return this.currentPeriod() ? this.events.find(({ id }) => id === this.currentPeriod()) : null;
  });

  setCurrentPeriod(event: MouseEvent, period: string) {
    event.preventDefault();
    this.currentPeriod.set(this.currentPeriod() === period ? null : period);
    this.currentPeriod.set(period);
  }

  deselectCurrentPeriod() {
    this.currentPeriod.set(null);
  }
}
