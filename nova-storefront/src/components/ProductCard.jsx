import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Star } from 'lucide-react';

export default function ProductCard({ product, index = 0 }) {
  return <motion.article layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: .94 }} transition={{ duration: .45, delay: Math.min(index * .045, .28), ease: [.2, .7, .2, 1] }} whileHover={{ y: -7 }} className="product-card group">
    <Link to={`/product/${product.id}`} className="block">
      <div className="card-image relative aspect-[4/4.7] overflow-hidden rounded-[22px] bg-[#e9e8e2]">
        <motion.img whileHover={{ scale: 1.09 }} transition={{ duration: .8, ease: [.2, .7, .2, 1] }} src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-cover"/>
        <span className="absolute left-3 top-3 rounded-full bg-white/85 px-3 py-1.5 text-[9px] font-black tracking-[.12em] backdrop-blur">{product.tag}</span>
        <motion.span initial={{ opacity: 0, y: 8 }} whileHover={{ opacity: 1, y: 0 }} className="absolute bottom-3 right-3 grid h-11 w-11 place-items-center rounded-full bg-[#c8f169] text-black shadow-lg"><ArrowUpRight size={19}/></motion.span>
      </div>
      <div className="flex items-start justify-between gap-3 pt-4">
        <div className="min-w-0"><p className="text-[9px] font-black uppercase tracking-[.17em] text-muted">{product.category}</p><h3 className="mt-1.5 font-display text-[14px] font-bold tracking-[-.3px]">{product.name}</h3><div className="mt-2 flex items-center gap-1 text-[11px] text-muted"><Star size={12} fill="#c8f169" stroke="currentColor"/>{Number(product.rating).toFixed(1)} <span className="ml-1 text-[#aaa]">· In stock</span></div></div>
        <p className="shrink-0 pt-4 text-sm font-extrabold">₹{Number(product.price).toLocaleString('en-IN')}</p>
      </div>
    </Link>
  </motion.article>;
}
