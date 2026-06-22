import { products } from '../../data/products';
import { motion } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { useRouter } from 'next/router';
import { useState } from 'react';

export async function getStaticPaths() {
  const paths = products.map((p) => ({ params: { id: p.id } }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const product = products.find((p) => p.id === params.id);
  return { props: { product } };
}

export default function ProductDetail({ product }) {
  const { addToCart } = useCart();
  const router = useRouter();
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    const { width, height, left, top } = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / width;
    const y = (e.clientY - top - height / 2) / height;
    setRotate({ x: y * 15, y: -x * 15 });
  };

  return (
    <div className="min-h-screen pt-32 pb-20 bg-cream">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left: 3D Tilt Image */}
        <motion.div 
          className="relative h-[70vh] flex items-center justify-center bg-ivory rounded-lg shadow-sm border border-black/5"
          onMouseMove={handleMouse}
          onMouseLeave={() => setRotate({ x: 0, y: 0 })}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.img 
            src={product.image} 
            alt={product.name} 
            className="h-[80%] w-auto object-contain drop-shadow-2xl"
            style={{ rotateX: rotate.x, rotateY: rotate.y, transformPerspective: 1000 }}
            transition={{ type: 'spring', stiffness: 150, damping: 10 }}
          />
        </motion.div>

        {/* Right: Details */}
        <motion.div 
          className="flex flex-col space-y-6"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h1 className="font-serif text-5xl md:text-6xl text-charcoal">{product.name}</h1>
          <p className="text-dark-gold text-sm tracking-widest uppercase">{product.personality}</p>
          
          <p className="text-charcoal/70 leading-relaxed font-serif text-xl italic">{product.story}</p>

          <div className="border-t border-black/10 pt-6">
            <h3 className="text-xs tracking-widest uppercase text-charcoal/50 mb-3">Fragrance Notes</h3>
            <div className="flex flex-wrap gap-2">
              {product.notes.map(note => (
                <span key={note} className="text-sm text-charcoal border border-black/20 px-3 py-1 rounded-full">{note}</span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 text-center border-t border-black/10 pt-6">
            <div>
              <p className="text-xs tracking-widest uppercase text-charcoal/50 mb-1">Longevity</p>
              <p className="font-serif text-lg">8-10h</p>
            </div>
            <div>
              <p className="text-xs tracking-widest uppercase text-charcoal/50 mb-1">Projection</p>
              <p className="font-serif text-lg">Moderate</p>
            </div>
            <div>
              <p className="text-xs tracking-widest uppercase text-charcoal/50 mb-1">Size</p>
              <p className="font-serif text-lg">50ml</p>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-black/10 pt-6 mt-6">
            <span className="font-serif text-4xl text-charcoal">${product.price}</span>
            <button 
              onClick={() => { addToCart(product); router.push('/cart'); }}
              className="btn-sweep bg-charcoal text-ivory px-10 py-4 text-xs tracking-[0.3em] uppercase hover:bg-dark-gold transition-all duration-500"
            >
              Add To Cart
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
