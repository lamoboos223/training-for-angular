import { Component, signal } from '@angular/core';

interface Greeting {
  message: string;
  audience: string;
}

class Greeter {
  constructor(private greeting: Greeting) {}

  text(): string {
    return `${this.greeting.message} ${this.greeting.audience}`;
  }
}

@Component({
  imports: [],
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
}
