import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { calculateTotals, validateCheckout, createOrderId } from '../src/utils/commerce.js';

const products = JSON.parse(await readFile(new URL('../src/data/products.json', import.meta.url), 'utf8'));
assert.equal(products.length, 12, 'catalog must contain 10–12 products');
const required = ['id', 'name', 'category', 'price', 'rating', 'inStock', 'variants', 'image', 'description'];
for (const product of products) {
  for (const key of required) assert.ok(product[key] !== undefined && product[key] !== null, `${product.name}: missing ${key}`);
  assert.ok(product.variants.length > 0, `${product.name}: variants required`);
  assert.ok(product.price > 0, `${product.name}: price must be positive`);
}
assert.equal(new Set(products.map((p) => p.id)).size, products.length, 'product IDs must be unique');

assert.deepEqual(calculateTotals([]), { subtotal: 0, gst: 0, shipping: 0, total: 0 });
assert.deepEqual(calculateTotals([{ price: 1000, quantity: 1 }]), { subtotal: 1000, gst: 180, shipping: 99, total: 1279 });
assert.deepEqual(calculateTotals([{ price: 1999, quantity: 1 }]), { subtotal: 1999, gst: 360, shipping: 99, total: 2458 });
assert.deepEqual(calculateTotals([{ price: 2000, quantity: 1 }]), { subtotal: 2000, gst: 360, shipping: 0, total: 2360 });
assert.deepEqual(calculateTotals([{ price: 3499, quantity: 2 }]), { subtotal: 6998, gst: 1260, shipping: 0, total: 8258 });

const valid = { name: 'Amrita Sanil', email: 'amrita@example.com', phone: '9876543210', address: '12 Sample Street', city: 'Thiruvalla', state: 'Kerala', pincode: '689101' };
assert.deepEqual(validateCheckout(valid), {}, 'valid checkout details should pass');
const invalid = validateCheckout({ ...valid, name: '', email: 'bad', phone: '0000000000', address: 'short', pincode: '123' });
for (const key of ['name', 'email', 'phone', 'address', 'pincode']) assert.ok(invalid[key], `${key} should fail validation`);
const id = createOrderId(new Date('2026-11-27T00:00:00.000Z'), 0.5);
assert.match(id, /^NOVA-261127-[A-Z0-9]{4}$/);

console.log('NOVA smoke tests passed: catalog schema, unique IDs, totals/GST/shipping boundaries, checkout validation, and order ID format.');
