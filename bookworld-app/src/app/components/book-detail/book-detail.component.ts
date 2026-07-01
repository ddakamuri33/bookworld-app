import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Book } from '../../models/book.model';
import { BookService } from '../../services/book.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-book-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './book-detail.component.html',
  styleUrl: './book-detail.component.css'
})
export class BookDetailComponent {
  book: Book | undefined;
  added = false;

  constructor(
    private route: ActivatedRoute,
    private bookService: BookService,
    private cartService: CartService
  ) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.book = this.bookService.getBookById(id);

    // Cache miss can happen on a direct page load/refresh before the list
    // has loaded — fall back to fetching this book directly from the API.
    if (!this.book) {
      this.bookService.fetchBookById(id).subscribe({
        next: book => (this.book = book),
        error: () => (this.book = undefined)
      });
    }
  }

  addToCart() {
    if (this.book) {
      this.cartService.addToCart(this.book);
      this.added = true;
      setTimeout(() => (this.added = false), 2000);
    }
  }
}
