# 06. Component communication

Components pass data down and events up.

## input()

The child receives data from the parent.

```ts
export class User {
  readonly profile = input.required<UserProfile>();
}
```

```html
<app-user [profile]="profile()" />
```

## output()

The child notifies the parent.

```ts
export class User {
  readonly selected = output<string>();

  select(): void {
    this.selected.emit(this.profile().name);
  }
}
```

```html
<app-user (selected)="onSelected($event)" />
```

`hello-world` uses this: `App` shows the selected user name.

## Two-way binding

`[(value)]` combines a property and an event. `[(ngModel)]` is the form version.

## Content projection

`ng-content` lets the parent put HTML inside the child:

```html
<app-card>
  <p>Projected content</p>
</app-card>
```

```html
<!-- card.html -->
<ng-content />
```

## Queries

- View query: find a child in this component’s template
- Content query: find projected content

```ts
readonly title = viewChild<ElementRef>('title');
```

## Services

When siblings need the same data, put it in a service instead of passing it through every parent. See the dependency injection lesson.
