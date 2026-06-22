import Link from 'next/link';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';

export default function Cart() {
  const { cart, removeFromCart, total } = useCart();

  return (
    <div className="min-h-screen pt-32 pb-20 bg-cream">
      <div className="max-w-5xl mx-auto px-6">
        <h1 className="font-serif text-5xl md:text-7xl text-charcoal mb-12">Your <span className="text-dark-gold italic">Cart</span></h1>
        
        {cart.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-charcoal/60 mb-8 font-serif text-2xl">Your cart is currently empty.</p>
            <Link href="/collection" className="btn-sweep border border-charcoal text-charcoal px-10 py-4 text-xs tracking-[0.3em] uppercase hover:bg-charcoal hover:text-ivory transition">
              Shop Collection
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            {cart.map((item) => (
              <motion.div 
                key={item.id} 
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="flex items-center space-x-8 bg-ivory p-6 rounded-lg shadow-sm border border-black/5 backdrop-blur-md"
              >
                <div className="h-32 w-24 flex-shrink-0">
                  <img src={item.image} alt={item.name} className="h-full w-full object-contain" />
                </div>
                <div className="flex-grow">
                  <h2 className="font-serif text-2xl text-charcoal">{item.name}</h2>
                  <p className="text-dark-gold text-xs tracking-widest uppercase mt-1">Qty: {item.qty}</p>
                </div>
                <div className="text-right">
                  <p className="font-serif text-2xl text-charcoal mb-2">${item.price * item.qty}</p>
                  <button onClick={() => removeFromCart(item.id)} className="text-xs text-charcoal/50 hover:text-red-500 tracking-widest uppercase transition">Remove</button>
                </div>
              </motion.div>
            ))}
            
            <div className="border-t border-black/10 pt-8 flex justify-between items-center">
              <span className="font-serif text-3xl text-charcoal">Total</span>
              <span className="font-serif text-3xl text-charcoal">${total}</span>
            </div>

            <div className="flex justify-end">
              <Link href="/checkout" className="btn-sweep bg-charcoal text-ivory px-12 py-4 text-xs tracking-[0.3em] uppercase hover:bg-dark-gold transition-all duration-500">
                Proceed to Checkout
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
