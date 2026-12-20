# 13. Track each item

Handbook: [Change detection](../../handbook/13-change-detection.md)

Keep a stable identity in the list:

```html
@for (item of itemStore.items(); track item.id) {
  <app-item-card [item]="item" (deleted)="onDeleted($event)" />
}
```

`track item.id` tells Angular which row is which after add or remove. Without it, Angular may recreate the card DOM nodes.
