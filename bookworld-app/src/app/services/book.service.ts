import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { tap } from 'rxjs';
import { Book } from '../models/book.model';

const API_URL = 'http://localhost:8080/api/books';

@Injectable({ providedIn: 'root' })
export class BookService {
  private booksSignal = signal<Book[]>([]);

  constructor(private http: HttpClient) {
    this.refresh();
  }

  getBooks() {
    return this.booksSignal.asReadonly();
  }

  refresh() {
    this.http.get<Book[]>(API_URL).subscribe({
      next: books => this.booksSignal.set(books),
      error: err => console.error('Failed to load books', err)
    });
  }

  getBookById(id: number): Book | undefined {
    return this.booksSignal().find(b => b.id === id);
  }

  // Fetches a single book directly from the API (useful on hard page reloads
  // where the in-memory signal cache is empty).
  fetchBookById(id: number) {
    return this.http.get<Book>(`${API_URL}/${id}`);
  }

  searchBooks(term: string): Book[] {
    const t = term.trim().toLowerCase();
    if (!t) return this.booksSignal();
    return this.booksSignal().filter(b =>
      b.title.toLowerCase().includes(t) ||
      b.author.toLowerCase().includes(t) ||
      b.category.toLowerCase().includes(t)
    );
  }

  addBook(book: Omit<Book, 'id'>) {
    return this.http.post<Book>(API_URL, book).pipe(
      tap(() => this.refresh())
    );
  }

  updateBook(updated: Book) {
    return this.http.put<Book>(`${API_URL}/${updated.id}`, updated).pipe(
      tap(() => this.refresh())
    );
  }

  deleteBook(id: number) {
    return this.http.delete<void>(`${API_URL}/${id}`).pipe(
      tap(() => this.refresh())
    );
  }
}
