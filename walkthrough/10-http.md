# 10. Call the API

Handbook: [HTTP and API integration](../handbook/10-http.md)

Enable `HttpClient` in `app.config.ts`:

```ts
import { provideHttpClient } from '@angular/common/http';

providers: [
  provideHttpClient(),
  { provide: API_URL, useValue: 'http://localhost:8000' },
  // keep the existing providers
]
```

In `ItemList`, stop using the sample array. Load from the API:

```ts
private readonly api = inject(ItemsApi);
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

Wire the form and delete button to `api.create()` and `api.delete()`, then reload the list.

In `item-list.html`:

```html
@if (loading()) {
  <p>Loading...</p>
}
@if (error()) {
  <p>{{ error() }}</p>
}
```

With `backend-api` running, the page should show Milk and Bread from the API. Add Eggs, then delete it.
