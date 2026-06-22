import Link from 'next/link';
import { motion } from 'framer-motion';
import { products } from '../data/products';

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="relative flex flex-col items-center py-32 px-6 bg-cream z-20">
        <h1 className="font-serif text-5xl md:text-7xl text-charcoal mb-16 text-center">
          The <span className="text-dark-gold italic">Essence</span> of Luxury
        </h1>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 max-w-6xl">
          {['Oud Wood', 'Rose Petals', 'Bergamot', 'Amber', 'Vanilla'].map((ing) => (
            <motion.div 
              key={ing}
              className="relative h-40 w-40 rounded-full border border-black/10 flex items-center justify-center text-center p-4 bg-ivory shadow-sm"
              whileHover={{ scale: 1.05, borderColor: '#D4AF37' }}
              transition={{ duration: 0.3 }}
            >
              <span className="font-serif text-xl text-charcoal">{ing}</span>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="relative min-h-screen flex flex-col justify-center items-center py-20 px-6 bg-ivory z-20 border-y border-black/5">
        <h2 className="font-serif text-4xl md:text-6xl text-charcoal mb-16 text-center">
          The AURY <span className="text-dark-gold italic">Experience</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
          {[1, 2, 3].map((i) => (
            <motion.div 
              key={i}
              className="relative h-[400px] bg-cream rounded-lg overflow-hidden border border-black/5 shadow-sm group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-ivory via-ivory/20 to-transparent"></div>
              <div className="absolute bottom-0 p-6">
                <div className="flex justify-start mb-2 text-dark-gold tracking-widest">
                  {'★'.repeat(5)}
                </div>
                <p className="text-charcoal/80 font-serif text-lg italic mb-4">
                  "AURY redefines elegance. The fragrance lingers beautifully, a true masterpiece."
                </p>
                <p className="text-charcoal/40 text-sm tracking-widest uppercase">AURY Client</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="relative h-screen flex flex-col justify-center items-center overflow-hidden bg-cream z-20">
        <motion.img 
          src={products[0]?.image} 
          alt="AURY" 
          className="h-[60vh] object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.1)]"
          animate={{ y: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
        />
        <motion.h2 
          className="font-serif text-5xl md:text-8xl text-charcoal text-center mt-12 z-10"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
        >
          Find Your <span className="text-dark-gold italic">Signature Scent</span>
        </motion.h2>
        <Link href="/collection" className="btn-sweep mt-10 border border-charcoal text-charcoal px-12 py-4 text-sm tracking-[0.3em] uppercase hover:bg-charcoal hover:text-ivory transition-all duration-500 z-10">
          Shop Collection
        </Link>
      </section>

    </div>
  );
}
