import { Greeting } from './greeting';

export class Greeter {
  constructor(private greeting: Greeting) {}

  text(): string {
    return `${this.greeting.message} ${this.greeting.audience}`;
  }
}
