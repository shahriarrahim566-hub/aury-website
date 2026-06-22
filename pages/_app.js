import '../styles/globals.css';
import { CartProvider } from '../context/CartContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { AnimatePresence, motion } from 'framer-motion';
import { useRouter } from 'next/router';

function MyApp({ Component, pageProps }) {
  const router = useRouter();
  return (
    <CartProvider>
      <Header />
      <AnimatePresence mode="wait">
        <motion.div 
          key={router.route} 
          initial={{opacity: 0, y: 10}} 
          animate={{opacity: 1, y: 0}} 
          exit={{opacity: 0, y: -10}}
          transition={{ duration: 0.5 }}
        >
          <Component {...pageProps} />
        </motion.div>
      </AnimatePresence>
      <Footer />
    </CartProvider>
  );
}

export default MyApp;
