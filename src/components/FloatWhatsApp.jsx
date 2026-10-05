import { motion } from 'framer-motion'
import { site } from '../data/site.js'
import Icon from './Icon.jsx'

export default function FloatWhatsApp() {
  return (
    <div className="floatstack">
      <motion.a
        className="floatcall"
        href={`tel:${site.phone}`}
        aria-label="Call us"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, type: 'spring', stiffness: 260, damping: 18 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <Icon name="phone" size={24} />
      </motion.a>
      <motion.a
        className="floatwa"
        href={`https://wa.me/${site.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, type: 'spring', stiffness: 260, damping: 18 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <Icon name="whatsapp" size={32} />
      </motion.a>
    </div>
  )
}
