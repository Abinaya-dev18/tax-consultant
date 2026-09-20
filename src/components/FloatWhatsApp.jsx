import { motion } from 'framer-motion'
import { site } from '../data/site.js'

export default function FloatWhatsApp() {
  return (
    <motion.a
      className="floatwa"
      href={`https://wa.me/${site.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.6, type: 'spring', stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      WA
    </motion.a>
  )
}
