
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-0 bg-[#070817] text-white">

      <div className="container-wide grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_1fr]">

        {/* BRAND */}
        <div>
          <Link
            to="/"
            className="font-display text-3xl font-extrabold tracking-[-2px]"
          >
            NOVA<span className="text-[#c8f169]">.</span>
          </Link>

          <p className="mt-4 max-w-xs text-sm leading-6 text-white/50">
            Thoughtfully selected essentials for the way you live,
            work and move.
          </p>
        </div>

        {/* EXPLORE */}
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-white/40">
            Explore
          </p>

          <div className="flex flex-col gap-3 text-sm text-white/75">
            <Link to="/shop">Shop all</Link>
            <Link to="/cart">Your bag</Link>
            <Link to="/orders">Your orders</Link>
            <a href="/#story">Our story</a>
          </div>
        </div>

        {/* NOVA NOTE */}
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-white/40">
            The NOVA note
          </p>

          <p className="text-sm leading-6 text-white/55">
            Good design. Useful details. No unnecessary noise.
          </p>

          <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#c8f169]">
            Made for everyday
            <ArrowUpRight size={16} />
          </div>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="container-wide flex flex-col justify-between gap-3 border-t border-white/10 py-5 text-[11px] text-white/35 sm:flex-row">
        <span>© 2026 NOVA Studio. Demo storefront.</span>
        <span>Designed with intention · Built for discovery</span>
      </div>

    </footer>
  );
}
