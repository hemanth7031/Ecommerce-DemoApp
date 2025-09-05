import { Component, inject, input } from '@angular/core';
import { Product } from '../../../models/products.model';
import { CurrencyPipe } from '@angular/common';
import { PrimaryButton } from "../../primary-button/primary-button";
import { CartService } from '../../services/cart';
@Component({
  selector: 'app-product-card',
  imports: [CurrencyPipe, PrimaryButton],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss'
})
export class ProductCard {
  product = input.required<Product>()
  cartService = inject(CartService)
}
