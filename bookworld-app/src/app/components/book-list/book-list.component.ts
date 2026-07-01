import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BookService } from '../../services/book.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './book-list.component.html',
  styleUrl: './book-list.component.css'
})
export class BookListComponent {

  searchTerm = signal('');

  books!: ReturnType<BookService['getBooks']>;

  filteredBooks = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const all = this.books();

    if (!term) return all;

    return all.filter(b =>
      b.title.toLowerCase().includes(term) ||
      b.author.toLowerCase().includes(term) ||
      b.category.toLowerCase().includes(term)
    );
  });

  constructor(
    private bookService: BookService,
    private cartService: CartService
  ) {
    this.books = this.bookService.getBooks();
  }

  onSearchChange(value: string) {
    this.searchTerm.set(value);
  }

  addToCart(event: Event, bookId: number) {
    event.preventDefault();
    event.stopPropagation();

    const book = this.bookService.getBookById(bookId);

    if (book) {
      this.cartService.addToCart(book);
    }
  }
}