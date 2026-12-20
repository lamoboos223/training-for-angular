import { Injectable, signal, inject, computed } from '@angular/core';
import { ItemApi } from './item-api';
import { Item } from './item';

@Injectable({
  providedIn: 'root',
})
export class ItemStore {
  private readonly api = inject(ItemApi);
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

  add(itemName: string): void {
    this.api.create(itemName).subscribe({
      next: () => this.load(),
      error: () => this.error.set('Could not add item')
    });
  }

  remove(id: number): void {
    this.api.delete(id).subscribe({
      next: () => this.load(),
      error: () => this.error.set('Could not remove item')
    });
  }
  
}
