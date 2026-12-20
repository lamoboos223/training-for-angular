# 12. Keep items in a store

Handbook: [State management](../../handbook/12-state-management.md)

Move server state into `ItemStore`.

`src/app/items/item-store.ts`:

```ts
import { Injectable, signal, inject, computed } from '@angular/core';
import { ItemApi } from './item-api';
import { Item } from './item';

@Injectable({ providedIn: 'root' })
export class ItemStore {
  private readonly api = inject(ItemApi);

  readonly items = signal<Item[]>([]);
  readonly loading = signal(false);
  readonly error = signal('');
  readonly count = computed(() => this.items().length);
  readonly selectedItem = signal<Item | null>(null);

  load(): void {
    this.loading.set(true);
    this.error.set('');
    this.api.list().subscribe({
      next: (items) => this.items.set(items),
      error: () => this.error.set('Could not load items'),
      complete: () => this.loading.set(false),
    });
  }

  add(itemName: string): void {
    this.api.create(itemName).subscribe({
      next: () => this.load(),
      error: () => this.error.set('Could not add item'),
    });
  }

  remove(id: number): void {
    this.api.delete(id).subscribe({
      next: () => this.load(),
      error: () => this.error.set('Could not remove item'),
    });
  }

  getItem(id: number): void {
    this.error.set('');
    this.api.get(id).subscribe({
      next: (item) => this.selectedItem.set(item),
      error: () => this.error.set('Could not get item'),
    });
  }
}
```

`src/app/items/item-list/item-list.ts`:

```ts
export class ItemList {
  protected readonly itemStore = inject(ItemStore);

  ngOnInit(): void {
    this.itemStore.load();
  }

  protected onSaved(itemName: string): void {
    this.itemStore.add(itemName);
  }

  protected onDeleted(id: number): void {
    this.itemStore.remove(id);
  }
}
```

`item-list.html`:

```html
<app-item-form (saved)="onSaved($event)" />

@if (itemStore.loading()) {
  <p>Loading...</p>
}
@if (itemStore.error()) {
  <p>{{ itemStore.error() }}</p>
}

@for (item of itemStore.items(); track item.id) {
  <app-item-card [item]="item" (deleted)="onDeleted($event)" />
}
```

The form draft stays in `ItemForm`. That is UI state. The item list is server state.

Load one item on the detail page. `getItem()` is async, so store the result in `selectedItem` and read that signal in the template. Do not return the item from `getItem()`.

`src/app/items/item-detail/item-detail.ts`:

```ts
export class ItemDetail implements OnInit {
  private readonly route = inject(ActivatedRoute);
  protected readonly itemStore = inject(ItemStore);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.itemStore.getItem(id);
  }
}
```

`item-detail.html`:

```html
@if (itemStore.selectedItem(); as item) {
  <p>{{ item.id }}: {{ item.name }}</p>
}
@if (itemStore.error()) {
  <p>{{ itemStore.error() }}</p>
}
```

Open [http://localhost:4200/items/1](http://localhost:4200/items/1). The page should show `1: Milk`.
