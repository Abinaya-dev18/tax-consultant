import { motion } from 'framer-motion'

/**
 * Reusable animated background layer: soft gradient orbs that drift slowly,
 * a faint grid, and a few floating particles. Purely decorative and
 * pointer-events:none so it never blocks interaction.
 */
export default function AnimatedBackground({ variant = 'light', density = 'normal' }) {
  const dots = density === 'dense' ? 6 : 4

  return (
    <div className={`anim-bg anim-bg-${variant}`} aria-hidden="true">
      <div className="anim-grid" />
      <motion.span
        className="orb orb-1"
        animate={{ x: [0, 40, -20, 0], y: [0, -30, 20, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.span
        className="orb orb-2"
        animate={{ x: [0, -50, 30, 0], y: [0, 30, -20, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.span
        className="orb orb-3"
        animate={{ x: [0, 30, -30, 0], y: [0, -20, 30, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
      />
      {Array.from({ length: dots }).map((_, i) => (
        <motion.span
          key={i}
          className={`particle particle-${i + 1}`}
          animate={{ y: [0, -18, 0], opacity: [0.25, 0.9, 0.25] }}
          transition={{ duration: 5 + i * 1.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.6 }}
        />
      ))}
    </div>
  )
}
