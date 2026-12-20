# 13. OnPush and track

Handbook: [Change detection](../../handbook/13-change-detection.md)

Mark the card as `OnPush`. It updates when its input signal changes or when Delete is clicked.

```ts
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-item-card',
  templateUrl: './item-card.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ItemCard {
  readonly item = input.required<Item>();
  readonly deleted = output<number>();
}
```

Keep a stable identity in the list:

```html
@for (item of store.items(); track item.id) {
  <app-item-card [item]="item" (deleted)="store.remove($event)" />
}
```

`track item.id` tells Angular which row is which after add or delete.
