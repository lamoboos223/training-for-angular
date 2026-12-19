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

An interface describes the shape of **data**, not a component. A component class holds page state. An interface describes an object such as a greeting or a user profile.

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

`hello-world` keeps this in its own file, `src/app/greeting.ts`.

## Classes

A class groups data and behavior. Angular components are classes.

```ts
export class Greeter {
  constructor(private greeting: Greeting) {}

  text(): string {
    return `${this.greeting.message} ${this.greeting.audience}`;
  }
}
```

`hello-world` keeps this class in `src/app/greeter.ts`. Angular convention is one main type per file: interface, helper class, and component each get their own file.

`Greeter` is a normal class. `App` is also a class, but `@Component` makes it an Angular **component**: a class that owns the page data, HTML, and CSS.

From `hello-world/src/app/app.ts`:

```ts
import { Greeter } from './greeter';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly greeter = new Greeter({ message: 'Hello', audience: 'World' });
  protected readonly title = signal<string>(this.greeter.text());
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

## Access modifiers

TypeScript supports:

| Modifier | Meaning |
| --- | --- |
| `public` | Accessible everywhere |
| `private` | Accessible only inside the class |
| `protected` | Accessible inside the class and subclasses |
| `readonly` | Cannot be reassigned after initialization |

If you omit the modifier, the member is `public`.

```ts
export class App {
  private readonly greeter = new Greeter({ message: 'Hello', audience: 'World' });
  protected readonly title = signal<string>(this.greeter.text());
}
```

- `greeter` is `private`: only `App` uses it
- `title` is `protected`: `app.html` can read it, other files should not
- `readonly` means you cannot write `this.title = ...` later

Angular templates can read `public` and `protected` members. They cannot read `private` members. That is why template data is usually `protected`.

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

The same idea works for API results. One interface can wrap any data type:

```ts
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message: string;
}
```

`hello-world` keeps this in `src/app/api-response.ts`. The user page fills in `T` with `UserProfile`:

```ts
protected readonly response = signal<ApiResponse<UserProfile>>({
  data: { name: 'John Doe', email: 'john.doe@example.com', age: 30 },
  success: true,
  message: 'User loaded',
});
```

`ApiResponse<UserProfile>` means: `data` is a `UserProfile`, not `string` or `number`.

## Signals

A signal is a value Angular watches. When the value changes, Angular updates the template.

```ts
protected readonly title = signal<string>(this.greeter.text());
```

The template reads it by calling it:

```html
{{ title() }}
```

`title` is the signal. `title()` is the current string.

In `hello-world` the title never changes, so a plain field would also work. Signals matter when the value changes later. `bye-world` starts as `Loading...`, then updates:

```ts
this.title.set('Bye World');
```

`readonly` means you cannot replace the signal object. You can still change its inner value with `title.set(...)`.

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
| Interface | `hello-world/src/app/greeting.ts` |
| Class | `hello-world/src/app/greeter.ts` |
| Component class | `hello-world/src/app/app.ts` |
| Access modifiers | `private greeter`, `protected title` in `app.ts` |
| Generic `signal<string>` | both `app.ts` files |
| Generic `ApiResponse<T>` | `hello-world/src/app/api-response.ts` |
| Signal updates | `bye-world/src/app/app.ts` |
| Promise + `async/await` | HTTP calls such as `fetch('/api/title')` |
