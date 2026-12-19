# 10. State management

**State** is the data the app is showing or using right now. **State management** is how you store that data, change it, and keep the screen in sync.

In `hello-world`, state includes:

- `title` in `App`
- `response` and `skills` in `User`

```ts
protected readonly title = signal<string>(this.greeter.text());
```

When state changes, the UI should change with it. `bye-world` does that:

```ts
this.title.set('Bye World');
```

The heading starts as `Loading...`, then the state becomes `Bye World`, and Angular redraws the page.

## Where state lives

| App size | Where to keep state |
| --- | --- |
| One component | a field or signal on that component |
| A few related components | a parent component, passed down |
| Many screens | a shared service |

For these tutorials, component signals are enough.

For a large app, many screens may need the same data, such as the logged-in user. Keep that data in a service so every component reads one source of truth.

Libraries such as NgRx exist for big apps. You do not need them here.
