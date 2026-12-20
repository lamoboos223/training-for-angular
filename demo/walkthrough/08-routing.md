# 08. List page and item page

Handbook: [Routing and navigation](../../handbook/08-routing.md)

`src/app/app.routes.ts`:

```ts
import { Routes } from '@angular/router';
import { ItemList } from './items/item-list/item-list';

export const routes: Routes = [
  { path: '', component: ItemList },
  {
    path: 'items/:id',
    loadComponent: () =>
      import('./items/item-detail/item-detail').then((m) => m.ItemDetail),
  },
];
```

`src/app/app.html`:

```html
<h1>Items</h1>
<a routerLink="/">All Items</a>
<router-outlet />
```

Import `RouterLink` and `RouterOutlet` in `App`. The list is shown by the route, so `app.html` does not need `<app-item-list />`.

`src/app/items/item-detail/item-detail.ts`:

```ts
import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-item-detail',
  templateUrl: './item-detail.html',
})
export class ItemDetail {
  private readonly route = inject(ActivatedRoute);
  protected readonly id = this.route.snapshot.paramMap.get('id');
}
```

`item-detail.html`:

```html
<p>Item Detail: {{ id }}</p>
```

Open [http://localhost:4200/items/1](http://localhost:4200/items/1). The page should show `Item Detail: 1`. Step 12 loads that item from `GET /items/{id}`.
