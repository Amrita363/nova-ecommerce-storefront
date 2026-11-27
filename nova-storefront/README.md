# NOVA — Premium E-Commerce Product Storefront

A responsive, frontend-only React storefront built for the Aaroh Core Digital LLP AIIP Task 3 assessment.

## Assessment requirements covered

- React + Tailwind CSS; React Router client-side navigation.
- Storefront `/`, product detail `/product/:id`, cart `/cart`, checkout `/checkout`, and order confirmation `/order-confirmation/:orderId`.
- 12 structured products in `src/data/products.json` with category, price, rating, stock, variants, image, description and specifications.
- Live product search, category tabs and sorting by price/rating.
- Required variant selection before adding a product.
- Variant-aware cart, quantity controls, item removal and localStorage persistence.
- Subtotal, 18% GST, shipping (free above ₹1,999; ₹99 otherwise), and grand total.
- Client-side delivery form validation, generated order reference, saved demo receipt and cart clearing after successful order placement.
- Responsive layouts for mobile, tablet and desktop.
- No backend, database, payment gateway or real payment processing.

## Premium interaction details

- Framer Motion route transitions, staggered product reveals and layout animations.
- Animated hero entrance, product image hover zoom, variant selection feedback and cart count transitions.
- Animated checkout loading state and order-confirmation success sequence.
- Reduced-motion support and visible keyboard focus styles.

## Stack

React 18 · Vite · React Router · Tailwind CSS 3 · Framer Motion · Lucide React

## Run locally

```bash
npm install
npm run dev
```

## Test business logic

```bash
npm test
```

The smoke tests validate the 12-product catalog schema, unique product IDs, GST/shipping boundary calculations, checkout validation and order-reference format.

## Production build

```bash
npm run build
npm run preview
```

## Deploy

Push the project to a public GitHub repository (exclude `node_modules` and `dist`), import it into Vercel, select Vite, use `npm run build` as the build command and `dist` as the output directory. The included `vercel.json` and `public/_redirects` support client-side routes.

## Demo data and privacy

- Cart storage key: `nova-cart-v1`.
- Last order storage key: `nova-last-order`.
- Product photos are hosted by Unsplash and require an internet connection.
- Checkout collects demonstration contact/address fields only in the browser. No payment is taken and no real order is fulfilled.
