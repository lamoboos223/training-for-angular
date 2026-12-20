import { Routes } from '@angular/router';
import { ItemList } from './items/item-list/item-list';

export const routes: Routes = [
    { path: '', component: ItemList },
    {
        path: 'items/:id',
        loadComponent: () => 
            import('./items/item-detail/item-detail').then(m => m.ItemDetail)
    }
];
