import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ItemList } from './items/item-list/item-list';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ItemList, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend');
}
