# 09. Forms and validation

Angular has two form styles. Prefer **Reactive Forms** for real applications.

| | Template-driven | Reactive |
| --- | --- | --- |
| Where | HTML | TypeScript |
| Fit | Simple forms | Complex forms |
| API | `ngModel` | `FormGroup`, `FormControl` |

## Reactive Forms

```ts
protected readonly form = new FormGroup({
  name: new FormControl('', { validators: [Validators.required] }),
  email: new FormControl('', { validators: [Validators.required, Validators.email] }),
});
```

```html
<form [formGroup]="form" (ngSubmit)="save()">
  <input formControlName="name" />
  <input formControlName="email" />
  <button type="submit" [disabled]="form.invalid">Save</button>
</form>
```

Import `ReactiveFormsModule` in the component `imports`.

## More building blocks

- `FormArray`: a list of controls, such as phone numbers
- Custom validator: a function that returns errors or `null`
- Cross-field validation: compare two controls, such as password and confirm
- Dynamic forms: build controls at runtime from a config

Check `form.invalid` before submit. Show errors from `control.errors`.
