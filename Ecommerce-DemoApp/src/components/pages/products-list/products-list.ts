import { Component, signal } from '@angular/core';
import { Product } from '../../../models/products.model';
import { ProductCard } from "../product-card/product-card";

@Component({
  selector: 'app-products-list',
  imports: [ProductCard],
  templateUrl: './products-list.html',
  styleUrl: './products-list.scss'
})
export class ProductsList {

  ngOnInit() {
    const res = fetch('https://fakestoreapi.com/products')
    .then(response => response.json())
    .then(data => {
      this.products.set(data);
      console.log(this.products());
    })
  }
  products = signal<Product[]>([
    // { "id": 1, "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops", "price": 109.95, "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg", "stock": 10 },
    // { "id": 2, "title": "Mens Casual Premium Slim Fit T-Shirts ", "price": 22.3, "image": "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg", "stock": 15 },
    // { "id": 3, "title": "Mens Cotton Jacket slightly different between on .", "price": 55.99, "image": "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg", "stock": 5 },
    // { "id": 4, "title": "Mens Casual Slim Fit slightly different between.", "price": 15.99, "image": "https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_.jpg", "stock": 0 }

  ]);
}
