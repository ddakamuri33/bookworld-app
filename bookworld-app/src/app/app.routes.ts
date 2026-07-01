import { Routes } from '@angular/router';
import { BookListComponent } from './components/book-list/book-list.component';
import { BookDetailComponent } from './components/book-detail/book-detail.component';
import { CartComponent } from './components/cart/cart.component';
import { CheckoutComponent } from './components/checkout/checkout.component';
import { OrderHistoryComponent } from './components/order-history/order-history.component';
import { BookManageComponent } from './admin/book-manage/book-manage.component';
import { BookFormComponent } from './admin/book-form/book-form.component';

export const routes: Routes = [
  { path: '', component: BookListComponent },
  { path: 'book/:id', component: BookDetailComponent },
  { path: 'cart', component: CartComponent },
  { path: 'checkout', component: CheckoutComponent },
  { path: 'orders', component: OrderHistoryComponent },
  { path: 'admin', component: BookManageComponent },
  { path: 'admin/add', component: BookFormComponent },
  { path: 'admin/edit/:id', component: BookFormComponent },
  { path: '**', redirectTo: '' }
];
