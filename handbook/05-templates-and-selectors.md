# 05. Templates, selectors, and the browser

Angular shows a page in three steps:

1. `index.html` loads and contains `<app-root></app-root>`
2. `main.ts` starts the `App` component
3. Angular renders `app.html` inside `<app-root>`

`index.html` is **not** an Angular template. Putting `<app-user>` there does nothing useful. Only the root selector is bootstrapped.

## Selector

The selector is the HTML tag for a component:

```ts
@Component({
  selector: 'app-user',
  templateUrl: './user.html',
})
export class User {}
```

Use that tag in another Angular template:

```html
<app-user></app-user>
```

The parent must import the child:

```ts
@Component({
  imports: [User],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}
```

Do not create a component with `new User()`. Angular creates it when it sees the selector.

## Show data in the template

A template reads component fields with `{{ }}`:

```html
<p>{{ profile().name }}</p>
```

The field must be `protected` or `public`. A `private` field is hidden from the template.

If the value is a signal, call it: `profile()`. Then read the property: `profile().name`.

## Checklist

- Keep `index.html` limited to `<app-root>`
- Put child selectors in `app.html`, not in `index.html`
- Add the child class to the parent `imports` array
- Bind template text with `{{ }}`
- Expose template fields as `protected` or `public`
