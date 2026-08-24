import { Component, signal } from "@angular/core";

@Component({
  'styleUrl': './overview.css',
  'templateUrl': './overview.html',
})

const ROOT = {
  id: '', //uuid
  from: new Date(),
  to: new Date(),
  title: '',
  description: '',
  parent: '',
}

interface LiveEvent {
  id: string;
  from: Date;
  to: Date;
  title: string;
  description: string;
  parent: string;
}

export class Overview {
  private currentPeriod = signal<null | string>(null);
  private events: Array<LiveEvent>;

  setCurrentPeriod(period: string) {
    this.currentPeriod.set(period);
  }

  deselectCurrentPeriod() {
    this.currentPeriod.set(null);
  }
}
