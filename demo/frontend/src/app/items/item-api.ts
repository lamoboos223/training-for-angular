import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_URL } from './api-url';
import { Item } from './item';
@Injectable({
  providedIn: 'root'
})
export class ItemApi {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = inject(API_URL);

  list() {
    return this.http.get<Item[]>(`${this.apiUrl}/items`);
  }

  create(itemName: string) {
    return this.http.post<Item>(`${this.apiUrl}/items`, {name: itemName});
  }

  // update(item: Item) {
  //   return this.http.put<Item>(`${this.apiUrl}/items/${item.id}`, item);
  // }

  delete(id: number) {
    return this.http.delete<void>(`${this.apiUrl}/items/${id}`);
  }

  get(id: number) {
    return this.http.get<Item>(`${this.apiUrl}/items/${id}`);
  }
}
