import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BookService } from '../../services/book.service';

@Component({
  selector: 'app-book-manage',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './book-manage.component.html',
  styleUrl: './book-manage.component.css'
})
export class BookManageComponent {
  books = this.bookService.getBooks();

  constructor(private bookService: BookService) {}

  deleteBook(id: number, title: string) {
    if (confirm(`Delete "${title}" from inventory? This cannot be undone.`)) {
      this.bookService.deleteBook(id).subscribe({
        error: err => alert(err?.error?.message || 'Could not delete book.')
      });
    }
  }
}
