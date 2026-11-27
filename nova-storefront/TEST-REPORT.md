# NOVA QA Report

## Automated checks run in the build workspace

| Check | Result | Notes |
|---|---|---|
| Product catalog count | PASS | 12 products (assessment requires 10–12) |
| Product JSON schema | PASS | Required fields and non-empty variants checked for every product |
| Product ID uniqueness | PASS | No duplicate IDs |
| GST calculation | PASS | 18% GST checked against representative basket values |
| Shipping threshold | PASS | ₹1,999 remains chargeable; shipping is free above ₹1,999 |
| Quantity-based totals | PASS | Multi-quantity basket total checked |
| Checkout validation | PASS | Valid data passes; invalid name, email, phone, address and PIN are rejected |
| Order reference format | PASS | Generated ID format checked |
| JavaScript / JSX syntax | PASS | TypeScript transpile parser checked all 12 source JS/JSX files |
| Production Vite build | NOT RUN | Dependency installation timed out in this workspace, so Vite could not be installed here |

## Manual browser checks still required on the developer's machine

The following depend on a real browser session and should be completed after `npm install` and `npm run dev`:

- Open every route and refresh nested routes directly.
- Add two variants of the same product and confirm they remain separate cart lines.
- Confirm the cart survives a page refresh.
- Increase/decrease quantities and remove items.
- Check the ₹1,999 shipping boundary and free shipping above it.
- Submit invalid checkout data and confirm inline errors.
- Submit valid demo details; confirm the order reference and receipt appear and the cart clears.
- Check 375px mobile, 768px tablet and 1280px desktop layouts.
- Check reduced-motion preference and keyboard focus.

This is a frontend-only assessment build. No backend, database, payment gateway, real payment or fulfilment is included.
