import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'
import { siteConfig } from '../siteConfig'

const CTA_IMG = 'https://images.unsplash.com/photo-1601524909162-ae8725290836?w=1920&q=80'

export default function CTA() {
  return (
    <section
      className="relative py-28 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={CTA_IMG}
          alt="Vision Fashion CTA"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/80" />
      </div>

      {/* Gold accent top border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4A017] to-transparent z-10" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#D4A017]/10 border border-[#D4A017]/20 rounded-3xl px-8 py-4 inline-block mb-8"
        >
          <span className="font-sub text-[#D4A017] text-xs font-bold tracking-[0.3em] uppercase">
            ¡Tu visión nos importa!
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-heading text-white leading-none mb-6"
          style={{ fontSize: 'clamp(3rem, 9vw, 7rem)' }}
        >
          VE EL MUNDO<br />
          <span className="text-[#D4A017]">CON CLARIDAD</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="font-body text-white/60 text-lg max-w-xl mx-auto mb-12 leading-relaxed"
        >
          Agenda tu visita o contáctanos ahora mismo por WhatsApp.
          Estamos en San Miguelito listos para ayudarte.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-[#D4A017] hover:bg-[#E8B83A] text-black font-sub font-bold text-base px-10 py-5 rounded-full transition-all duration-200 hover:scale-105 shadow-2xl shadow-[#D4A017]/30"
          >
            Escríbenos por WhatsApp
            <FiArrowRight size={20} />
          </a>
          <a
            href={`tel:507${siteConfig.phone.replace('-', '')}`}
            className="flex items-center gap-2 border border-white/30 hover:border-white text-white font-sub font-medium text-base px-10 py-5 rounded-full transition-all duration-200"
          >
            Llamar: {siteConfig.phone}
          </a>
        </motion.div>
      </div>

      {/* Gold accent bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4A017] to-transparent z-10" />
    </section>
  )
}
