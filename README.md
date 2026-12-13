# FreshCart

E-commerce front-end built with **React (Vite)**, **React Router**, **Bootstrap 5**, **Axios** and **react-hot-toast**.
API: https://ecommerce.routemisr.com/api/v1

## Run

```bash
npm install
npm run dev      # development
npm run build    # production build (dist/)
```

## Pages

| Page | Route | Login needed |
|---|---|---|
| Home (hero slider, categories, products, brands) | `/` | No |
| Products (search, filters, sort, pagination) | `/products` | No |
| Product details (gallery, reviews, related) | `/products/:id` | No |
| Brands / Brand details | `/brands`, `/brands/:id` | No |
| Categories / Category details | `/categories`, `/categories/:id` | No |
| Login / Register / Forgot password | `/login`, `/register`, `/forgot-password` | No |
| Cart (display, add, remove, update, clear) | `/cart` | Yes |
| Wishlist (display, add, remove) | `/wishlist` | Yes |
| Checkout (cash + online payment) | `/checkout` | Yes |
| Orders | `/orders` (and `/allorders` after online payment) | Yes |
| Account (update profile, addresses) | `/account` | Yes |
| Change password | `/change-password` | Yes |

## API endpoints used

- Auth: `POST /auth/signup`, `POST /auth/signin`, `POST /auth/forgotPasswords`, `POST /auth/verifyResetCode`, `PUT /auth/resetPassword`
- User: `PUT /users/changeMyPassword`, `PUT /users/updateMe`
- Products: `GET /products` (all pages), `GET /products/:id`, `GET/POST /products/:id/reviews`
- Categories: `GET /categories`, `GET /categories/:id`, `GET /categories/:id/subcategories`
- Brands: `GET /brands`, `GET /brands/:id`
- Cart: `GET/POST/DELETE /cart`, `PUT/DELETE /cart/:productId`
- Wishlist: `GET/POST /wishlist`, `DELETE /wishlist/:productId`
- Addresses: `GET/POST /addresses`, `DELETE /addresses/:id`
- Orders: `POST /orders/:cartId` (cash), `POST /orders/checkout-session/:cartId?url=` (online), `GET /orders/user/:userId`

## Folder structure

```
src/
  api/          api.js (all requests in one file)
  context/      Auth, Cart and Wishlist contexts
  components/   Navbar, Footer, ProductCard, sliders, ...
  pages/        one file for each page
  utils/        small helper functions
```

## Deploy (Vercel)

`vercel.json` already contains the rewrite rule so page refresh works on every route.
