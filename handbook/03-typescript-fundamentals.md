# 03. TypeScript fundamentals

Angular is written in TypeScript. TypeScript is JavaScript plus **types**. Types catch mistakes before the app runs.

Spend time on these six ideas: types, interfaces, classes, generics, promises, and `async/await`.

## Types

A type says what kind of value a variable can hold.

```ts
const message: string = 'Hello World';
const port: number = 8081;
const ready: boolean = true;
```

If you assign the wrong kind of value, TypeScript reports an error.

## Interfaces

An interface describes the shape of an object.

```ts
interface Greeting {
  message: string;
  audience: string;
}

const hello: Greeting = {
  message: 'Hello',
  audience: 'World',
};
```

`hello-world` uses this in `src/app/app.ts`.

## Classes

A class groups data and behavior. Angular components are classes.

```ts
class Greeter {
  constructor(private greeting: Greeting) {}

  text(): string {
    return `${this.greeting.message} ${this.greeting.audience}`;
  }
}
```

`Greeter` is a normal class. `App` is also a class, but `@Component` makes it an Angular **component**: a class that owns the page data, HTML, and CSS.

From `hello-world/src/app/app.ts`:

```ts
@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal<string>('Hello World');
}
```

- `class App` holds the component data, here `title`
- `@Component` tells Angular to render `app.html` inside `<app-root>`
- `export` lets other files import `App`

`hello-world/src/main.ts` starts the app with that class:

```ts
import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';

bootstrapApplication(App, appConfig);
```

`index.html` contains `<app-root></app-root>`. Angular creates an `App` object and draws it there. `bye-world` uses the same pattern.

## Generics

A generic is a type placeholder. You fill it in when you use it.

```ts
function identity<T>(value: T): T {
  return value;
}

identity<string>('Hello World'); // string
identity<number>(8081);          // number
```

Angular uses generics everywhere. `signal<string>('Hello World')` means “a signal that holds a string”.

## Promises

A `Promise` is TypeScript’s `Task`.

| C# | TypeScript |
| --- | --- |
| `Task` | `Promise<void>` |
| `Task<string>` | `Promise<string>` |
| `HttpClient.GetStringAsync("/api/title")` | `fetch('/api/title')` |

The request is sent now. The backend answers later. Until then you have a promise, not the response.

```ts
const response: Promise<Response> = fetch('/api/title');
```

`response` is not the HTTP body yet. It is the unfinished request that will produce a `Response`.

## async/await

This is the same `async/await` you already know from C#. `await` unwraps the promise, just as it unwraps a `Task`.

```ts
async function loadTitle(): Promise<string> {
  const response = await fetch('/api/title');
  return response.text();
}
```

- `async` makes the function return a `Promise`, like C# `async Task<string>`
- `await` waits for the backend, then gives you the `Response`
- `response.text()` reads the body as a string

## In these projects

| Idea | Where to look |
| --- | --- |
| Interface + class | `hello-world/src/app/app.ts` |
| Generic `signal<string>` | both `app.ts` files |
| Promise + `async/await` | HTTP calls such as `fetch('/api/title')` |
