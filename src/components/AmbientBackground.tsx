import { motion } from 'framer-motion';

export default function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-space">
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-overlay opacity-60" />

      {/* Nebula glows */}
      <motion.div
        className="ambient-glow"
        style={{
          width: 620,
          height: 620,
          top: '-10%',
          left: '-5%',
          background: 'radial-gradient(circle, rgba(236,72,153,0.35), transparent 70%)',
        }}
        animate={{ x: [0, 40, -20, 0], y: [0, 30, -10, 0], scale: [1, 1.1, 0.95, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="ambient-glow"
        style={{
          width: 700,
          height: 700,
          top: '20%',
          right: '-10%',
          background: 'radial-gradient(circle, rgba(168,85,247,0.32), transparent 70%)',
        }}
        animate={{ x: [0, -50, 20, 0], y: [0, 20, -30, 0], scale: [1, 1.15, 0.9, 1] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="ambient-glow"
        style={{
          width: 520,
          height: 520,
          bottom: '-15%',
          left: '30%',
          background: 'radial-gradient(circle, rgba(250,204,21,0.18), transparent 70%)',
        }}
        animate={{ x: [0, 30, -30, 0], y: [0, -20, 20, 0], scale: [1, 1.08, 0.95, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 40%, rgba(7,5,16,0.85) 100%)',
        }}
      />
    </div>
  );
}
