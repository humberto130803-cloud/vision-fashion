import { motion } from 'framer-motion'
import { FiMapPin, FiClock, FiPhone, FiMessageCircle } from 'react-icons/fi'
import { siteConfig } from '../siteConfig'

export default function Location() {
  return (
    <section id="contacto" className="bg-[#1C1C1E] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-sub text-[#D4A017] text-xs font-semibold tracking-[0.3em] uppercase block mb-4"
          >
            Encuéntranos
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-white leading-none"
            style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)' }}
          >
            DÓNDE<br />
            <span className="text-[#D4A017]">ESTAMOS</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl overflow-hidden border border-white/10 aspect-[4/3] bg-[#0A0A0A]"
          >
            <iframe
              src={siteConfig.embedMap}
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Vision Fashion"
            />
          </motion.div>

          {/* Info cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col gap-6"
          >
            {/* Address */}
            <div className="bg-[#0A0A0A] border border-white/5 rounded-2xl p-6 flex items-start gap-5">
              <div className="w-12 h-12 bg-[#D4A017]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <FiMapPin size={22} className="text-[#D4A017]" />
              </div>
              <div>
                <h3 className="font-sub font-semibold text-white text-sm mb-1 tracking-wide">Dirección</h3>
                <p className="font-body text-white/60 text-sm leading-relaxed">{siteConfig.address}</p>
                <a
                  href={siteConfig.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sub text-[#D4A017] text-xs font-semibold mt-2 inline-block hover:underline"
                >
                  Ver en Google Maps →
                </a>
              </div>
            </div>

            {/* Schedule */}
            <div className="bg-[#0A0A0A] border border-white/5 rounded-2xl p-6 flex items-start gap-5">
              <div className="w-12 h-12 bg-[#D4A017]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <FiClock size={22} className="text-[#D4A017]" />
              </div>
              <div className="w-full">
                <h3 className="font-sub font-semibold text-white text-sm mb-3 tracking-wide">Horario de Atención</h3>
                <div className="space-y-2">
                  {siteConfig.schedule.map((s) => (
                    <div key={s.day} className="flex justify-between items-center">
                      <span className="font-body text-white/60 text-sm">{s.day}</span>
                      <span className="font-sub text-white text-sm font-medium">{s.hours}</span>
                    </div>
                  ))}
                </div>
                <p className="font-body text-[#D4A017]/70 text-xs mt-3 italic">
                  * Confirma horario completo por WhatsApp
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-[#0A0A0A] border border-white/5 rounded-2xl p-6 flex items-start gap-5">
              <div className="w-12 h-12 bg-[#D4A017]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <FiPhone size={22} className="text-[#D4A017]" />
              </div>
              <div>
                <h3 className="font-sub font-semibold text-white text-sm mb-1 tracking-wide">Teléfono</h3>
                <a href={`tel:+507${siteConfig.phone.replace('-', '')}`} className="font-body text-white/60 text-sm hover:text-[#D4A017] transition-colors">
                  {siteConfig.phone}
                </a>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#D4A017] hover:bg-[#E8B83A] text-black font-sub font-bold text-base px-8 py-5 rounded-2xl transition-all duration-200 hover:scale-[1.02] shadow-lg shadow-[#D4A017]/20"
            >
              <FiMessageCircle size={20} />
              Escríbenos por WhatsApp
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
