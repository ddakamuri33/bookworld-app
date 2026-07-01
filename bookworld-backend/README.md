# BookWorld API (Spring Boot)

REST backend for the BookWorld Angular e-commerce app. Book inventory management + order placement with stock validation, backed by an in-memory H2 database (seeded on startup).

## Run

```bash
mvn spring-boot:run
```

API runs on http://localhost:8080. H2 console at http://localhost:8080/h2-console (JDBC URL: `jdbc:h2:mem:bookworld`, user `sa`, no password).

## Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/api/books` | List all books |
| GET | `/api/books?search=term` | Search by title/author/category |
| GET | `/api/books/{id}` | Get one book |
| POST | `/api/books` | Create a book (admin) |
| PUT | `/api/books/{id}` | Update a book (admin) |
| DELETE | `/api/books/{id}` | Delete a book (admin) |
| POST | `/api/orders` | Place an order — body: `{ "items": [{ "bookId": 1, "quantity": 2 }] }` |
| GET | `/api/orders` | List all orders |
| GET | `/api/orders/{id}` | Get one order |

Orders decrement book stock atomically and reject the request with `409 Conflict` if stock is insufficient.

CORS is open to `http://localhost:4200` (the Angular dev server) by default — change `app.cors.allowed-origins` in `application.properties` for other environments.
