import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Check, ShoppingBag, Star, Truck, ShieldCheck, Sparkles } from 'lucide-react';
import products from '../data/products.json';
import { useCart } from '../context/CartContext';

export default function Product() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((item) => item.id === id);
  const [variant, setVariant] = useState('');
  const [added, setAdded] = useState(false);
  const [message, setMessage] = useState('');
  const { addItem } = useCart();

  if (!product) return <main className="container-wide py-28 text-center"><h1 className="font-display text-3xl font-black">Product not found.</h1><Link to="/" className="mt-5 inline-block underline">Back to shop</Link></main>;

  const add = () => {
    if (!variant) { setMessage('Choose a finish before adding this item.'); return; }
    const success = addItem(product, variant);
    if (success) { setMessage(''); setAdded(true); window.setTimeout(() => setAdded(false), 1900); }
  };

  return <main className="container-wide py-8 md:py-12">
    <Link to="/" className="mb-8 inline-flex items-center gap-2 text-xs font-bold text-muted transition hover:text-black"><ArrowLeft size={15}/> Back to collection</Link>
    <div className="grid gap-9 md:grid-cols-2 md:gap-16">
      <motion.div initial={{ opacity: 0, x: -35, scale: .97 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ duration: .65, ease: [.2, .7, .2, 1] }} className="group relative overflow-hidden rounded-[28px] bg-[#e9e8e2]">
        <motion.img src={product.image} alt={product.name} whileHover={{ scale: 1.055 }} transition={{ duration: .8 }} className="aspect-[.92] w-full object-cover"/>
        <span className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-[9px] font-black tracking-[.15em] backdrop-blur">{product.tag}</span>
        <span className="absolute bottom-5 right-5 grid h-11 w-11 place-items-center rounded-full bg-[#c8f169] text-black"><Sparkles size={17}/></span>
      </motion.div>
      <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .55, delay: .08 }} className="flex flex-col justify-center py-2">
        <p className="text-[10px] font-black uppercase tracking-[.22em] text-muted">{product.category} / NOVA EDIT</p>
        <h1 className="mt-4 font-display text-4xl font-black leading-[1.04] tracking-[-.065em] md:text-5xl">{product.name}</h1>
        <div className="mt-5 flex items-center gap-2"><div className="flex">{[1,2,3,4,5].map((n) => <Star key={n} size={14} fill="#c8f169" strokeWidth={1.4}/>)}</div><span className="text-xs text-muted">{product.rating} / 5 · Customer rating</span></div>
        <p className="mt-6 font-display text-3xl font-black">₹{product.price.toLocaleString('en-IN')}</p>
        <p className="mt-5 max-w-lg text-sm leading-7 text-muted">{product.description}</p>
        <div className="mt-8 border-t border-black/10 pt-6">
          <div className="flex items-center justify-between"><p className="text-xs font-black">Choose your finish</p><span className="text-[10px] text-muted">Required</span></div>
          <div className="mt-4 flex flex-wrap gap-2">{product.variants.map((item) => <motion.button key={item} type="button" onClick={() => { setVariant(item); setMessage(''); }} whileHover={{ y: -2 }} whileTap={{ scale: .96 }} animate={{ scale: variant === item ? 1.035 : 1 }} className={`rounded-full border px-4 py-2.5 text-xs font-bold transition-all ${variant === item ? 'border-black bg-black text-white shadow-lg' : 'border-black/15 bg-white hover:border-black'}`}>{item}{variant === item && <Check size={12} className="ml-2 inline"/>}</motion.button>)}</div>
          <AnimatePresence mode="wait">{variant && <motion.p key={variant} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3 text-[11px] font-semibold text-[#5b8125]"><Check size={13} className="mr-1 inline"/> Selected: {variant}</motion.p>}{message && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 text-[11px] font-semibold text-red-600">{message}</motion.p>}</AnimatePresence>
        </div>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row"><motion.button type="button" onClick={add} disabled={!product.inStock} whileHover={{ scale: 1.02 }} whileTap={{ scale: .97 }} className="btn-primary flex flex-1 items-center justify-center gap-2 disabled:opacity-40"><AnimatePresence mode="wait">{added ? <motion.span key="added" initial={{ opacity: 0, scale: .7 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center gap-2"><Check size={17}/> Added to bag</motion.span> : <motion.span key="add" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2"><ShoppingBag size={17}/> Add to bag</motion.span>}</AnimatePresence></motion.button><motion.button type="button" onClick={() => navigate('/cart')} whileHover={{ scale: 1.02 }} whileTap={{ scale: .97 }} className="btn-dark flex items-center justify-center gap-2"><ShoppingBag size={16}/> View bag</motion.button></div>
        <div className="mt-8 grid grid-cols-2 gap-4 border-t border-black/10 pt-6"><div className="flex gap-3"><Truck size={18}/><div><p className="text-xs font-black">Easy delivery</p><p className="mt-1 text-[10px] text-muted">Free above ₹1,999</p></div></div><div className="flex gap-3"><ShieldCheck size={18}/><div><p className="text-xs font-black">Demo checkout</p><p className="mt-1 text-[10px] text-muted">No real payment</p></div></div></div>
        <p className="mt-6 text-[10px] leading-5 text-muted">Availability: <span className="font-bold text-[#5b8125]">{product.inStock ? 'In stock' : 'Out of stock'}</span></p>
      </motion.div>
    </div>
    <section className="mt-20 border-t border-black/10 pt-10"><p className="text-[10px] font-black uppercase tracking-[.2em] text-muted">Details that matter</p><div className="mt-6 grid gap-4 sm:grid-cols-3">{product.specs.map((spec, index) => <motion.div key={spec} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .3 }} transition={{ delay: index * .1 }} whileHover={{ y: -4 }} className="rounded-2xl bg-white p-5 soft-shadow"><p className="text-[10px] font-black text-muted">0{index + 1}</p><p className="mt-3 text-sm font-semibold">{spec}</p></motion.div>)}</div></section>
  </main>;
}
