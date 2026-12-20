# 02. Create the item files

Handbook: [The src/app folder](../../handbook/02-app-folder.md)

New UI code goes inside `src/app`. Generate one folder per feature.

From `demo/frontend`:

```bash
ng generate component items/item-list
ng generate component items/item-card
ng generate component items/item-form
ng generate component items/item-detail
ng generate service items/item-api
ng generate service items/item-store
```

Add the data shape as an interface, not as a component:

```ts
// src/app/items/item.ts
export interface Item {
  id: number;
  name: string;
}
```

```text
src/app/
├── app.ts
├── app.html
├── app.routes.ts
└── items/
    ├── item.ts
    ├── api-url.ts
    ├── item-api.ts
    ├── item-store.ts
    ├── item-list/
    ├── item-card/
    ├── item-form/
    └── item-detail/
```
