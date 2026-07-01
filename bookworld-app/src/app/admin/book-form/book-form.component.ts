import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book.model';

@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './book-form.component.html',
  styleUrl: './book-form.component.css'
})
export class BookFormComponent {
  isEditMode = false;
  editId: number | null = null;

  model: Omit<Book, 'id'> = {
    title: '',
    author: '',
    category: '',
    price: 0,
    description: '',
    publisher: '',
    imageUrl: '',
    stock: 0
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private bookService: BookService
  ) {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode = true;
      this.editId = Number(idParam);
      const existing = this.bookService.getBookById(this.editId);
      if (existing) {
        const { id, ...rest } = existing;
        this.model = { ...rest };
      }
    }
  }

  saving = false;
  errorMessage: string | null = null;

  save() {
    if (!this.model.title || !this.model.author || this.saving) return;
    this.saving = true;
    this.errorMessage = null;

    const request$ = this.isEditMode && this.editId !== null
      ? this.bookService.updateBook({ id: this.editId, ...this.model })
      : this.bookService.addBook(this.model);

    request$.subscribe({
      next: () => this.router.navigate(['/admin']),
      error: err => {
        this.errorMessage = err?.error?.message || 'Could not save book. Please check the fields and try again.';
        this.saving = false;
      }
    });
  }
}
