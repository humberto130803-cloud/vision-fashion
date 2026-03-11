import { motion } from 'framer-motion'
import { FiShield, FiZap, FiHeart, FiStar } from 'react-icons/fi'

const pillars = [
  { icon: FiStar, label: '4.0 en Google' },
  { icon: FiZap, label: 'Atención de Emergencias' },
  { icon: FiHeart, label: 'Trato Personalizado' },
  { icon: FiShield, label: 'Productos con Garantía' },
]

export default function TrustBar() {
  return (
    <section className="bg-[#D4A017] py-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12">
          {pillars.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex items-center gap-2"
            >
              <item.icon size={18} className="text-black/70 flex-shrink-0" />
              <span className="font-sub font-semibold text-black text-sm tracking-wide">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
