# 06. Item card input and output

Handbook: [Component communication](../../handbook/06-component-communication.md)

The list owns the items. Each card receives one item and tells the parent when Delete is clicked.

`src/app/items/item-card/item-card.ts`:

```ts
import { Component, input, output } from '@angular/core';
import { Item } from '../item';

@Component({
  selector: 'app-item-card',
  templateUrl: './item-card.html',
})
export class ItemCard {
  readonly item = input.required<Item>();
  readonly deleted = output<number>();

  protected remove(): void {
    this.deleted.emit(this.item().id);
  }
}
```

`src/app/items/item-card/item-card.html`:

```html
<p>{{ item().id }}: {{ item().name }}</p>
<button type="button" (click)="remove()">Delete</button>
```

Update `item-list.html`:

```html
@for (item of items; track item.id) {
  <app-item-card [item]="item" (deleted)="onDeleted($event)" />
}
```

In `ItemList`, import `ItemCard` and add:

```ts
protected onDeleted(id: number): void {
  console.log('delete', id);
}
```

Clicking Delete should print the item id. The next steps will remove it for real.
