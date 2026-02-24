# MAISON — E-Commerce Frontend

A modern, luxury-aesthetic React + Vite frontend for an e-commerce clothing store.

## Design Theme
- **Aesthetic**: Editorial luxury / refined minimalism
- **Fonts**: Cormorant Garamond (display) + DM Sans (body) + JetBrains Mono (accents)
- **Colors**: Ivory, Charcoal, Stone, Sand, Rust — no generic purple gradients

## Tech Stack
- React 18 + Vite 5
- React Router v6
- Tailwind CSS v3
- Axios (API calls)
- React Hot Toast (notifications)
- React Context (AuthContext + CartContext)

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Sticky navbar with cart count & profile dropdown
│   ├── Footer.jsx          # Brand footer
│   ├── ProductCard.jsx     # Product card with quick-add hover
│   ├── Pagination.jsx      # Page navigation
│   └── Spinner.jsx         # Loading states (spinner, page spinner, skeleton)
├── context/
│   ├── AuthContext.jsx     # Auth state (login/register/logout/profile)
│   └── CartContext.jsx     # Cart state (add/remove/update/clear)
├── pages/
│   ├── HomePage.jsx        # Hero, featured products, brand story
│   ├── ProductsPage.jsx    # Grid with filters (category, price, search, sort)
│   ├── ProductDetailPage.jsx  # Product detail + add to cart
│   ├── CartPage.jsx        # Cart items, quantity controls, summary
│   ├── CheckoutPage.jsx    # Shipping + payment form → place order
│   ├── OrdersPage.jsx      # Order history (collapsible)
│   ├── LoginPage.jsx       # Auth with form validation
│   ├── RegisterPage.jsx    # Registration
│   ├── ProfilePage.jsx     # Update profile, change password, delete account
│   └── AdminDashboard.jsx  # Stats, product CRUD, order management
├── utils/
│   └── api.js              # Axios instance with JWT interceptors
├── data.json               # Dummy data (12 products, 3 orders, 3 users)
├── App.jsx                 # Routes + Protected/Admin route guards
└── index.css               # Tailwind + custom utilities
```

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure backend URL
The Vite dev server proxies `/api` → `http://localhost:5000` (see `vite.config.js`).

Change the target if your backend runs on a different port:
```js
// vite.config.js
proxy: {
  '/api': {
    target: 'http://localhost:YOUR_PORT',
  }
}
```

### 3. Run
```bash
npm run dev
```

Open http://localhost:5173

## API Integration

All backend routes map exactly to your specification:

| Frontend Action | API Call |
|---|---|
| Login | POST /api/auth/login |
| Register | POST /api/auth/register |
| Update Profile | PUT /api/auth/profile |
| Logout | POST /api/auth/logout |
| Delete Account | DELETE /api/auth/delete |
| Get Products | GET /api/products |
| Get Product | GET /api/products/:id |
| Create Product | POST /api/products (multipart) |
| Update Product | PUT /api/products/:id (multipart) |
| Delete Product | DELETE /api/products/:id |
| Get Cart | GET /api/cart |
| Add to Cart | POST /api/cart/add |
| Update Cart | PUT /api/cart/update |
| Remove Item | DELETE /api/cart/remove |
| Clear Cart | DELETE /api/cart/clear |
| Create Order | POST /api/orders |
| Get My Orders | GET /api/orders/:userId |
| Get All Orders | GET /api/orders (admin) |
| Update Order | PUT /api/orders/:id (admin) |
| Delete Order | DELETE /api/orders/:id |

## Fallback Behavior
All pages fall back to `data.json` dummy data if the backend is unavailable. This means the UI always looks complete during development or demos.

## Protected Routes
- `/cart`, `/checkout`, `/orders`, `/profile` → require authentication
- `/admin` → requires `user.role === 'admin'`

JWT token is stored in `localStorage` and auto-attached to every request via Axios interceptor. A 401 response triggers automatic logout and redirect to `/login`.

## Building for Production
```bash
npm run build
```
Output: `dist/` folder. Deploy alongside your Node.js backend or serve statically.
