# 14. Defer, pipe, and accessibility

Handbook: [Advanced Angular](../../handbook/14-advanced.md)

Add a custom pipe that labels an item:

```ts
// src/app/items/item-label.pipe.ts
import { Pipe, PipeTransform } from '@angular/core';
import { Item } from './item';

@Pipe({ name: 'itemLabel' })
export class ItemLabelPipe implements PipeTransform {
  transform(item: Item): string {
    return `#${item.id} ${item.name}`;
  }
}
```

Use it in the card:

```html
<p>{{ item() | itemLabel }}</p>
```

Give the delete button a clear name:

```html
<button type="button" (click)="remove()" [attr.aria-label]="'Delete ' + item().name">
  Delete
</button>
```

Defer the form until the list is on screen:

```html
@defer {
  <app-item-form (saved)="store.add($event)" />
} @placeholder {
  <p>Loading form...</p>
}
```

Show item names as text. Do not bind API text with `innerHTML`.
