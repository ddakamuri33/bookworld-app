import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {
  constructor(public cartService: CartService) {}

  increase(bookId: number) {
    this.cartService.increaseQuantity(bookId);
  }

  decrease(bookId: number) {
    this.cartService.decreaseQuantity(bookId);
  }

  remove(bookId: number) {
    this.cartService.removeFromCart(bookId);
  }
}
