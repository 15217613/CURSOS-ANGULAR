import { Component, signal } from '@angular/core';
import { Hydrate } from './hydrate/hydrate';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Hydrate],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-19');
}
