import { Component, computed, inject } from '@angular/core';
import { CartService } from '../../../services/cart';
import { PrimaryButton } from "../../../primary-button/primary-button";

@Component({
  selector: 'app-order-summary',
  imports: [PrimaryButton],
  templateUrl: './order-summary.html',
  styleUrl: './order-summary.scss'
})
export class OrderSummary {

  cardService = inject(CartService);
  total = computed(()=>{
    return this.cardService.cart().reduce((acc, item) => acc + item.price, 0);
  })
}
