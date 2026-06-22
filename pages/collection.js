import Link from 'next/link';
import { products } from '../data/products';
import { motion } from 'framer-motion';

export default function Collection() {
  return (
    <div className="min-h-screen pt-32 pb-20 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h1 
          className="font-serif text-6xl md:text-8xl text-center text-charcoal mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          The <span className="text-dark-gold italic">Collection</span>
        </motion.h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
            >
              <Link href={`/product/${product.id}`}>
                <div className="group bg-ivory rounded-lg overflow-hidden border border-black/5 shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer h-full flex flex-col">
                  <div className="relative h-80 w-full flex justify-center items-center p-8">
                    <img src={product.image} alt={product.name} className="h-full w-auto object-contain transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.1),transparent_60%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                  <div className="p-6 flex flex-col items-center text-center border-t border-black/5 flex-grow">
                    <h2 className="font-serif text-3xl text-charcoal mb-2">{product.name}</h2>
                    <p className="text-dark-gold text-xs tracking-widest uppercase mb-4">{product.personality}</p>
                    <p className="text-charcoal/80 font-serif text-xl mt-auto">${product.price}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
