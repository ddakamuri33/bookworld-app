import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css'
})
export class CheckoutComponent {
  placedOrderId: number | null = null;
  errorMessage: string | null = null;
  isPlacing = false;

  constructor(
    public cartService: CartService,
    private orderService: OrderService,
    private router: Router
  ) {}

  confirmOrder() {
    if (this.cartService.items().length === 0 || this.isPlacing) return;
    this.isPlacing = true;
    this.errorMessage = null;

    this.orderService.placeOrder(this.cartService.items()).subscribe({
      next: order => {
        this.placedOrderId = order.id;
        this.cartService.clearCart();
        this.isPlacing = false;
      },
      error: err => {
        // 409 = insufficient stock; backend message explains which book
        this.errorMessage =
          err?.error?.message || 'Could not place order. Please try again.';
        this.isPlacing = false;
      }
    });
  }

  goToOrders() {
    this.router.navigate(['/orders']);
  }
}
