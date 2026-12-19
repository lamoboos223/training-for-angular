# 05. Core foundations

These are the building blocks of every Angular application.

## TypeScript

Angular is written in TypeScript: JavaScript plus **types**.

```ts
const message: string = 'Hello World';
const port: number = 8081;
```

An **interface** describes data, not a component:

```ts
export interface Greeting {
  message: string;
  audience: string;
}
```

A **class** groups data and behavior. `hello-world` keeps `Greeting` in `greeting.ts` and `Greeter` in `greeter.ts`.

A **generic** is a type placeholder: `signal<string>`, `ApiResponse<UserProfile>`.

A **decorator** adds metadata to a class. `@Component({...})` marks `App` as a component.

Access modifiers:

| Modifier | Meaning |
| --- | --- |
| `public` | Accessible everywhere |
| `private` | Accessible only inside the class |
| `protected` | Accessible inside the class and subclasses |
| `readonly` | Cannot be reassigned after initialization |

Templates can read `public` and `protected` members, not `private` ones.

Promises and `async/await` work like C# `Task`:

```ts
async function loadTitle(): Promise<string> {
  const response = await fetch('/api/title');
  return response.text();
}
```

## Components

A component is a class with HTML and CSS. Compose the UI from small components.

```ts
@Component({
  selector: 'app-user',
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {}
```

The parent uses the child selector and lists the child in `imports`. Do not create a component with `new User()`.

In `hello-world`, `App` is the parent and `User` is the child.

`src/app/app.ts`:

```ts
import { User } from './user/user';

@Component({
  imports: [User],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}
```

`src/app/app.html`:

```html
<app-user (selected)="onSelected($event)"></app-user>
```

Angular sees `<app-user>`, creates a `User` component, and renders `user.html`.

`new User()` is not used to draw the page. Angular creates the component when it finds the selector.

`new` is for normal classes, such as `new Greeter(...)` in `app.ts`. In tests, Angular still creates the component for you:

```ts
fixture = TestBed.createComponent(User);
component = fixture.componentInstance;
```

That is the test helper creating `User`, not your page code.

## Templates

Angular shows a page in three steps:

1. `index.html` loads `<app-root>`
2. `main.ts` starts `App`
3. Angular renders `app.html` inside `<app-root>`

`index.html` is not an Angular template. Child selectors belong in `app.html`.

## Data binding

| Kind | Syntax | Direction |
| --- | --- | --- |
| Interpolation | `{{ title() }}` | component → template |
| Property | `[disabled]="saving()"` | component → template |
| Event | `(click)="select()"` | template → component |
| Two-way | `[(ngModel)]="name"` | both ways |

`hello-world` uses interpolation for the title and a click event on the user card.

## Directives

Directives change the DOM.

- `@if` / `@for`: built-in control flow
- Attribute directives: change appearance or behavior, such as `ngClass`

```html
@if (response().success) {
  <p>{{ response().data.name }}</p>
}

@for (skill of skills; track skill) {
  <li>{{ skill }}</li>
}
```

## Pipes

A pipe transforms a value in the template.

```html
<p>{{ response().data.name | uppercase }}</p>
```

Angular includes pipes such as `uppercase`, `date`, and `currency`. You can also write a custom pipe.

## Lifecycle hooks

A component is created, initialized, updated, and destroyed.

| Hook | When |
| --- | --- |
| `ngOnInit` | After Angular sets inputs. Load data here. |
| `ngOnChanges` | When an input changes |
| `ngOnDestroy` | Before Angular destroys the component. Clean up here. |

```ts
export class User implements OnInit, OnDestroy {
  ngOnInit(): void {
    // start work
  }

  ngOnDestroy(): void {
    // stop timers, unsubscribe
  }
}
```

Load data in `ngOnInit`, not in the constructor, when the work depends on Angular being ready.
