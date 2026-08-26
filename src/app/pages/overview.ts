import { Component, computed, signal } from "@angular/core";
import { LiveEventComponent } from "../components/live-event/live-event";
import { LiveEvent, ROOT } from "../models/types";

@Component({
  'selector': 'app-overview',
  'styleUrl': './overview.css',
  'templateUrl': './overview.html',
  'imports': [LiveEventComponent],
})
export class AppOverview {
  private currentPeriod = signal<null | string>(null);
  protected readonly events: Array<LiveEvent> = [
    {
      id: '39113037-3231-424c-b818-7be4a2465d3a',
      from: new Date(Date.parse('2014-08-01')),
      to: new Date(Date.parse('2017-07-30')),
      title: 'Ausbildung zum Fachinformatiker für Anwendungsentwicklung',
      description: 'Ausbildung zum Fachinformatiker für Anwendungsentwicklung bei der Firma Aberle GmbH in Dahn',
      parent: ROOT.id,
      techstack: [
        {
          duration: 3,
          id: 'c1e7f0d9-3b5a-4f8e-9c6e-2f1b5a1c2d3e',
          name: 'Delphi',
          link: null,
          icon: null,
        }
      ],
    }
  ];

  event = computed(() => {
    return this.currentPeriod() ? this.events.find(({ id }) => id === this.currentPeriod()) : null;
  });

  setCurrentPeriod(event: MouseEvent, period: string) {
    event.preventDefault();
    this.currentPeriod.set(this.currentPeriod() === period ? null : period);
  }

  deselectCurrentPeriod() {
    this.currentPeriod.set(null);
  }

  isSelectedPeriod(id: string) {
    return this.currentPeriod() === id;
  }
}
