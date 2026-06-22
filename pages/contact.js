import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <div className="min-h-screen pt-32 pb-20 bg-cream flex items-center">
      <div className="max-w-6xl w-full mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="font-serif text-5xl md:text-7xl text-charcoal mb-6">
            Get in <span className="text-dark-gold italic">Touch</span>
          </h1>
          <p className="text-charcoal/70 leading-relaxed mb-8">
            For inquiries, custom fragrance consultations, or press requests, please reach out to our concierge team. We respond within 24 hours.
          </p>
          <div className="space-y-4 text-charcoal/80">
            <p className="flex items-center space-x-3"><span className="text-dark-gold">✉</span> concierge@aury.com</p>
            <p className="flex items-center space-x-3"><span className="text-dark-gold">☎</span> +1 (800) 555-0199</p>
          </div>
        </motion.div>

        <motion.form 
          className="bg-ivory p-10 rounded-lg shadow-sm border border-black/5 space-y-6"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          onSubmit={(e) => e.preventDefault()}
        >
          <div>
            <label className="block text-xs tracking-widest uppercase text-charcoal/50 mb-2">Name</label>
            <input type="text" className="w-full bg-transparent border-b border-black/20 py-2 focus:outline-none focus:border-dark-gold transition" />
          </div>
          <div>
            <label className="block text-xs tracking-widest uppercase text-charcoal/50 mb-2">Email</label>
            <input type="email" className="w-full bg-transparent border-b border-black/20 py-2 focus:outline-none focus:border-dark-gold transition" />
          </div>
          <div>
            <label className="block text-xs tracking-widest uppercase text-charcoal/50 mb-2">Message</label>
            <textarea rows={4} className="w-full bg-transparent border-b border-black/20 py-2 focus:outline-none focus:border-dark-gold transition resize-none"></textarea>
          </div>
          <button className="btn-sweep w-full bg-charcoal text-ivory py-4 text-xs tracking-[0.3em] uppercase hover:bg-dark-gold transition-all duration-500">
            Send Message
          </button>
        </motion.form>

      </div>
    </div>
  );
}
