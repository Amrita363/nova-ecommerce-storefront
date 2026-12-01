
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Play,
  Truck,
  ShieldCheck,
  Sparkles,
  Star
} from "lucide-react";

const benefits = [
  {
    icon: Star,
    title: "100% Genuine Products",
    description: "Quality you can trust."
  },
  {
    icon: Truck,
    title: "Fast & Secure Delivery",
    description: "A convenient shopping experience."
  },
  {
    icon: ShieldCheck,
    title: "Trusted Shopping",
    description: "Clear product and order details."
  }
];

export default function Landing() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070817] text-white">

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden">

        {/* Background lighting */}
        <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-purple-700/20 blur-[130px]" />
        <div className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[150px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-16 pt-20 md:grid-cols-2 md:px-10 md:pb-24 md:pt-28">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.25em] text-purple-300">
              <Sparkles size={13} />
              Latest tech. Smarter living.
            </div>

            <h1 className="max-w-xl text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl md:text-7xl">
              Next-Gen
              <span className="block bg-gradient-to-r from-purple-300 via-fuchsia-400 to-blue-400 bg-clip-text text-transparent">
                Electronic
              </span>
              <span className="block">Devices.</span>
            </h1>

            <p className="mt-7 max-w-md text-sm leading-7 text-slate-400 md:text-base">
              Discover innovative gadgets, premium devices,
              and smart technology for a more connected lifestyle.
              Experience the future with NOVA.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">

              <Link
                to="/shop"
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-500 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-purple-500/25 transition hover:scale-105 hover:shadow-purple-500/40"
              >
                Shop Now
                <ArrowRight
                  size={17}
                  className="transition group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/shop"
                className="inline-flex items-center gap-3 rounded-full border border-white/15 px-6 py-4 text-sm font-semibold text-white transition hover:border-purple-400 hover:bg-purple-500/10"
              >
                <Play size={15} />
                Explore Products
              </Link>

            </div>

            {/* BENEFITS */}
            <div className="mt-12 grid grid-cols-3 gap-3 border-t border-white/10 pt-7">
              {benefits.map((item) => (
                <div key={item.title}>
                  <item.icon
                    size={20}
                    className="mb-3 text-purple-300"
                  />
                  <p className="text-[10px] font-bold leading-4 text-white sm:text-xs">
                    {item.title}
                  </p>
                  <p className="mt-1 hidden text-[10px] text-slate-500 sm:block">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT PRODUCT SHOWCASE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative mx-auto w-full max-w-xl"
          >
            <div className="absolute inset-8 rounded-full bg-purple-600/30 blur-[90px]" />

            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#191a38] via-[#101329] to-[#090b18] p-4 shadow-2xl shadow-purple-900/30">

              <div className="flex items-center justify-between px-3 py-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-purple-300">
                  NOVA / FUTURE TECH
                </span>
                <span className="flex items-center gap-2 text-[10px] text-slate-400">
                  <span className="h-2 w-2 rounded-full bg-lime-400" />
                  Explore innovation
                </span>
              </div>

              <div className="relative mt-3 overflow-hidden rounded-2xl bg-[#11162d]">
                <img
                  src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1200"
                  alt="Premium laptop"
                  className="h-[300px] w-full object-cover opacity-90 transition duration-700 hover:scale-105 sm:h-[370px]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#090b18] via-transparent to-transparent" />

                <div className="absolute bottom-5 left-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-purple-300">
                    Technology reimagined
                  </p>
                  <h2 className="mt-2 text-2xl font-black sm:text-3xl">
                    Beyond Ordinary.
                  </h2>
                </div>
              </div>

              {/* PRODUCT PREVIEWS */}
              <div className="relative mt-4 grid grid-cols-3 gap-3">

                <div className="overflow-hidden rounded-xl border border-white/10 bg-white/[.05]">
                  <img
                    src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
                    alt="Premium headphones"
                    className="h-24 w-full object-cover"
                  />
                  <p className="px-2 py-2 text-center text-[10px] font-semibold text-slate-300">
                    Audio
                  </p>
                </div>

                <div className="overflow-hidden rounded-xl border border-white/10 bg-white/[.05]">
                  <img
                    src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
                    alt="Smart watch"
                    className="h-24 w-full object-cover"
                  />
                  <p className="px-2 py-2 text-center text-[10px] font-semibold text-slate-300">
                    Wearables
                  </p>
                </div>

                <div className="overflow-hidden rounded-xl border border-white/10 bg-white/[.05]">
                  <img
                    src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400"
                    alt="Smartphone"
                    className="h-24 w-full object-cover"
                  />
                  <p className="px-2 py-2 text-center text-[10px] font-semibold text-slate-300">
                    Mobile
                  </p>
                </div>

              </div>
            </div>

            {/* Decorative glow */}
            <div className="pointer-events-none absolute -right-4 top-20 h-20 w-20 rounded-full border border-purple-400/30 shadow-[0_0_60px_rgba(168,85,247,0.25)]" />

          </motion.div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden border-t border-white/10 px-6 py-20 text-center md:py-28">

        <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/20 blur-[100px]" />

        <div className="relative mx-auto max-w-3xl">
          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-purple-300">
            Your next upgrade starts here
          </p>

          <h2 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl md:text-6xl">
            Make technology
            <span className="block bg-gradient-to-r from-purple-300 to-blue-400 bg-clip-text text-transparent">
              work for you.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-slate-400">
            Discover your next favourite device and experience
            smarter shopping with NOVA.
          </p>

          <Link
            to="/shop"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-black text-[#111114] transition hover:bg-purple-200"
          >
            Explore NOVA
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

    </main>
  );
}
