import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-50 border-b border-black/[.06] bg-[#f5f4f0]/90 backdrop-blur-2xl">
    <div className="container-wide flex h-[72px] items-center justify-between">
      <Link to="/" onClick={() => setOpen(false)} className="font-display text-[26px] font-black tracking-[-2px]">NOVA<span className="text-[#a4cf42]">.</span></Link>
      <nav className="hidden items-center gap-9 text-[12px] font-bold md:flex">
        <NavLink to="/" className={({ isActive }) => isActive ? 'text-black' : 'text-black/45 hover:text-black'}>Shop</NavLink>
        <a href="/#collections" className="text-black/45 transition hover:text-black">Collections</a>
        <a href="/#story" className="text-black/45 transition hover:text-black">Our story</a>
      </nav>
      <div className="flex items-center gap-2">
        <Link to="/cart" className="group flex items-center gap-2 rounded-full bg-[#111114] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#303038]">
          <ShoppingBag size={15}/><span>Bag</span>
          <motion.span key={count} initial={{ scale: .4, rotate: -15 }} animate={{ scale: 1, rotate: 0 }} className="grid h-5 min-w-5 place-items-center rounded-full bg-[#c8f169] px-1 text-[10px] font-black text-black">{count}</motion.span>
        </Link>
        <button aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-full border border-black/10 md:hidden">{open ? <X size={18}/> : <Menu size={18}/>}</button>
      </div>
    </div>
    <AnimatePresence>{open && <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-black/5 bg-[#f5f4f0] md:hidden"><div className="container-wide flex flex-col gap-5 py-6 text-sm font-semibold"><Link onClick={() => setOpen(false)} to="/">Shop <ArrowUpRight className="inline" size={14}/></Link><a onClick={() => setOpen(false)} href="/#collections">Collections</a><a onClick={() => setOpen(false)} href="/#story">Our story</a></div></motion.nav>}</AnimatePresence>
  </header>;
}
