import Link from 'next/link';
import { useCart } from '../context/CartContext';
import { logoUrl } from '../data/products';

export default function Header() {
  const { count } = useCart();
  return (
    <header className="fixed top-0 left-0 w-full z-40 p-6 flex justify-between items-center backdrop-blur-md bg-cream/70 border-b border-black/5">
      <Link href="/" className="flex items-center space-x-3">
        <div className="bg-midnight rounded-full p-1.5 h-12 w-12 flex items-center justify-center shadow-sm">
          <img src={logoUrl} alt="AURY" className="logo-blend h-7 w-auto" />
        </div>
        <span className="font-serif text-2xl tracking-widest text-charcoal hidden sm:block">AURY</span>
      </Link>
      <nav className="hidden md:flex space-x-8 text-xs tracking-widest uppercase text-charcoal/80">
        <Link href="/collection" className="hover:text-dark-gold transition">Collection</Link>
        <Link href="/story" className="hover:text-dark-gold transition">Our Story</Link>
        <Link href="/contact" className="hover:text-dark-gold transition">Contact</Link>
      </nav>
      <Link href="/cart" className="border border-dark-gold/50 px-4 py-2 text-xs tracking-widest uppercase text-dark-gold hover:bg-dark-gold hover:text-ivory transition">
        Cart ({count})
      </Link>
    </header>
  );
}
