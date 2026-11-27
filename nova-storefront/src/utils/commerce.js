export function calculateTotals(cart) {
  const subtotal = cart.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);
  const gst = Math.round(subtotal * 0.18);
  const shipping = subtotal === 0 || subtotal > 1999 ? 0 : 99;
  return { subtotal, gst, shipping, total: subtotal + gst + shipping };
}

export function validateCheckout(values) {
  const errors = {};
  if (!values.name?.trim() || values.name.trim().length < 2) errors.name = 'Enter your full name (at least 2 characters).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((values.email || '').trim())) errors.email = 'Enter a valid email address.';
  if (!/^[6-9]\d{9}$/.test((values.phone || '').trim())) errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  if (!values.address?.trim() || values.address.trim().length < 8) errors.address = 'Enter a complete delivery address.';
  if (!values.city?.trim() || values.city.trim().length < 2) errors.city = 'Enter your city.';
  if (!values.state?.trim() || values.state.trim().length < 2) errors.state = 'Enter your state.';
  if (!/^\d{6}$/.test((values.pincode || '').trim())) errors.pincode = 'Enter a valid 6-digit PIN code.';
  return errors;
}

export function createOrderId(now = new Date(), random = Math.random()) {
  const date = now.toISOString().slice(2, 10).replaceAll('-', '');
  const suffix = random.toString(36).slice(2, 6).toUpperCase().padEnd(4, '0');
  return `NOVA-${date}-${suffix}`;
}
