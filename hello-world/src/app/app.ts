import { Component, signal } from '@angular/core';
import { Greeter } from './greeter';
import { User } from './user/user';

@Component({
  imports: [User],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private readonly greeter = new Greeter({
    message: 'Hello',
    audience: 'World',
  });

  protected readonly title = signal<string>(this.greeter.text());
  protected readonly selectedName = signal('');

  protected onSelected(name: string): void {
    this.selectedName.set(name);
  }
}
