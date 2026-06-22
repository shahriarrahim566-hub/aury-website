import Link from 'next/link';
import { logoUrl } from '../data/products';

export default function Footer() {
  return (
    <footer className="relative pt-20 pb-10 bg-midnight text-ivory border-t border-black/5 z-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.05),transparent_50%)]"></div>
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 z-10 relative">
        
        <div className="md:col-span-1 flex flex-col items-center md:items-start">
          <img src={logoUrl} alt="AURY" className="logo-blend h-16 mb-4" />
          <p className="text-ivory/40 text-sm tracking-wide">Premium Luxury Fragrance House</p>
        </div>

        <div>
          <h4 className="text-gold text-xs tracking-widest uppercase mb-4">Explore</h4>
          <ul className="space-y-2 text-ivory/60 text-sm">
            <li><Link href="/collection" className="hover:text-gold transition">Collection</Link></li>
            <li><Link href="/story" className="hover:text-gold transition">Our Story</Link></li>
            <li><Link href="/contact" className="hover:text-gold transition">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-gold text-xs tracking-widest uppercase mb-4">Connect</h4>
          <ul className="space-y-2 text-ivory/60 text-sm">
            <li>Instagram</li>
            <li>TikTok</li>
            <li>Facebook</li>
          </ul>
        </div>

        <div>
          <h4 className="text-gold text-xs tracking-widest uppercase mb-4">Newsletter</h4>
          <div className="flex border-b border-ivory/20">
            <input type="email" placeholder="Email Address" className="bg-transparent text-ivory text-sm py-2 w-full focus:outline-none placeholder:text-ivory/30" />
            <button className="text-gold text-sm tracking-widest">JOIN</button>
          </div>
        </div>
      </div>
      
      <div className="text-center mt-16 text-ivory/30 text-xs tracking-widest uppercase">
        © 2025 AURY. All Rights Reserved.
      </div>
    </footer>
  );
}
