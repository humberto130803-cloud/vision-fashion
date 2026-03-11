import { motion } from 'framer-motion'
import { FiCheckCircle } from 'react-icons/fi'

const ABOUT_IMG = 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=1200&q=80'

const highlights = [
  'Lentes de contacto de calidad a precios accesibles',
  'Amplia colección de armazones para todos los estilos',
  'Atención de emergencias ópticas sin cita previa',
  'Asesoría personalizada para cada paciente',
  'Ajuste y reparación de armazones',
  'Precios honestos, trato de familia',
]

export default function About() {
  return (
    <section id="nosotros" className="bg-[#0A0A0A] py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden isolate aspect-[4/3]" style={{ WebkitTransform: 'translateZ(0)' }}>
              <img
                src={ABOUT_IMG}
                alt="Interior de Vision Fashion"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/60 to-transparent" />
            </div>
            {/* Gold accent card */}
            <div className="absolute -bottom-6 -right-6 bg-[#D4A017] rounded-2xl p-6 shadow-2xl">
              <div className="font-heading text-black text-5xl leading-none">4.0</div>
              <div className="font-sub text-black/70 text-xs font-semibold mt-1">Estrellas en Google</div>
            </div>
            {/* Decorative element */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-[#D4A017]/30 rounded-2xl" />
          </motion.div>

          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <span className="font-sub text-[#D4A017] text-xs font-semibold tracking-[0.3em] uppercase block mb-4">
              Quiénes Somos
            </span>
            <h2 className="font-heading text-white leading-none mb-6" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}>
              NO SOMOS UNA<br />
              <span className="text-[#D4A017]">CADENA FRÍA</span>
            </h2>
            <p className="font-body text-white/60 text-base leading-relaxed mb-8">
              En <strong className="text-white">Vision Fashion</strong>, somos tu óptica de barrio en San Miguelito.
              Aquí te conocemos por nombre, entendemos tu presupuesto y nos aseguramos de que salgas con los
              lentes perfectos para ti — sin complicaciones, sin precios inflados.
            </p>
            <p className="font-body text-white/60 text-base leading-relaxed mb-10">
              Nuestro nombre no es casualidad: creemos que cuidar tu vista también es parte de tu estilo.
              Por eso combinamos salud visual con moda, ofreciendo armazones modernos a precios reales.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <FiCheckCircle size={18} className="text-[#D4A017] mt-0.5 flex-shrink-0" />
                  <span className="font-body text-white/70 text-sm">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
