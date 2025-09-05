import { Component, inject, input } from '@angular/core';
import { Product } from '../../../../models/products.model';
import { Button } from "../../../button/button";
import { CartService } from '../../../services/cart';

@Component({
  selector: 'app-cart-item',
  imports: [Button],
  templateUrl: './cart-item.html',
  styleUrl: './cart-item.scss'
})
export class CartItem {
  item = input.required<Product>();
  cartService = inject(CartService);
}
0