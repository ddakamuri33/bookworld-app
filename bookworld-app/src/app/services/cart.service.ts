import { Injectable, computed, signal } from '@angular/core';
import { Book } from '../models/book.model';
import { CartItem } from '../models/cart-item.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private itemsSignal = signal<CartItem[]>(this.loadFromStorage());

  items = this.itemsSignal.asReadonly();

  totalAmount = computed(() =>
    this.itemsSignal().reduce((sum, item) => sum + item.book.price * item.quantity, 0)
  );

  totalCount = computed(() =>
    this.itemsSignal().reduce((sum, item) => sum + item.quantity, 0)
  );

  private loadFromStorage(): CartItem[] {
    try {
      const raw = localStorage.getItem('bookworld_cart');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private persist() {
    localStorage.setItem('bookworld_cart', JSON.stringify(this.itemsSignal()));
  }

  addToCart(book: Book) {
    this.itemsSignal.update(items => {
      const existing = items.find(i => i.book.id === book.id);
      if (existing) {
        return items.map(i =>
          i.book.id === book.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...items, { book, quantity: 1 }];
    });
    this.persist();
  }

  increaseQuantity(bookId: number) {
    this.itemsSignal.update(items =>
      items.map(i => (i.book.id === bookId ? { ...i, quantity: i.quantity + 1 } : i))
    );
    this.persist();
  }

  decreaseQuantity(bookId: number) {
    this.itemsSignal.update(items =>
      items
        .map(i => (i.book.id === bookId ? { ...i, quantity: i.quantity - 1 } : i))
        .filter(i => i.quantity > 0)
    );
    this.persist();
  }

  removeFromCart(bookId: number) {
    this.itemsSignal.update(items => items.filter(i => i.book.id !== bookId));
    this.persist();
  }

  clearCart() {
    this.itemsSignal.set([]);
    this.persist();
  }
}
