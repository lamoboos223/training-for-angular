import { Component } from '@angular/core';
import { Item } from '../item';
import { LowerCasePipe, UpperCasePipe } from '@angular/common';
import { ItemCard } from '../item-card/item-card';
import { ItemForm } from '../item-form/item-form';
@Component({
  selector: 'app-item-list',
  imports: [UpperCasePipe, LowerCasePipe, ItemCard, ItemForm],
  templateUrl: './item-list.html',
  styleUrl: './item-list.css',
})
export class ItemList {

  protected readonly items: Item[] = [
    { id: 1, name: 'milk' },
    { id: 2, name: 'bread' },
    { id: 3, name: 'eggs' },
    { id: 4, name: 'cheese' },
    { id: 5, name: 'butter' },
    { id: 6, name: 'yogurt' },
    { id: 7, name: 'juice' },
    { id: 8, name: 'water' },
    { id: 9, name: 'coffee' },
    { id: 10, name: 'tea' }
  ];

  protected onDeleted(id: number): void {
    console.log('delete', id);
  }
  protected onSaved(name: string): void {
    console.log('save', name);
  }
}
