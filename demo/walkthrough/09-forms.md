# 09. Add-item form

Handbook: [Forms and validation](../../handbook/09-forms.md)

Use a reactive form. The name is required.

`src/app/items/item-form/item-form.ts`:

```ts
import { Component, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-item-form',
  templateUrl: './item-form.html',
})
export class ItemForm {
  readonly saved = output<string>();

  protected readonly form = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  protected save(): void {
    if (this.form.invalid) {
      return;
    }

    this.saved.emit(this.form.controls.name.value);
    this.form.reset();
  }
}
```

`src/app/items/item-form/item-form.html`:

```html
<form [formGroup]="form" (ngSubmit)="save()">
  <label>
    Name
    <input formControlName="name" />
  </label>
  <button type="submit" [disabled]="form.invalid">Add</button>
</form>
```

Put `<app-item-form (saved)="onSaved($event)" />` above the list, import `ItemForm` in `ItemList`, and log the name in `onSaved` for now.
