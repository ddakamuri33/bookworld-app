# BookWorld — Online Book Store (Angular)

A standalone-components Angular 17 e-commerce app for an online bookstore, covering all customer and admin use cases:

**Customer:** view books, search, view details, add to cart, view/edit cart, checkout, order history.
**Admin:** add, edit, delete, and view all books (inventory management).

This frontend talks to a companion **Spring Boot REST API** (`bookworld-backend`) for books and orders — see that project's README to run it. The shopping cart itself stays client-side (in `localStorage` via `CartService`), which is standard for e-commerce apps; books and orders are persisted through the backend and its H2 database.

## Run locally

1. Start the backend first (default: `http://localhost:8080`) — see `bookworld-backend/README.md`.
2. Then:

```bash
npm install
ng serve
```

Open http://localhost:4200

If the API URL differs from `http://localhost:8080`, update the `API_URL` constant at the top of `src/app/services/book.service.ts` and `order.service.ts`.

## Project structure

```
src/app/
  models/        Book, CartItem, Order interfaces
  services/      BookService, OrderService (HttpClient -> Spring Boot API)
                 CartService (signals + localStorage, client-side only)
  components/    book-list, book-detail, cart, checkout, order-history, navbar
  admin/         book-manage (inventory table), book-form (add/edit)
  app.routes.ts  Routing config
```

## Pushing to GitHub

Never paste your GitHub password into a chat or terminal — GitHub no longer accepts password auth for git operations, and sharing it exposes your account. Use a Personal Access Token (PAT) or SSH key instead:

1. Create a token: GitHub → Settings → Developer settings → Personal access tokens → generate one with `repo` scope.
2. From this project folder:

```bash
git init
git add .
git commit -m "Initial commit: BookWorld Angular e-commerce app"
git branch -M main
git remote add origin https://github.com/ddakamuri33/bookworld-app.git
git push -u origin main
```

3. When prompted for a password, paste the **token**, not your account password.

If you'd rather use SSH, add an SSH key to your account and use `git@github.com:ddakamuri33/bookworld-app.git` as the remote instead.
