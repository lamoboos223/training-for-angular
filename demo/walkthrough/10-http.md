# 10. Call the API

Handbook: [HTTP and API integration](../../handbook/10-http.md)

Enable `HttpClient` in `app.config.ts`:

```ts
import { provideHttpClient } from '@angular/common/http';

providers: [
  provideHttpClient(),
  { provide: API_URL, useValue: 'http://localhost:8000' },
  // keep the existing providers
]
```

Without `provideHttpClient()`, `ItemList` crashes with `No provider found for HttpClient`.

In `ItemList`, stop using the sample array. Load from the API:

```ts
private readonly api = inject(ItemApi);
protected readonly items = signal<Item[]>([]);
protected readonly loading = signal(false);
protected readonly error = signal('');

ngOnInit(): void {
  this.loading.set(true);
  this.api.list().subscribe({
    next: (items) => this.items.set(items),
    error: () => this.error.set('Could not load items'),
    complete: () => this.loading.set(false),
  });
}
```

`items` is a signal, so the template must call `items()`.

In `item-list.html`:

```html
@if (loading()) {
  <p>Loading...</p>
}
@if (error()) {
  <p>{{ error() }}</p>
}

@for (item of items(); track item.id) {
  <app-item-card [item]="item" (deleted)="onDeleted($event)" />
}
```

Wire the form and Remove button to `api.create()` and `api.delete()`, then reload the list.

The backend also has `GET /items/{id}`. `ItemApi.get(id)` calls that endpoint. Step 12 uses it on the detail page.

With `backend` running, the page should show Milk and Bread from the API. Add Eggs, then remove it. You can also open [http://localhost:8000/items/1](http://localhost:8000/items/1) and see `{ "id": 1, "name": "Milk" }`.
