import { motion } from 'framer-motion'
import { FiMessageCircle } from 'react-icons/fi'
import { siteConfig } from '../siteConfig'

const PROMO_IMG = 'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=1920&q=80'

export default function Promo() {
  return (
    <section
      className="relative py-20 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={PROMO_IMG}
          alt="Promoción Vision Fashion"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#D4A017]/90 via-[#D4A017]/80 to-[#A87C10]/85" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <div className="font-sub text-black/60 text-xs font-bold tracking-[0.3em] uppercase mb-3">
              Oferta Especial
            </div>
            <h2 className="font-heading text-black leading-none mb-4" style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)' }}>
              ¿NECESITAS LENTES<br />HOY MISMO?
            </h2>
            <p className="font-body text-black/70 text-base max-w-lg">
              Escríbenos por WhatsApp y te atendemos de inmediato. Consulta precios,
              disponibilidad y horario sin compromiso.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex-shrink-0"
          >
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-black hover:bg-[#0A0A0A] text-[#D4A017] font-sub font-bold text-lg px-10 py-5 rounded-full transition-all duration-200 hover:scale-105 shadow-2xl"
            >
              <FiMessageCircle size={22} />
              Escríbenos Ahora
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
