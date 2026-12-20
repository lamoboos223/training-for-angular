# 11. Read the Observable responses

Handbook: [Reactive programming](../../handbook/11-reactive-programming.md)

`HttpClient` returns an Observable. The request starts when you `subscribe()`.

```ts
this.api.list().subscribe({
  next: (items) => this.items.set(items),
  error: () => this.error.set('Could not load items'),
});
```

That is enough for this app. Each GET, POST, or DELETE sends one value, then completes.

If you prefer `async/await`:

```ts
const items = await firstValueFrom(this.api.list());
this.items.set(items);
```

`firstValueFrom` comes from `rxjs`. The demo uses `subscribe()`.

Do not subscribe in the template by hand. The store owns the subscription.
