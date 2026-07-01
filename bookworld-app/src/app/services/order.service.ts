import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { tap, map } from 'rxjs';
import { Order } from '../models/order.model';
import { CartItem } from '../models/cart-item.model';

const API_URL = 'http://localhost:8080/api/orders';

// Shape returned by the Spring Boot API
interface OrderApiResponse {
  id: number;
  orderDate: string;
  totalAmount: number;
  items: { bookId: number; title: string; quantity: number; priceAtPurchase: number }[];
}

@Injectable({ providedIn: 'root' })
export class OrderService {
  private ordersSignal = signal<Order[]>([]);

  orders = this.ordersSignal.asReadonly();

  constructor(private http: HttpClient) {
    this.refresh();
  }

  refresh() {
    this.http.get<OrderApiResponse[]>(API_URL).subscribe({
      next: apiOrders => this.ordersSignal.set(apiOrders.map(this.toFrontendOrder)),
      error: err => console.error('Failed to load orders', err)
    });
  }

  // Places the order via the backend, which validates stock and decrements
  // inventory atomically. Returns the created order.
  placeOrder(items: CartItem[]) {
    const payload = {
      items: items.map(i => ({ bookId: i.book.id, quantity: i.quantity }))
    };
    return this.http.post<OrderApiResponse>(API_URL, payload).pipe(
      map(res => this.toFrontendOrder(res)),
      tap(() => this.refresh())
    );
  }

  private toFrontendOrder(res: OrderApiResponse): Order {
    return {
      id: res.id,
      orderDate: new Date(res.orderDate),
      totalAmount: res.totalAmount,
      // Order history only needs title/qty/price at purchase time, so we
      // build lightweight CartItem-shaped entries from the API response.
      items: res.items.map(i => ({
        book: {
          id: i.bookId,
          title: i.title,
          price: i.priceAtPurchase
        } as any,
        quantity: i.quantity
      }))
    };
  }
}
