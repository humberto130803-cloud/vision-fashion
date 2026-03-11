import { motion } from 'framer-motion'
import { FiMapPin, FiPhone, FiMessageCircle } from 'react-icons/fi'
import { siteConfig } from '../siteConfig'

const links = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full bg-[#D4A017] flex items-center justify-center">
                <span className="font-heading text-black text-lg">VF</span>
              </div>
              <div>
                <div className="font-heading text-white text-2xl tracking-widest leading-none">VISION</div>
                <div className="font-heading text-[#D4A017] text-xs tracking-[0.35em] leading-none">FASHION</div>
              </div>
            </div>
            <p className="font-body text-white/40 text-sm leading-relaxed">
              Tu óptica de confianza en San Miguelito. Precios accesibles, trato personalizado y atención de emergencias ópticas.
            </p>
          </motion.div>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="font-sub font-semibold text-white text-sm tracking-widest uppercase mb-5">Menú</h3>
            <ul className="space-y-3">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="font-body text-white/40 text-sm hover:text-[#D4A017] transition-colors duration-200"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="font-sub font-semibold text-white text-sm tracking-widest uppercase mb-5">Contacto</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FiMapPin size={16} className="text-[#D4A017] mt-0.5 flex-shrink-0" />
                <span className="font-body text-white/40 text-sm">{siteConfig.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone size={16} className="text-[#D4A017] flex-shrink-0" />
                <a href={`tel:507${siteConfig.phone.replace('-', '')}`} className="font-body text-white/40 text-sm hover:text-[#D4A017] transition-colors">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FiMessageCircle size={16} className="text-[#D4A017] flex-shrink-0" />
                <a
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-white/40 text-sm hover:text-[#D4A017] transition-colors"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-white/20 text-xs">
            © {new Date().getFullYear()} Vision Fashion. Todos los derechos reservados.
          </p>
          <p className="font-body text-white/20 text-xs">
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D4A017]/60 hover:text-[#D4A017] transition-colors"
            >
              Axiom Software &amp; AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
