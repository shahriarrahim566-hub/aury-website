import { motion } from 'framer-motion';

export default function Story() {
  const timeline = [
    { year: '2025', title: 'Birth of AURY', desc: 'A vision to redefine luxury fragrance begins.' },
    { year: 'Art', title: 'Art of Fragrance', desc: 'Master perfumers craft the first 5 signature scents.' },
    { year: 'Luxury', title: 'Luxury Without Compromise', desc: 'Premium ingredients sourced from around the globe.' },
    { year: 'Future', title: 'Future of Modern Perfumery', desc: 'AURY establishes itself as a timeless fragrance house.' },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 bg-cream">
      <div className="max-w-4xl mx-auto px-6">
        <motion.h1 
          className="font-serif text-6xl md:text-8xl text-center text-charcoal mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Our <span className="text-dark-gold italic">Story</span>
        </motion.h1>

        <div className="relative border-l border-dark-gold/30 ml-4 md:ml-0 space-y-16">
          {timeline.map((item, i) => (
            <motion.div 
              key={i}
              className="relative pl-8 md:pl-12"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
            >
              <div className="absolute -left-[7px] top-2 h-4 w-4 rounded-full bg-dark-gold border-4 border-cream"></div>
              <p className="font-serif text-2xl text-dark-gold mb-2">{item.year}</p>
              <h3 className="font-serif text-3xl text-charcoal mb-2">{item.title}</h3>
              <p className="text-charcoal/60 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.blockquote 
          className="mt-32 text-center font-serif text-3xl md:text-4xl italic text-charcoal/80 leading-relaxed"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
        >
          "Luxury is not about excess. It is about the relentless pursuit of perfection. AURY is our masterpiece."
          <footer className="mt-6 text-sm not-italic tracking-widest uppercase text-dark-gold">Founder, AURY</footer>
        </motion.blockquote>
      </div>
    </div>
  );
}
