import { motion } from 'framer-motion'
import { FiStar } from 'react-icons/fi'
import { siteConfig } from '../siteConfig'

const REVIEWS_BG = 'https://images.unsplash.com/photo-1543393716-375f47996a77?w=1920&q=80'

function StarRating({ count }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <FiStar
          key={i}
          size={16}
          className={i < count ? 'text-[#D4A017] fill-[#D4A017]' : 'text-white/20'}
          fill={i < count ? '#D4A017' : 'none'}
        />
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section
      id="resenas"
      className="relative py-24 lg:py-32 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={REVIEWS_BG}
          alt="Reseñas"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#0A0A0A]/88" />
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
            Lo Que Dicen Nuestros Clientes
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-white leading-none"
            style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)' }}
          >
            RESEÑAS<br />
            <span className="text-[#D4A017]">REALES</span>
          </motion.h2>

          {/* Overall rating */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="inline-flex flex-col items-center mt-8 bg-[#D4A017]/10 border border-[#D4A017]/20 rounded-2xl px-10 py-6"
          >
            <span className="font-heading text-[#D4A017] text-6xl leading-none">{siteConfig.rating}</span>
            <StarRating count={Math.round(siteConfig.rating)} />
            <span className="font-sub text-white/40 text-xs mt-2 tracking-wide">Calificación en Google</span>
          </motion.div>
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-[#1C1C1E]/90 backdrop-blur-sm border border-white/5 rounded-2xl p-8 relative"
            >
              {/* Quote mark */}
              <div className="font-heading text-[#D4A017]/20 text-8xl leading-none absolute top-4 right-6 select-none">
                "
              </div>

              <StarRating count={review.stars} />
              <p className="font-body text-white/80 text-base leading-relaxed mt-4 mb-6 italic">
                "{review.text}"
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#D4A017]/20 rounded-full flex items-center justify-center">
                  <span className="font-heading text-[#D4A017] text-lg">
                    {review.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="font-sub font-semibold text-white text-sm">{review.name}</div>
                  {review.badge && (
                    <div className="font-sub text-[#D4A017] text-xs tracking-wide">{review.badge}</div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="font-body text-white/40 text-sm">
            ¿Ya visitaste nuestra óptica? Déjanos una reseña en Google y ayuda a tu comunidad.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
