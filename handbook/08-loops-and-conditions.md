# 08. Loops and conditions

Use conditions to choose what happens. Use loops to repeat work.

## TypeScript

```ts
if (age >= 18) {
  status = 'adult';
} else {
  status = 'minor';
}

for (const skill of skills) {
  console.log(skill);
}
```

## Angular templates

In HTML, use `@if` and `@for`:

```html
@if (response().success) {
  <p>{{ response().data.name }}</p>
} @else {
  <p>{{ response().message }}</p>
}

<ul>
  @for (skill of skills; track skill) {
    <li>{{ skill }}</li>
  }
</ul>
```

- `@if` shows a block only when the condition is true
- `@else` is optional
- `@for` repeats a block for each item
- `track` tells Angular how to identify each item

`hello-world` uses both in `src/app/user/user.html`.
