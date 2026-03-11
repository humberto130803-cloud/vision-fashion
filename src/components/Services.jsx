import { motion } from 'framer-motion'
import { FiEye, FiTool, FiAlertCircle, FiUser, FiTag, FiSun } from 'react-icons/fi'
import { siteConfig } from '../siteConfig'

const BG_IMG = 'https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=1920&q=80'

const iconMap = {
  FiEye,
  FiTool,
  FiAlertCircle,
  FiUser,
  FiTag,
  FiSunrise: FiSun,
}

export default function Services() {
  return (
    <section
      id="servicios"
      className="relative py-24 lg:py-32 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={BG_IMG}
          alt="Servicios Vision Fashion"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#0A0A0A]/90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-sub text-[#D4A017] text-xs font-semibold tracking-[0.3em] uppercase block mb-4"
          >
            Lo Que Ofrecemos
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-white leading-none"
            style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)' }}
          >
            NUESTROS<br />
            <span className="text-[#D4A017]">SERVICIOS</span>
          </motion.h2>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon] || FiEye
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-[#1C1C1E]/80 backdrop-blur-sm border border-white/5 hover:border-[#D4A017]/40 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-[#D4A017]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#D4A017]/20 transition-colors duration-300">
                  <Icon size={26} className="text-[#D4A017]" />
                </div>
                <h3 className="font-sub font-bold text-white text-lg mb-3">{service.title}</h3>
                <p className="font-body text-white/50 text-sm leading-relaxed">{service.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-14"
        >
          <p className="font-body text-white/50 text-sm mb-6">
            ¿Tienes dudas sobre qué servicio necesitas?
          </p>
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#D4A017] hover:bg-[#E8B83A] text-black font-sub font-bold text-base px-8 py-4 rounded-full transition-all duration-200 hover:scale-105 shadow-lg shadow-[#D4A017]/20"
          >
            Consulta gratis por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}
