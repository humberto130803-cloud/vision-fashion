import { motion } from 'framer-motion'
import { FiArrowRight, FiStar } from 'react-icons/fi'
import { siteConfig } from '../siteConfig'

const HERO_IMG = 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=1920&q=80'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex items-center justify-center overflow-hidden isolate"
      style={{ minHeight: '100dvh', WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMG}
          alt="Vision Fashion — Óptica en San Miguelito"
          className="w-full h-full object-cover object-center"
        />
        {/* Dramatic overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-black/75 to-[#0A0A0A]/95" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
      </div>

      {/* Gold accent lines */}
      <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#D4A017] via-[#D4A017]/30 to-transparent z-10" />

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 bg-[#D4A017]/15 border border-[#D4A017]/30 text-[#D4A017] font-sub text-xs font-semibold tracking-widest px-4 py-2 rounded-full mb-8 uppercase"
        >
          <FiStar size={12} fill="currentColor" />
          San Miguelito, Panamá
          <FiStar size={12} fill="currentColor" />
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-heading text-white leading-none mb-6"
          style={{ fontSize: 'clamp(4rem, 12vw, 10rem)', letterSpacing: '0.02em' }}
        >
          TU ÓPTICA
          <br />
          <span className="text-[#D4A017]">DE CONFIANZA</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="font-sub text-white/70 text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Lentes de contacto, armazones y atención de emergencias ópticas.
          <span className="text-[#D4A017] font-semibold"> Precios accesibles</span>, trato personalizado.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-[#D4A017] hover:bg-[#E8B83A] text-black font-sub font-bold text-base px-8 py-4 rounded-full transition-all duration-200 hover:scale-105 shadow-lg shadow-[#D4A017]/30"
          >
            Escríbenos por WhatsApp
            <FiArrowRight size={18} />
          </a>
          <a
            href="#servicios"
            className="flex items-center gap-2 border border-white/30 hover:border-[#D4A017] text-white hover:text-[#D4A017] font-sub font-medium text-base px-8 py-4 rounded-full transition-all duration-200"
          >
            Ver Servicios
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-20 flex flex-wrap items-center justify-center gap-8 md:gap-16"
        >
          {[
            { num: '4.0', label: 'Calificación Google' },
            { num: '100%', label: 'Trato personalizado' },
            { num: '#1', label: 'Óptica de barrio' },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <div className="font-heading text-[#D4A017] text-4xl md:text-5xl leading-none mb-1">{item.num}</div>
              <div className="font-sub text-white/50 text-xs tracking-wider uppercase">{item.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="font-sub text-white/30 text-xs tracking-widest uppercase">Desliza</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-10 bg-gradient-to-b from-[#D4A017]/70 to-transparent"
        />
      </motion.div>
    </section>
  )
}
