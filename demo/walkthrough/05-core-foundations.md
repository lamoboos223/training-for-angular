# 05. Show the item list

Handbook: [Core foundations](../../handbook/05-core-foundations.md)

`Item` is an interface. `ItemList` is a component class. Do not create it with `new ItemList()`.

For this step, put sample data on the list so the template works before HTTP is added.

`src/app/items/item-list/item-list.ts`:

```ts
import { Component } from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { Item } from '../item';

@Component({
  selector: 'app-item-list',
  imports: [UpperCasePipe],
  templateUrl: './item-list.html',
})
export class ItemList {
  protected readonly items: Item[] = [
    { id: 1, name: 'Milk' },
    { id: 2, name: 'Bread' },
  ];
}
```

`src/app/items/item-list/item-list.html`:

```html
<ul>
  @for (item of items; track item.id) {
    <li>{{ item.id }}: {{ item.name | uppercase }}</li>
  }
</ul>
```

`src/app/app.ts`:

```ts
import { Component } from '@angular/core';
import { ItemList } from './items/item-list/item-list';

@Component({
  imports: [ItemList],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}
```

`src/app/app.html`:

```html
<h1>Items</h1>
<app-item-list />
```

The page should show `1: MILK` and `2: BREAD`.
