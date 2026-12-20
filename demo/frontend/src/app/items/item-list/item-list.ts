import { Component, inject, signal } from '@angular/core';
import { LowerCasePipe, UpperCasePipe } from '@angular/common';
import { ItemCard } from '../item-card/item-card';
import { ItemForm } from '../item-form/item-form';
import { ItemStore } from '../item-store';
@Component({
  selector: 'app-item-list',
  imports: [UpperCasePipe, LowerCasePipe, ItemCard, ItemForm],
  templateUrl: './item-list.html',
  styleUrl: './item-list.css',
})
export class ItemList {

  protected readonly itemStore = inject(ItemStore);
  
  ngOnInit(): void {
    this.itemStore.load();
  }

  protected onSaved(itemName: string): void {
    this.itemStore.add(itemName);
  }

  protected onDeleted(id: number): void {
    this.itemStore.remove(id);
  }
}
