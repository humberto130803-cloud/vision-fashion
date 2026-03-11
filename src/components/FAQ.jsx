import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiPlus, FiMinus } from 'react-icons/fi'
import { siteConfig } from '../siteConfig'

function FAQItem({ item, index }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="border border-white/10 rounded-2xl overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 p-6 bg-[#1C1C1E] hover:bg-[#2A2A2D] transition-colors duration-200 text-left"
      >
        <span className="font-sub font-semibold text-white text-base">{item.q}</span>
        <div className="flex-shrink-0 w-8 h-8 bg-[#D4A017]/10 rounded-full flex items-center justify-center">
          {open ? (
            <FiMinus size={16} className="text-[#D4A017]" />
          ) : (
            <FiPlus size={16} className="text-[#D4A017]" />
          )}
        </div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 bg-[#1C1C1E]">
              <p className="font-body text-white/60 text-sm leading-relaxed">{item.a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section className="bg-[#0A0A0A] py-24 lg:py-32">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-sub text-[#D4A017] text-xs font-semibold tracking-[0.3em] uppercase block mb-4"
          >
            Preguntas Frecuentes
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-white leading-none"
            style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)' }}
          >
            TIENES<br />
            <span className="text-[#D4A017]">¿DUDAS?</span>
          </motion.h2>
        </div>

        {/* FAQ items */}
        <div className="flex flex-col gap-3">
          {siteConfig.faq.map((item, i) => (
            <FAQItem key={item.q} item={item} index={i} />
          ))}
        </div>

        {/* Bottom prompt */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <p className="font-body text-white/40 text-sm mb-6">
            ¿Tu pregunta no está aquí?
          </p>
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#D4A017]/40 hover:border-[#D4A017] text-[#D4A017] font-sub font-semibold text-sm px-6 py-3 rounded-full transition-all duration-200"
          >
            Pregúntanos por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}
