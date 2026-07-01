import { CartItem } from './cart-item.model';

export interface Order {
  id: number;
  orderDate: Date;
  items: CartItem[];
  totalAmount: number;
}
