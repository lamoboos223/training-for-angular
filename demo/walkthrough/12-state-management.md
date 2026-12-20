# 12. Keep items in a store

Handbook: [State management](../../handbook/12-state-management.md)

The list and the detail page both need items. Move server state into `ItemsStore`.

`src/app/items/items-store.ts`:

```ts
import { computed, inject, Injectable, signal } from '@angular/core';
import { ItemsApi } from './items-api';
import { Item } from './item';

@Injectable({ providedIn: 'root' })
export class ItemsStore {
  private readonly api = inject(ItemsApi);

  readonly items = signal<Item[]>([]);
  readonly loading = signal(false);
  readonly error = signal('');
  readonly count = computed(() => this.items().length);

  load(): void {
    this.loading.set(true);
    this.error.set('');
    this.api.list().subscribe({
      next: (items) => this.items.set(items),
      error: () => this.error.set('Could not load items'),
      complete: () => this.loading.set(false),
    });
  }

  add(name: string): void {
    this.api.create(name).subscribe({
      next: () => this.load(),
      error: () => this.error.set('Could not add item'),
    });
  }

  remove(id: number): void {
    this.api.delete(id).subscribe({
      next: () => this.load(),
      error: () => this.error.set('Could not delete item'),
    });
  }
}
```

`ItemList` should call `store.load()`, `store.add()`, and `store.remove()`. Read `store.items()` in the template.

The form draft stays in `ItemForm`. That is UI state. The item list is server state.
