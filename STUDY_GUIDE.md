# Yemen Technology Project: Study Guide

This guide explains the project from the browser request down to the database. It assumes you know basic HTML, CSS, JavaScript, Laravel, and PostgreSQL.

## 1. What the project does

Yemen Technology is a small online technology store. A visitor can:

- Browse, search, and filter products
- View product details
- Add products to a shopping cart
- Register, sign in, and sign out
- Enter delivery information and place an order
- Review their previous orders

The project is split into two applications:

```text
frontend/  HTML + CSS + JavaScript, served at http://127.0.0.1:5173
backend/   Laravel JSON API, served at http://127.0.0.1:8000
The configured SQL database stores the persistent application data
```

The backend has no customer-facing Blade pages. `GET /` returns JSON describing the API. Customer pages are created by the frontend.

## 2. The big picture

When a user opens the product list, the work flows like this:

```text
Browser loads frontend/index.html
  -> frontend/src/app.js sends GET /api/products
  -> Laravel matches a route in backend/routes/api.php
  -> A controller asks Eloquent models for data
  -> Eloquent runs SQL against the configured database
  -> Laravel serializes the result as JSON
  -> JavaScript builds HTML and the browser displays it
```

The frontend and backend do not share PHP views. They communicate using HTTP requests and JSON data.

## 3. What each technology does

| Technology | Purpose in this project |
|---|---|
| HTML | Defines page structure in `frontend/index.html` |
| CSS | Styles the store and adapts it to smaller screens |
| JavaScript | Handles clicks, forms, rendering, and API requests |
| `fetch()` | Sends HTTP requests from JavaScript to Laravel |
| PHP | Language used by Laravel controllers, models, and routes |
| Laravel | Handles API routing, validation, authentication, and business logic |
| Eloquent | Laravel's way to query database tables using PHP models |
| SQL database | Stores users, products, addresses, orders, and other records |
| Sanctum | Provides cookie/session authentication for the separate frontend |
| PHPUnit | Runs automated backend tests |
| Composer | Installs PHP packages |
| npm | Runs the simple frontend development server; the UI itself has no JavaScript framework |

## 4. Important folders and files

### Frontend

```text
frontend/
├── index.html       Main page structure and empty sections for each screen
└── src/
    ├── app.js       Browser behavior and API communication
    └── style.css    Layout, colors, components, and responsive styling
```

The frontend is plain JavaScript. It does not use React, Vue, or Angular.

### Backend

```text
backend/
├── routes/
│   ├── api.php      JSON API endpoints
│   └── web.php      API status response at /
├── app/
│   ├── Http/Controllers/Api/  Request handling and business rules
│   └── Models/                Eloquent representations of database tables
├── database/
│   ├── migrations/            Table definitions and schema history
│   └── seeders/               Demo records for local development
├── config/
│   ├── cors.php               Allows the frontend origin to call the API
│   └── sanctum.php            Sanctum authentication configuration
└── tests/                     Automated checks
```

## 5. How the frontend works

### Page structure

`frontend/index.html` has the navigation and containers for products, login, cart, and orders. For example:

```html
<section id="products-view"></section>
<section id="cart-view" class="hidden"></section>
```

JavaScript fills these sections with HTML when the user changes screens.

### JavaScript state

At the top of `frontend/src/app.js`:

```js
let currentUser = null;
let currentSearch = '';
```

These values remember what the browser currently knows:

- `currentUser`: the signed-in user, or `null` for a guest
- `currentSearch`: current search text

As the user types, the search bar shows matching product suggestions with price, availability, and exact stock quantity. This is temporary browser memory. Persistent business data is stored by Laravel in the configured SQL database.

### The API helper

The `api()` function in `app.js` centralizes requests. It:

1. Adds `/api` to the backend URL.
2. Requests JSON using the `Accept` header.
3. Includes cookies with `credentials: 'include'`.
4. Adds JSON content headers when sending a body.
5. Gets a CSRF cookie before changing data.
6. Throws an error if Laravel returns an unsuccessful HTTP status.

This avoids repeating the same `fetch()` setup in each screen function.

### Rendering a product list

`loadProducts()`:

1. Shows a loading placeholder.
2. Adds the search term and page number to the request URL.
3. Calls `GET /api/products`.
4. Reads the returned categories and products.
5. Escapes text before inserting it into HTML.
6. Builds product cards and connects their buttons.

The browser does not query the SQL database directly. It only receives JSON from Laravel.
The live suggestions use the same product endpoint with a search term and are debounced to avoid a request on every keystroke.

## 6. API routes

Routes are declared in `backend/routes/api.php`. Laravel automatically gives these routes the `/api` prefix.

| Method | URL | Purpose | Login required |
|---|---|---|---|
| GET | `/` | API status information | No |
| GET | `/api/test` | Simple API connection check | No |
| POST | `/api/register` | Create an account | No |
| POST | `/api/login` | Sign in | No |
| GET | `/api/user` | Return the current user, or `null` | No |
| GET | `/api/products` | List/search/filter products | No |
| GET | `/api/products/{id}` | Get product details | No |
| GET | `/api/cart` | Read the current session cart | No |
| POST | `/api/cart/{id}` | Add a product to the cart | No |
| PATCH | `/api/cart/{id}` | Change its quantity | No |
| DELETE | `/api/cart/{id}` | Remove it | No |
| POST | `/api/logout` | Sign out | Yes |
| GET | `/api/orders` | List the signed-in user's orders | Yes |
| GET | `/api/orders/{id}` | Get one of that user's orders | Yes |
| POST | `/api/checkout` | Validate and place an order | Yes |

The routes for orders and checkout are inside the `auth:sanctum` middleware group. Laravel rejects unauthenticated requests to those endpoints.

## 7. How a Laravel API request works

Each API request generally follows these steps:

1. **Route:** Laravel matches the HTTP method and URL in `routes/api.php`.
2. **Middleware:** Laravel checks sessions, CSRF, or authentication when needed.
3. **Controller:** A controller validates input and performs the requested operation.
4. **Model:** Eloquent reads or changes database records.
5. **Response:** The controller returns JSON and an HTTP status code.
6. **Frontend:** JavaScript handles the JSON response and updates the page.

For example:

```text
POST /api/cart/4
  -> CartApiController@store
  -> validate quantity
  -> read and update session cart
  -> read product details from the SQL database
  -> return cart JSON
  -> frontend updates cart counter
```

## 8. Controllers

### `CatalogApiController`

File: `backend/app/Http/Controllers/Api/CatalogApiController.php`

- `index()` returns active products and categories.
- It supports optional `search`, `category`, `min_price`, `max_price`, and `stock` query parameters. Search matches product names, descriptions, and brand names. Set `stock` to `in_stock` or `out_of_stock` to filter by availability.
- Product results include the current stock quantity.
- It paginates results.
- `show()` returns details for one active product and related products.

Example request:

```text
GET http://127.0.0.1:8000/api/products?search=phone
```

### `AuthApiController`

File: `backend/app/Http/Controllers/Api/AuthApiController.php`

- Validates and creates a new user.
- Checks login credentials.
- Returns the current user.
- Logs the user out and invalidates their session.

Laravel hashes passwords; the actual password is not stored as plain text.

### `CartApiController`

File: `backend/app/Http/Controllers/Api/CartApiController.php`

- Reads, adds, updates, and removes cart items.
- Stores cart product IDs and quantities in the Laravel session.
- Reads current product prices from the SQL database to calculate the total.
- Checks requested quantities against available product stock.

### `OrderApiController`

File: `backend/app/Http/Controllers/Api/OrderApiController.php`

- Lists the signed-in user's orders.
- Shows an order only to its owner.
- Validates delivery and payment-method information.
- Creates the address, order, order items, and payment record.
- Decreases product stock only after checking availability.
- Uses a database transaction so related order records succeed or fail together.
- Locks product rows during checkout to reduce the chance of two simultaneous purchases overselling stock.

## 9. Authentication: sessions, cookies, and Sanctum

This project uses Sanctum's **first-party SPA cookie authentication**, not bearer tokens.

### Login sequence

```text
1. Frontend requests /sanctum/csrf-cookie
2. Browser stores Laravel's cookies
3. Frontend POSTs email and password to /api/login
4. Laravel verifies the credentials
5. Laravel creates an authenticated session
6. Browser sends the session cookie with later requests
```

`credentials: 'include'` is important: without it, the browser will not send or accept cookies across the frontend and backend origins.

`backend/config/cors.php` allows the frontend address and allows credentials. `backend/bootstrap/app.php` configures stateful API and session middleware.

Do not put real passwords, database credentials, or API secrets in frontend JavaScript. Browser code is visible to users.

## 10. SQL databases and Eloquent

The `.env` file tells Laravel how to connect to the database. The example uses PostgreSQL for local development. Tests use SQLite and do not use your local database. Do not share or commit your real `.env` credentials.

An Eloquent model represents a table. For example:

```php
Product::where('is_active', true)->get();
```

This asks Eloquent to query active products. It is the PHP equivalent of a SQL query similar to:

```sql
SELECT * FROM products WHERE is_active = true;
```

### Main database relationships

```text
Category 1 ─── many Products
Brand    1 ─── many Products
User     1 ─── many Orders
User     1 ─── many Addresses
Order    1 ─── many OrderItems
Order    1 ─── one Payment
Product  many ─── many Stores
Role     many ─── many Permissions
```

The cart used by the current storefront is stored in the user's session. Database cart tables also exist in the schema, but the current cart API does not use those tables.

### Migrations and seeders

- **Migrations** define database tables and changes to the schema.
- **Seeders** add sample records for development.

`backend/database/seeders/DatabaseSeeder.php` creates sample categories, brands, and products, including the demo device catalog and its stock quantities.

Use `php artisan migrate:fresh --seed` only when you intend to delete and recreate all tables and their data.

## 11. Validation and errors

Controllers validate incoming data, for example:

```php
'quantity' => ['required', 'integer', 'min:1', 'max:99']
```

If data is invalid, Laravel usually returns HTTP `422` with a JSON error structure. The frontend displays those errors to the user.

Useful HTTP statuses:

- `200`: request succeeded
- `201`: a record was created, such as a new order
- `401`: authentication is required
- `403`: the user is signed in but not allowed to access a resource
- `404`: the requested record does not exist
- `422`: submitted values did not pass validation
- `500`: unexpected server error; inspect Laravel logs

## 12. How checkout protects data

Checkout is one of the most important flows:

```text
Browser sends address and payment choice
  -> Laravel validates the fields
  -> Laravel reads cart from the session
  -> Database transaction begins
  -> Product rows are locked and stock is checked
  -> Address and order are created
  -> Order items and payment record are created
  -> Product quantities are reduced
  -> Transaction commits
  -> Cart session is cleared
  -> Laravel returns HTTP 201 and order JSON
```

If an error occurs before the transaction commits, the database rolls back its changes. This prevents a partially saved order.

The payment record is only a record of the selected method and pending status. The project does **not** connect to a real bank or payment provider.

## 13. Running and testing

Start the configured database first. Ensure `backend/.env` has the correct local database settings.

### Backend terminal

```powershell
cd C:\Users\Elite\yemen-technology-system\backend
php artisan serve --host=127.0.0.1 --port=8000
```

### Frontend terminal

```powershell
cd C:\Users\Elite\yemen-technology-system\frontend
npm run dev
```

Open `http://127.0.0.1:5173`.

### Backend tests

```powershell
cd C:\Users\Elite\yemen-technology-system\backend
php artisan test
```

The test configuration uses an in-memory SQLite database so tests do not alter your local database.

### Useful Laravel commands

```powershell
php artisan route:list
php artisan migrate:status
php artisan migrate
php artisan db:seed
php artisan tinker
```

`php artisan tinker` opens an interactive PHP shell where you can try Eloquent queries. Avoid destructive database commands unless you intend to erase data.

## 14. How to investigate a feature

When you want to understand or change something, trace it in this order:

1. Find the button or form in `frontend/index.html` or `frontend/src/app.js`.
2. Find the JavaScript function attached to it.
3. Find the URL and method passed to `api()`.
4. Find that method and URL in `backend/routes/api.php`.
5. Open the controller method connected to the route.
6. Follow the Eloquent model queries and relationships.
7. Check the related migration to see the database columns and constraints.
8. Run the tests and add a focused test for new behavior.

Example: to understand “Add to cart”, start with `.add-to-cart` in `frontend/src/app.js`, follow it to `addToCart()`, then `POST /api/cart/{product}`, and finally `CartApiController::store()`.

## 15. Suggested study plan

### Stage 1: HTML and CSS

- Read `frontend/index.html`.
- Find the navbar and the product/cart sections.
- Change a heading or color in CSS and refresh the browser.
- Resize the browser to see the mobile rules.

### Stage 2: JavaScript

- Read `frontend/src/app.js` from top to bottom.
- Follow `loadProducts()` and identify the request, response, and HTML rendering.
- Add a `console.log(data)` temporarily to inspect API data in browser developer tools.
- Practice listening for a button click and reading values from a form.

### Stage 3: HTTP and JSON

- Learn the difference between GET, POST, PATCH, and DELETE.
- Use browser developer tools → Network to inspect `/api/products`.
- Compare the request URL, status code, and JSON response.

### Stage 4: Laravel routes and controllers

- Read `backend/routes/api.php`.
- Pick one route and open its controller method.
- Identify where input is validated and where JSON is returned.

### Stage 5: Database and Eloquent

- Read a migration for `products`, `orders`, or `order_items`.
- Open the corresponding model.
- Compare an Eloquent query with its SQL equivalent.
- Review the sample rows added by the seeder.

### Stage 6: Authentication and checkout

- Trace login from `submitAuth()` to `AuthApiController::login()`.
- Learn what a session cookie does and why the frontend includes credentials.
- Trace checkout and identify the validation, transaction, stock check, and response.

### Stage 7: Tests

- Read `backend/tests/Feature/ExampleTest.php`.
- Run `php artisan test`.
- Change a validation rule and write a test that verifies the expected behavior.

## 16. Small practice tasks

Try these in order:

1. Change the store title in `frontend/index.html`.
2. Change a color in `frontend/src/style.css`.
3. Add a product description to a product card.
4. Change the product page size in `CatalogApiController`.
5. Add a `min:1` validation rule to a new numeric field.
6. Add a test that checks an invalid request returns `422`.
7. Add a product category through the seeder.
8. Trace a checkout request in browser developer tools and Laravel logs.

Make one change at a time, reload the page or run the tests, then check whether the result matches your expectation.

## 17. Current limitations

- Payment methods are stored as pending records; no real payment gateway is connected.
- The administrator dashboard uses the available role and permission system.
- Product cards use local SVG previews and JPG thumbnails where available.
- The frontend and backend use local development URLs; production needs proper domains and HTTPS.
- The API uses cookie sessions, so deployment domains, CORS, and Sanctum stateful domains must be configured correctly.
- The current tests cover the API root, product listing, guest checkout protection, cart stock validation, and login. More tests are needed for complete checkout and order ownership behavior.

## 18. Self-check questions

Try to answer these without looking back:

1. Which file maps `/api/products` to a controller?
2. What does `CatalogApiController` return to the frontend?
3. Why does JavaScript use `credentials: 'include'`?
4. Where is the current cart stored?
5. Which tables are written during checkout?
6. Why does checkout use a database transaction?
7. What is the difference between a migration and a seeder?
8. What does HTTP `422` mean?
9. Can the frontend connect directly to the SQL database?
10. Which test command checks the backend?

### Answers

1. `backend/routes/api.php`
2. JSON containing categories and paginated products.
3. To send and receive the Sanctum session cookies across origins.
4. In the Laravel session.
5. Addresses, orders, order items, payments, and updated product quantities.
6. To avoid saving only part of an order if a step fails.
7. A migration defines schema; a seeder inserts sample or initial records.
8. The request data did not pass validation.
9. No. The frontend calls Laravel; Laravel accesses the configured SQL database.
10. `php artisan test` from the backend folder.
