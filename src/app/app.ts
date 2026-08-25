import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppOverview } from './pages/overview';

@Component({
  imports: [RouterOutlet, AppOverview],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('resume');
}
