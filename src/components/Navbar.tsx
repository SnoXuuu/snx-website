import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Link, useRouter } from '../lib/router';
import Logo from './Logo';

const links = [
  { to: '/#funkcje', label: 'Funkcje' },
  { to: '/#cennik', label: 'Cennik' },
  { to: '/#portfolio', label: 'Portfolio' },
  { to: '/o-nas', label: 'O nas' },
  { to: '/realizacje', label: 'Realizacje' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { path, navigate } = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (to: string) => {
    setOpen(false);
    if (to.startsWith('/#')) {
      const anchor = to.slice(2);
      if (path !== '/') {
        navigate('/');
        setTimeout(() => {
          document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else {
        document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(to);
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-2.5' : 'py-4'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div
            className={`flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500 ${
              scrolled
                ? 'glass shadow-card'
                : 'border border-transparent bg-transparent'
            }`}
          >
            <Logo />
            <nav className="hidden items-center gap-1 lg:flex">
              {links.map((l) => (
                <button
                  key={l.to}
                  onClick={() => go(l.to)}
                  data-cursor="hover"
                  className="rounded-lg px-3.5 py-2 text-sm text-white/70 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {l.label}
                </button>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <Link
                to="/kontakt"
                className="group hidden items-center gap-1.5 rounded-xl bg-sun px-4 py-2.5 text-sm font-semibold text-space shadow-glow transition-all hover:bg-sun-soft hover:shadow-[0_0_50px_-5px_rgba(250,204,21,0.7)] sm:flex"
              >
                Zamów Bota
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <button
                onClick={() => setOpen((v) => !v)}
                aria-label="Menu"
                className="grid h-10 w-10 place-items-center rounded-xl border border-neon/20 bg-card/60 text-white lg:hidden"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-space/80 backdrop-blur-md"
              onClick={() => setOpen(false)}
            />
            <motion.nav
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="absolute inset-x-4 top-24 rounded-2xl glass p-4"
            >
              {links.map((l) => (
                <button
                  key={l.to}
                  onClick={() => go(l.to)}
                  className="block w-full rounded-xl px-4 py-3 text-left text-base text-white/80 hover:bg-white/5 hover:text-white"
                >
                  {l.label}
                </button>
              ))}
              <Link
                to="/kontakt"
                onClick={() => setOpen(false)}
                className="mt-2 block rounded-xl bg-sun px-4 py-3 text-center font-semibold text-space"
              >
                Zamów Bota
              </Link>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
