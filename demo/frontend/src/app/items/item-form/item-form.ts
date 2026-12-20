import { Component, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
@Component({
  selector: 'app-item-form',
  imports: [ReactiveFormsModule],
  templateUrl: './item-form.html',
  styleUrl: './item-form.css',
})
export class ItemForm {
  readonly saved = output<string>();

  protected readonly form = new FormGroup({
    name: new FormControl('', { nonNullable: true , validators: [Validators.required, Validators.minLength(3)]}),
  });

  protected save(): void {
    if (this.form.invalid) {
      return;
    }
    this.saved.emit(this.form.controls.name.value);
    this.form.reset();
  }
}
