
import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  LockKeyhole,
  MapPin,
  Package,
  ShieldCheck
} from 'lucide-react';

import { useCart } from '../context/CartContext';
import { validateCheckout, createOrderId } from '../utils/commerce';
import { downloadOrderPdf } from '../utils/orderPdf';

const money = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

const initialForm = {
  name: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  pincode: ''
};

export default function Checkout() {
  const {
    cart,
    subtotal,
    gst,
    shipping,
    total,
    clearCart
  } = useCart();

  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [formError, setFormError] = useState('');

  const itemCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  if (!cart.length) {
    return (
      <main className="container-wide grid min-h-[60vh] place-items-center py-20 text-center">
        <div>
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#e8eddf]">
            <Package size={25} />
          </div>

          <h1 className="mt-6 font-display text-3xl font-black">
            Your bag is empty.
          </h1>

          <p className="mt-2 text-sm text-muted">
            Add something you love before checking out.
          </p>

          <Link to="/shop" className="btn-dark mt-6 inline-flex">
            Explore NOVA <ArrowRight size={15} />
          </Link>
        </div>
      </main>
    );
  }

  const validate = (values = form) => {
    const next = validateCheckout(values);
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const update = (event) => {
    const { name, value } = event.target;

    const next = {
      ...form,
      [name]: value
    };

    setForm(next);

    if (attempted) {
      validate(next);
    }

    setFormError('');
  };

  // Place order, save order history and download invoice
  const submit = (event) => {
    event.preventDefault();

    if (placing) return;

    setAttempted(true);

    if (!validate()) {
      setFormError(
        'Please review the highlighted details before placing your demo order.'
      );
      return;
    }

    setPlacing(true);
    setFormError('');

    const orderId = createOrderId();

    const order = {
      orderId,
      customer: form,
      items: cart,
      subtotal,
      gst,
      shipping,
      total,
      itemCount,
      placedAt: new Date().toISOString(),
      status: 'Demo order confirmed'
    };

    try {
      // Read previously saved orders
      const savedOrders = JSON.parse(
        localStorage.getItem('nova-orders') || '[]'
      );

      if (!Array.isArray(savedOrders)) {
        throw new Error('Invalid order history data');
      }

      // Add newest order to order history
      const updatedOrders = [
        order,
        ...savedOrders
      ];

      // Save complete order history
      localStorage.setItem(
        'nova-orders',
        JSON.stringify(updatedOrders)
      );

      // Save latest order for Confirmation page
      localStorage.setItem(
        'nova-last-order',
        JSON.stringify(order)
      );

      // Automatically download invoice PDF
      // PDF errors should not prevent successful order placement
      try {
        downloadOrderPdf(order);
      } catch (pdfError) {
        console.error('Invoice download failed:', pdfError);
      }

      // Clear cart after order has been saved
      clearCart();

      // Redirect to order confirmation
      navigate(`/order-confirmation/${orderId}`, {
        replace: true
      });

    } catch (error) {
      console.error('Unable to save demo order:', error);

      setFormError(
        'Your browser could not save this demo order. Check browser storage and try again.'
      );

      setPlacing(false);
    }
  };

  const fields = [
    {
      label: 'Full name',
      name: 'name',
      placeholder: 'Your full name',
      autoComplete: 'name'
    },
    {
      label: 'Email address',
      name: 'email',
      placeholder: 'you@example.com',
      type: 'email',
      autoComplete: 'email'
    },
    {
      label: 'Mobile number',
      name: 'phone',
      placeholder: '10-digit mobile number',
      type: 'tel',
      autoComplete: 'tel',
      maxLength: 10
    },
    {
      label: 'Delivery address',
      name: 'address',
      placeholder: 'House, street, area and landmark',
      autoComplete: 'street-address',
      wide: true
    },
    {
      label: 'City',
      name: 'city',
      placeholder: 'Your city',
      autoComplete: 'address-level2'
    },
    {
      label: 'State',
      name: 'state',
      placeholder: 'Your state',
      autoComplete: 'address-level1'
    },
    {
      label: 'PIN code',
      name: 'pincode',
      placeholder: '6-digit PIN code',
      autoComplete: 'postal-code',
      maxLength: 6
    }
  ];

  return (
    <main className="container-wide py-10 md:py-16">

      <Link
        to="/cart"
        className="mb-8 inline-flex items-center gap-2 text-xs font-bold text-muted transition hover:text-black"
      >
        <ArrowLeft size={15} />
        Back to bag
      </Link>

      <div className="mb-9">
        <p className="text-[10px] font-black uppercase tracking-[.22em] text-muted">
          The final step · Demo checkout
        </p>

        <h1 className="mt-2 font-display text-4xl font-black tracking-[-.065em] md:text-6xl">
          Make it yours
          <span className="text-[#8da94e]">.</span>
        </h1>

        <p className="mt-3 text-sm text-muted">
          Add your delivery details to complete this frontend demo order.
        </p>
      </div>

      <div className="mb-8 grid grid-cols-3 gap-2 text-[10px] font-bold uppercase tracking-wider sm:max-w-md">
        <div className="rounded-full bg-[#111114] px-3 py-2 text-center text-white">
          01 · Bag
        </div>

        <div className="rounded-full bg-[#c8f169] px-3 py-2 text-center text-black">
          02 · Details
        </div>

        <div className="rounded-full bg-white px-3 py-2 text-center text-muted">
          03 · Confirm
        </div>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[1fr_370px]">

        {/* Checkout Form */}
        <motion.form
          onSubmit={submit}
          noValidate
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .5 }}
          className="rounded-[26px] border border-black/[.05] bg-white p-5 soft-shadow sm:p-8"
        >

          <div className="flex items-center gap-3 border-b border-black/10 pb-5">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#eef4e4]">
              <MapPin size={17} />
            </span>

            <div>
              <h2 className="font-display text-xl font-black">
                Delivery details
              </h2>

              <p className="mt-1 text-xs text-muted">
                Where should we send your order?
              </p>
            </div>
          </div>

          <div className="mt-7 grid gap-x-5 gap-y-5 sm:grid-cols-2">

            {fields.map((field, index) => (
              <motion.label
                key={field.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * .045 }}
                className={field.wide ? 'block sm:col-span-2' : 'block'}
              >

                <span className="mb-2 block text-xs font-bold">
                  {field.label}
                  <span className="text-[#8da94e]"> *</span>
                </span>

                <input
                  name={field.name}
                  type={field.type || 'text'}
                  value={form[field.name]}
                  onChange={update}
                  placeholder={field.placeholder}
                  autoComplete={field.autoComplete}
                  maxLength={field.maxLength}
                  aria-invalid={Boolean(errors[field.name])}
                  aria-describedby={
                    errors[field.name]
                      ? `${field.name}-error`
                      : undefined
                  }
                  className={`input ${
                    errors[field.name]
                      ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                      : ''
                  }`}
                />

                {errors[field.name] && (
                  <span
                    id={`${field.name}-error`}
                    role="alert"
                    className="mt-1.5 block text-[10px] font-medium text-red-600"
                  >
                    {errors[field.name]}
                  </span>
                )}

              </motion.label>
            ))}

          </div>

          <div className="mt-7 rounded-2xl bg-[#f5f4f0] p-4">
            <div className="flex items-center gap-2 text-xs font-black">
              <LockKeyhole size={14} />
              Safe demo checkout
            </div>

            <p className="mt-1 text-[11px] leading-5 text-muted">
              This assessment is frontend-only. No payment details are collected
              and no real payment or delivery is processed.
            </p>
          </div>

          {formError && (
            <p
              role="alert"
              className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-xs font-semibold text-red-700"
            >
              {formError}
            </p>
          )}

          <motion.button
            type="submit"
            disabled={placing}
            whileHover={!placing ? { scale: 1.015 } : {}}
            whileTap={!placing ? { scale: .98 } : {}}
            className="btn-primary mt-7 flex w-full items-center justify-center gap-2 disabled:cursor-wait disabled:opacity-70"
          >
            {placing ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/25 border-t-black" />
                Generating your invoice…
              </>
            ) : (
              <>
                Place demo order
                <ArrowRight size={16} />
              </>
            )}
          </motion.button>

          <p className="mt-3 text-center text-[10px] text-muted">
            By continuing, you confirm these details are for a demonstration only.
          </p>

        </motion.form>

        {/* Order Summary */}
        <motion.aside
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: .12, duration: .55 }}
          className="sticky top-24 h-fit rounded-[26px] bg-[#111114] p-6 text-white shadow-2xl shadow-black/10"
        >

          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-black">
              Order summary
            </h2>

            <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] text-white/60">
              {itemCount} items
            </span>
          </div>

          <div className="mt-6 max-h-64 space-y-4 overflow-auto pr-1">

            {cart.map((item) => (
              <div
                key={`${item.id}-${item.variant}`}
                className="flex gap-3"
              >

                <img
                  src={item.image}
                  alt={item.name}
                  className="h-14 w-14 rounded-xl bg-white/10 object-cover"
                />

                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 text-xs font-bold">
                    {item.name}
                  </p>

                  <p className="mt-1 text-[10px] text-white/45">
                    {item.variant} · Qty {item.quantity}
                  </p>
                </div>

                <span className="text-xs font-bold">
                  {money(item.price * item.quantity)}
                </span>

              </div>
            ))}

          </div>

          <div className="mt-6 space-y-3 border-t border-white/15 pt-5 text-xs">

            <div className="flex justify-between text-white/55">
              <span>Subtotal</span>
              <span>{money(subtotal)}</span>
            </div>

            <div className="flex justify-between text-white/55">
              <span>GST (18%)</span>
              <span>{money(gst)}</span>
            </div>

            <div className="flex justify-between text-white/55">
              <span>Shipping</span>
              <span>
                {shipping === 0 ? 'FREE' : money(shipping)}
              </span>
            </div>

            <div className="flex justify-between border-t border-white/15 pt-4 text-sm font-black">
              <span>Total</span>
              <span className="text-[#c8f169]">
                {money(total)}
              </span>
            </div>

          </div>

          <div className="mt-6 flex items-center gap-2 text-[10px] text-white/45">
            <ShieldCheck size={15} className="text-[#c8f169]" />
            Cart clears after successful order placement.
          </div>

        </motion.aside>

      </div>
    </main>
  );
}
