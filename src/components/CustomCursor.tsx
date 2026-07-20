import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [hidden, setHidden] = useState(true);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  const glowX = useSpring(x, { stiffness: 120, damping: 18, mass: 0.6 });
  const glowY = useSpring(y, { stiffness: 120, damping: 18, mass: 0.6 });

  const dotX = useSpring(x, { stiffness: 900, damping: 40, mass: 0.2 });
  const dotY = useSpring(y, { stiffness: 900, damping: 40, mass: 0.2 });

  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (!fine) return;
    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const move = (e: MouseEvent) => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        x.set(e.clientX);
        y.set(e.clientY);
        setHidden(false);
      });
      const t = e.target as HTMLElement | null;
      setHovering(
        !!t && !!t.closest('a, button, [data-cursor="hover"], input, textarea, select, label'),
      );
    };
    const leave = () => setHidden(true);

    window.addEventListener('mousemove', move);
    document.addEventListener('mouseleave', leave);
    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', leave);
      document.body.classList.remove('has-custom-cursor');
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9998] rounded-full"
        style={{
          x: glowX,
          y: glowY,
          translateX: '-50%',
          translateY: '-50%',
          width: hovering ? 64 : 38,
          height: hovering ? 64 : 38,
          background:
            'radial-gradient(circle, rgba(236,72,153,0.55) 0%, rgba(168,85,247,0.35) 45%, transparent 70%)',
          filter: 'blur(6px)',
          opacity: hidden ? 0 : hovering ? 0.9 : 0.7,
        }}
        transition={{ width: { duration: 0.25 }, height: { duration: 0.25 }, opacity: { duration: 0.2 } }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
          width: hovering ? 14 : 8,
          height: hovering ? 14 : 8,
          background: '#FEF08A',
          boxShadow: '0 0 12px rgba(250,204,21,0.9), 0 0 24px rgba(250,204,21,0.5)',
          opacity: hidden ? 0 : 1,
        }}
        transition={{ width: { duration: 0.2 }, height: { duration: 0.2 }, opacity: { duration: 0.15 } }}
      />
    </>
  );
}
