import { motion } from 'framer-motion'
import { FiDollarSign, FiZap, FiUsers } from 'react-icons/fi'

const PROMO_IMG = 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=1920&q=80'

const pillars = [
  {
    icon: FiDollarSign,
    title: 'Precios Accesibles',
    desc: 'Ofrecemos los mejores precios de la zona en lentes de contacto y armazones. Calidad sin pretextos, sin precios inflados.',
    highlight: '$ Económico',
  },
  {
    icon: FiZap,
    title: 'Emergencias Ópticas',
    desc: 'Se te rompió el armazón, perdiste un tornillo o necesitas un ajuste urgente. Visítanos y te atendemos de inmediato.',
    highlight: 'Rápido',
  },
  {
    icon: FiUsers,
    title: 'Trato de Barrio',
    desc: 'Somos tu óptica de confianza en San Miguelito. Te atendemos con respeto y te asesoramos sin presionarte a comprar.',
    highlight: 'Personalizado',
  },
]

export default function WhyUs() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={PROMO_IMG}
          alt="¿Por qué elegirnos?"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#0A0A0A]/85 to-[#0A0A0A]" />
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
            Nuestra Diferencia
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-white leading-none"
            style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)' }}
          >
            ¿POR QUÉ<br />
            <span className="text-[#D4A017]">ELEGIRNOS?</span>
          </motion.h2>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative bg-[#1C1C1E]/70 backdrop-blur-sm border border-white/5 rounded-3xl p-10 text-center group hover:border-[#D4A017]/30 transition-all duration-300"
            >
              {/* Top badge */}
              <div className="inline-block bg-[#D4A017] text-black font-sub font-bold text-xs px-3 py-1 rounded-full mb-8 tracking-wide">
                {p.highlight}
              </div>

              {/* Icon */}
              <div className="w-20 h-20 mx-auto bg-[#D4A017]/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#D4A017]/20 transition-colors duration-300">
                <p.icon size={34} className="text-[#D4A017]" />
              </div>

              <h3 className="font-sub font-bold text-white text-xl mb-4">{p.title}</h3>
              <p className="font-body text-white/50 text-sm leading-relaxed">{p.desc}</p>

              {/* Bottom line accent */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-0.5 bg-[#D4A017]/40 rounded-full group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
