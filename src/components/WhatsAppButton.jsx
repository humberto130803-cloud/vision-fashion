import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMessageCircle, FiX } from 'react-icons/fi'
import { siteConfig } from '../siteConfig'

export default function WhatsAppButton() {
  const [tooltip, setTooltip] = useState(true)

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {tooltip && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            transition={{ duration: 0.3 }}
            className="relative bg-white text-[#0A0A0A] font-sub font-semibold text-sm px-4 py-3 rounded-2xl shadow-xl max-w-[200px] text-right"
          >
            ¿Tienes dudas? ¡Escríbenos!
            <button
              onClick={() => setTooltip(false)}
              className="absolute -top-2 -right-2 bg-[#1C1C1E] text-white rounded-full p-0.5 hover:bg-[#D4A017] hover:text-black transition-colors"
              aria-label="Cerrar"
            >
              <FiX size={12} />
            </button>
            {/* Tail */}
            <div className="absolute -bottom-2 right-5 w-4 h-4 bg-white rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href={siteConfig.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escríbenos por WhatsApp"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="w-16 h-16 bg-[#25D366] hover:bg-[#20c45b] rounded-full flex items-center justify-center shadow-2xl shadow-black/40"
      >
        <FiMessageCircle size={28} className="text-white" />
      </motion.a>
    </div>
  )
}
