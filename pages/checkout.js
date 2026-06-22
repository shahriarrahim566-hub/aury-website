import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Checkout() {
  const { cart, total } = useCart();

  return (
    <div className="min-h-screen pt-32 pb-20 bg-cream">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Left: Forms */}
        <motion.div 
          className="lg:col-span-2 space-y-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="font-serif text-4xl md:text-5xl text-charcoal">Checkout</h1>
          
          <form onSubmit={(e) => e.preventDefault()} className="space-y-8">
            <div>
              <h2 className="font-serif text-2xl text-charcoal mb-4">Contact</h2>
              <input type="email" placeholder="Email address" className="w-full bg-transparent border-b border-black/20 py-2 focus:outline-none focus:border-dark-gold transition" />
            </div>

            <div>
              <h2 className="font-serif text-2xl text-charcoal mb-4">Shipping Address</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input placeholder="First Name" className="w-full bg-transparent border-b border-black/20 py-2 focus:outline-none focus:border-dark-gold transition" />
                <input placeholder="Last Name" className="w-full bg-transparent border-b border-black/20 py-2 focus:outline-none focus:border-dark-gold transition" />
                <input placeholder="Address" className="md:col-span-2 w-full bg-transparent border-b border-black/20 py-2 focus:outline-none focus:border-dark-gold transition" />
                <input placeholder="City" className="w-full bg-transparent border-b border-black/20 py-2 focus:outline-none focus:border-dark-gold transition" />
                <input placeholder="ZIP / Postal Code" className="w-full bg-transparent border-b border-black/20 py-2 focus:outline-none focus:border-dark-gold transition" />
              </div>
            </div>

            <div>
              <h2 className="font-serif text-2xl text-charcoal mb-4">Payment</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input placeholder="Card Number" className="md:col-span-2 w-full bg-transparent border-b border-black/20 py-2 focus:outline-none focus:border-dark-gold transition" />
                <input placeholder="Expiration (MM/YY)" className="w-full bg-transparent border-b border-black/20 py-2 focus:outline-none focus:border-dark-gold transition" />
                <input placeholder="CVC" className="w-full bg-transparent border-b border-black/20 py-2 focus:outline-none focus:border-dark-gold transition" />
              </div>
            </div>
          </form>
        </motion.div>

        {/* Right: Order Summary */}
        <motion.div 
          className="bg-ivory p-8 rounded-lg shadow-sm border border-black/5 h-fit lg:sticky lg:top-32"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="font-serif text-2xl text-charcoal mb-6 border-b border-black/10 pb-4">Order Summary</h2>
          <div className="space-y-4 mb-6">
            {cart.map(item => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-charcoal/70">{item.name} x {item.qty}</span>
                <span className="text-charcoal">${item.price * item.qty}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between border-t border-black/10 pt-4 mb-8">
            <span className="font-serif text-xl text-charcoal">Total</span>
            <span className="font-serif text-xl text-charcoal">${total}</span>
          </div>
          <Link href="/success" className="btn-sweep block text-center bg-charcoal text-ivory py-4 text-xs tracking-[0.3em] uppercase hover:bg-dark-gold transition-all duration-500">
            Pay Now
          </Link>
          <div className="flex justify-center items-center mt-6 space-x-4 text-xs text-charcoal/40">
            <span>🔒 Secure Checkout</span>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
