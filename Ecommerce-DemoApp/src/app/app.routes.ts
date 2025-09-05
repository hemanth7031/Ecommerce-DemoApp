import { Routes } from '@angular/router';
import { ProductsList } from '../components/pages/products-list/products-list';
import { Cart } from '../components/pages/cart/cart';

export const routes: Routes = [{
    path:'',
    pathMatch: 'full',
    component: ProductsList
},
{
    path: 'cart',
    component: Cart
}
];
