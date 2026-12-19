import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal<string>('Loading...');

  constructor() {
    void this.loadTitle();
  }

  private async loadTitle(): Promise<void> {
    const message = await Promise.resolve('Bye World');
    this.title.set(message);
  }
}
