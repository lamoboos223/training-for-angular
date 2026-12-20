import { Component, input, output } from '@angular/core';
import { Item } from '../item';
import { LowerCasePipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-item-card',
  imports: [UpperCasePipe, LowerCasePipe],
  templateUrl: './item-card.html',
  styleUrl: './item-card.css',
})
export class ItemCard {
  readonly item = input.required<Item>();
  readonly deleted = output<number>();

  protected remove(): void {
    this.deleted.emit(this.item().id);
  }
}
