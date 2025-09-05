import { Component, inject, signal } from '@angular/core';
import { PrimaryButton } from "../primary-button/primary-button";
import { CartService } from '../services/cart';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [PrimaryButton,RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
  // title = signal("My Ecommerce")
  cartService = inject(CartService);
  showButtonClicked() {
    console.log("button clicked")
  }
}
