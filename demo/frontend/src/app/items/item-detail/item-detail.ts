import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ItemStore } from '../item-store';
@Component({
  selector: 'app-item-detail',
  imports: [],
  templateUrl: './item-detail.html',
  styleUrl: './item-detail.css',
})

export class ItemDetail implements OnInit {
  private readonly route = inject(ActivatedRoute);
  protected readonly itemStore = inject(ItemStore);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.itemStore.getItem(id);
  }
}
