# E-Commerce Backend (Node.js + Express + MongoDB)

## Setup

```bash
npm install
cp .env.example .env   # then fill in your values
npm run dev
```

## Default Admin Account

On first startup, the server automatically creates a default admin account
if one doesn't already exist, so the Admin Panel is usable immediately:

- **Email:** `admin@shopmern.com`
- **Password:** `Admin@123`

Override these via `DEFAULT_ADMIN_EMAIL` / `DEFAULT_ADMIN_PASSWORD` in `.env`.
**Change the password (or these env vars) before deploying to production.**

## Environment Variables (.env)

| Variable | Description |
|---|---|
| PORT | Server port (default 5000) |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | Secret used to sign JWTs |
| JWT_EXPIRES_IN | Token expiry (e.g. 7d) |
| CLIENT_URL | Frontend origin for CORS |
| RAPIDMINER_ENDPOINT | (Optional) RapidMiner Server REST endpoint |
| RAPIDMINER_API_KEY | (Optional) RapidMiner Server API key |
| DEFAULT_ADMIN_EMAIL | Email for the auto-seeded admin account |
| DEFAULT_ADMIN_PASSWORD | Password for the auto-seeded admin account |

## API Endpoints

### Auth
- `POST /api/auth/register` – Register user
- `POST /api/auth/login` – Login, returns JWT
- `GET /api/auth/me` – Get current user (protected)

### Users
- `GET /api/users/profile` – Get own profile (protected)
- `PUT /api/users/profile` – Update own profile (protected)
- `GET /api/users` – List all users (admin)
- `DELETE /api/users/:id` – Delete user (admin)

### Products
- `GET /api/products` – List/search/filter/sort products
  - Query: `keyword, category, minPrice, maxPrice, sort, page, limit`
- `GET /api/products/:id` – Get single product
- `POST /api/products` – Create product (admin)
- `PUT /api/products/:id` – Update product (admin)
- `DELETE /api/products/:id` – Delete product (admin)
- `POST /api/products/:id/reviews` – Add review (protected)
- `GET /api/products/categories/list` – List distinct categories

### Orders
- `POST /api/orders` – Create order (protected)
- `GET /api/orders/my-orders` – Get logged-in user's orders (protected)
- `GET /api/orders/:id` – Get order by id (protected/owner or admin)
- `GET /api/orders` – List all orders (admin)
- `PUT /api/orders/:id/status` – Update order status (admin)

### Analytics / Recommendations (RapidMiner)
- `GET /api/analytics/recommendations` – Personalized recommendations
- `GET /api/analytics/similar/:productId` – Similar products

## Notes
- Passwords are hashed with `bcryptjs` before storage.
- Auth uses stateless JWTs, verified via `middleware/authMiddleware.js`.
- Role-based access control restricts admin-only routes via `authorizeRoles("admin")`.
- The recommendation engine calls a RapidMiner Server REST endpoint if configured,
  and falls back to a rule-based (category-affinity + rating) recommender otherwise.
