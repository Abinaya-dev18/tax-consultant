import { motion } from 'framer-motion'
import AnimatedBackground from './AnimatedBackground.jsx'

export default function PageHero({ eyebrow, title, text }) {
  return (
    <section className="pagehero">
      <AnimatedBackground variant="light" />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
        >
          {title}
        </motion.h1>
        {text && (
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
          >
            {text}
          </motion.p>
        )}
      </div>
    </section>
  )
}
