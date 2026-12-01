
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  PackageCheck,
  ShoppingBag,
  Sparkles,
  Download,
  FileText
} from 'lucide-react';
import { useEffect, useState } from 'react';

import { downloadOrderPdf } from '../utils/orderPdf';

const money = (n) =>
  `₹${Number(n || 0).toLocaleString('en-IN')}`;

export default function Confirmation() {
  const { orderId } = useParams();

  const [order, setOrder] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem('nova-last-order') || 'null'
      );

      if (saved?.orderId === orderId) {
        setOrder(saved);
      }
    } catch {
      setOrder(null);
    }
  }, [orderId]);

  const copyOrder = async () => {
    try {
      await navigator.clipboard.writeText(orderId);
      setCopied(true);

      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  if (!order) {
    return (
      <main className="container-wide grid min-h-[60vh] place-items-center py-20 text-center">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[.2em] text-muted">
            Receipt unavailable
          </p>

          <h1 className="mt-3 font-display text-3xl font-black">
            We couldn't find this demo order.
          </h1>

          <p className="mt-2 text-sm text-muted">
            It may have been cleared from this browser.
          </p>

          <Link
            to="/"
            className="btn-dark mt-6 inline-flex"
          >
            Return to NOVA <ArrowRight size={15} />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="relative isolate overflow-hidden py-14 md:py-20">

      <div className="pointer-events-none absolute left-1/2 top-10 -z-10 h-[440px] w-[440px] -translate-x-1/2 rounded-full bg-[#c8f169]/20 blur-[100px]" />

      <div className="container-wide">

        <motion.div
          initial={{ opacity: 0, y: 28, scale: .97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: .65,
            ease: [.2, .7, .2, 1]
          }}
          className="mx-auto max-w-2xl overflow-hidden rounded-[30px] border border-black/[.05] bg-white shadow-[0_30px_100px_rgba(0,0,0,.09)]"
        >

          {/* SUCCESS HEADER */}
          <div className="relative overflow-hidden bg-[#111114] px-7 py-12 text-center text-white sm:px-12">

            <motion.div
              initial={{ scale: 0, rotate: -35 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                type: 'spring',
                stiffness: 190,
                damping: 13,
                delay: .2
              }}
              className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#c8f169] text-black shadow-[0_0_0_12px_rgba(200,241,105,.12)]"
            >
              <Check size={34} strokeWidth={2.5} />
            </motion.div>

            {[...Array(12)].map((_, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1, .7],
                  y: [0, (i % 2 ? 1 : -1) * (35 + i * 3)]
                }}
                transition={{
                  delay: .25 + i * .035,
                  duration: 1.1
                }}
                className="absolute left-1/2 top-[44%] h-1.5 w-1.5 rounded-full bg-[#c8f169]"
                style={{ marginLeft: (i - 6) * 24 }}
              />
            ))}

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: .45 }}
              className="mt-8 text-[10px] font-black uppercase tracking-[.24em] text-[#c8f169]"
            >
              Order successfully placed
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: .52 }}
              className="mt-3 font-display text-4xl font-black tracking-[-.065em] sm:text-5xl"
            >
              That's a wrap<span className="text-[#c8f169]">.</span>
            </motion.h1>

            <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-white/55">
              Thanks for choosing NOVA. Your demo order has been saved in this browser.
            </p>

            <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[10px] text-white/65">
              <Sparkles size={13} className="text-[#c8f169}" />
              A little something good is on its way (in this demo).
            </div>

          </div>

          {/* ORDER DETAILS */}
          <div className="p-6 sm:p-9">

            <div className="flex flex-col gap-3 rounded-2xl bg-[#f5f4f0] p-5 sm:flex-row sm:items-center sm:justify-between">

              <div>
                <p className="text-[9px] font-black uppercase tracking-[.18em] text-muted">
                  Your order reference
                </p>

                <p className="mt-2 break-all font-display text-xl font-black tracking-wider">
                  {orderId}
                </p>
              </div>

              <button
                onClick={copyOrder}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2.5 text-xs font-bold transition hover:border-black"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Copied' : 'Copy ID'}
              </button>

            </div>

            {/* ORDER TOTAL */}
            <div className="mt-6 flex items-center justify-between text-sm">
              <span className="text-muted">Order total</span>

              <span className="font-display text-2xl font-black">
                {money(order.total)}
              </span>
            </div>

            {/* PRODUCTS */}
            <div className="mt-6 border-t border-black/10 pt-6">

              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-display text-lg font-black">
                  What's in your bag
                </h2>

                <span className="text-[10px] text-muted">
                  {order.items.reduce(
                    (sum, item) => sum + item.quantity,
                    0
                  )} items
                </span>
              </div>

              <div className="space-y-3">
                {order.items.map((item) => (
                  <div
                    key={`${item.id}-${item.variant}`}
                    className="flex items-center gap-3"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-12 w-12 rounded-xl object-cover"
                    />

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold">
                        {item.name}
                      </p>

                      <p className="mt-1 text-[10px] text-muted">
                        {item.variant} · Qty {item.quantity}
                      </p>
                    </div>

                    <span className="text-xs font-bold">
                      {money(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

            </div>

            {/* CART STATUS */}
            <div className="mt-6 flex items-center gap-2 rounded-xl bg-[#eef4e4] p-4 text-[11px] font-semibold text-[#4f652c]">
              <PackageCheck size={16} />
              Cart cleared successfully · Receipt saved locally
            </div>

            {/* DOWNLOAD INVOICE */}
            <div className="mt-6 rounded-2xl border border-purple-100 bg-purple-50/60 p-5">

              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-white text-purple-600">
                  <FileText size={22} />
                </div>

                <div className="flex-1">
                  <h3 className="text-sm font-bold text-[#111114]">
                    Your invoice is ready
                  </h3>

                  <p className="mt-1 text-[10px] text-gray-500">
                    Download your order summary as a PDF.
                  </p>
                </div>
              </div>

              <button
                onClick={() => downloadOrderPdf(order)}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#111114] px-5 py-3.5 text-xs font-bold text-white transition hover:bg-purple-700"
              >
                <Download size={16} />
                Download Invoice PDF
              </button>

            </div>

            {/* NAVIGATION */}
            <div className="mt-7 grid gap-3 sm:grid-cols-2">

              <Link
                to="/shop"
                className="btn-dark inline-flex items-center justify-center gap-2"
              >
                Continue shopping
                <ArrowRight size={15} />
              </Link>

              <Link
                to="/cart"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-black/10 px-5 py-3 text-xs font-bold transition hover:bg-[#f5f4f0]"
              >
                <ShoppingBag size={15} />
                View empty bag
              </Link>

            </div>

          </div>
        </motion.div>
      </div>
    </main>
  );
}
