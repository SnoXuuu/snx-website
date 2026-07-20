import { AnimatePresence, motion } from 'framer-motion';
import { RouterProvider, useRouter } from './lib/router';
import AmbientBackground from './components/AmbientBackground';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Realizations from './pages/Realizations';
import Contact from './pages/Contact';

function Routes() {
  const { path } = useRouter();
  const page = path.startsWith('/o-nas')
    ? 'about'
    : path.startsWith('/realizacje')
      ? 'realizations'
      : path.startsWith('/kontakt')
        ? 'contact'
        : 'home';

  return (
    <div className="relative min-h-screen">
      <AmbientBackground />
      <CustomCursor />
      <Navbar />
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            {page === 'home' && <Home />}
            {page === 'about' && <About />}
            {page === 'realizations' && <Realizations />}
            {page === 'contact' && <Contact />}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <Routes />
    </RouterProvider>
  );
}
