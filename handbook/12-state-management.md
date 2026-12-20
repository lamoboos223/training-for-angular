# 12. State management

**State** is the data the app is showing or using right now. **State management** is how you store it, change it, and keep the screen in sync.

In `hello-world`, state includes `title` in `App` and `response` / `skills` in `User`.

```ts
protected readonly title = signal<string>(this.greeter.text());
```

`hello-world` updates state later:

```ts
this.selectedName.set(name);
```

## Signals

- `signal()`: writable state
- `computed()`: derived state
- `effect()`: run side effects when signals change

```ts
readonly firstName = signal('John');
readonly lastName = signal('Doe');
readonly fullName = computed(() => `${this.firstName()} ${this.lastName()}`);
```

## Where state lives

| App size | Where to keep state |
| --- | --- |
| One component | a field or signal on that component |
| A few related components | a parent, passed down with `input()` |
| Many screens | a shared service |

A service can hold signals or a `BehaviorSubject`. That is RxJS-based state.

## Server state vs UI state

- **Server state**: users, messages, API results
- **UI state**: selected tab, dialog open, form draft

Do not mix them without a reason.

## NgRx

NgRx Store uses actions, reducers, and selectors. NgRx Signal Store is a lighter signal-based option. You do not need NgRx in every project. Use it when many features share complex state.
