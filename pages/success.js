import Link from 'next/link';
import { motion } from 'framer-motion';
import { useEffect } from 'react';
import { useCart } from '../context/CartContext';

export default function Success() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, []);

  return (
    <div className="min-h-screen pt-32 pb-20 bg-cream flex items-center justify-center">
      <motion.div 
        className="text-center max-w-2xl mx-auto px-6"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <motion.div 
          className="w-20 h-20 mx-auto mb-8 rounded-full border-2 border-dark-gold flex items-center justify-center"
          initial={{ scale: 0 }}
          animate={{ scale: 1, rotate: 360 }}
          transition={{ duration: 0.8, delay: 0.2, type: 'spring' }}
        >
          <span className="text-3xl text-dark-gold">✓</span>
        </motion.div>
        
        <h1 className="font-serif text-5xl md:text-7xl text-charcoal mb-6">
          Thank You
        </h1>
        <p className="text-charcoal/70 text-lg mb-10">
          Your order has been confirmed. A receipt has been sent to your email. 
          We hope you enjoy your AURY fragrance experience.
        </p>
        
        <Link href="/collection" className="btn-sweep border border-charcoal text-charcoal px-10 py-4 text-xs tracking-[0.3em] uppercase hover:bg-charcoal hover:text-ivory transition">
          Continue Shopping
        </Link>
      </motion.div>
    </div>
  );
}
