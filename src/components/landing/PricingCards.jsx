import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Check, Star } from 'lucide-react'
import { PACKAGE_DATA, PACKAGES } from '@/lib/constants'
import { formatCurrency } from '@/lib/utils'

export default function PricingCards() {
  const navigate = useNavigate()

  const packages = [
    PACKAGE_DATA[PACKAGES.LIGHT],
    PACKAGE_DATA[PACKAGES.PASS],
    PACKAGE_DATA[PACKAGES.PASS_PLUS],
  ]

  return (
    <section className="px-6 md:px-12 lg:px-16 py-12 md:py-16">
      <div className="text-center mb-10">
        <h2
          className="mb-2"
          style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--color-charcoal)',
            fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
          }}
        >
          Elige tu paquete
        </h2>
        <p style={{ color: 'var(--color-warm-gray)' }}>
          Desde lo esencial hasta lo espectacular
        </p>
      </div>

      {/* Mobile: vertical stack | Desktop: 3 columns */}
      <div className="flex flex-col md:flex-row md:items-stretch gap-5 max-w-4xl mx-auto">
        {packages.map((pkg, i) => {
          const isPopular = pkg.id === PACKAGES.PASS

          return (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="relative rounded-3xl p-6 overflow-hidden flex flex-col flex-1"
              style={{
                background: isPopular
                  ? 'linear-gradient(145deg, var(--color-charcoal), #3d3d3d)'
                  : 'var(--color-ivory)',
                border: isPopular
                  ? '1px solid rgba(200,169,110,0.4)'
                  : '1px solid var(--color-gold-light)',
                boxShadow: isPopular ? 'var(--shadow-elevated)' : 'var(--shadow-card)',
                transform: isPopular ? 'scale(1.03)' : 'scale(1)',
              }}
            >
              {isPopular && (
                <div
                  className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold"
                  style={{ background: 'var(--color-gold)', color: 'var(--color-cream)' }}
                >
                  <Star size={10} fill="currentColor" />
                  Popular
                </div>
              )}

              {isPopular && (
                <div
                  className="absolute top-0 right-0 w-32 h-32 opacity-10 pointer-events-none"
                  style={{ background: 'radial-gradient(circle at 100% 0, var(--color-gold) 0%, transparent 60%)' }}
                />
              )}

              <div className="mb-5">
                <h3
                  className="text-xl font-semibold mb-2"
                  style={{
                    fontFamily: 'var(--font-display)',
                    color: isPopular ? '#FAF7F2' : 'var(--color-charcoal)',
                  }}
                >
                  {pkg.name}
                </h3>
                <div className="flex items-baseline gap-1">
                  <span
                    className="text-3xl font-bold"
                    style={{
                      fontFamily: 'var(--font-display)',
                      color: isPopular ? 'var(--color-gold)' : 'var(--color-charcoal)',
                    }}
                  >
                    {formatCurrency(pkg.price)}
                  </span>
                  <span className="text-sm" style={{ color: isPopular ? 'rgba(250,247,242,0.5)' : 'var(--color-warm-gray)' }}>
                    MXN
                  </span>
                </div>
              </div>

              <ul className="space-y-2.5 mb-6 flex-1">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <Check
                      size={14}
                      className="flex-shrink-0 mt-0.5"
                      style={{ color: isPopular ? 'var(--color-gold)' : 'var(--color-sage)' }}
                    />
                    <span style={{ color: isPopular ? 'rgba(250,247,242,0.85)' : 'var(--color-charcoal)' }}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => navigate('/evento')}
                className="w-full py-3.5 rounded-2xl text-sm font-semibold transition-all active:scale-95 mt-auto"
                style={{
                  background: isPopular
                    ? 'linear-gradient(135deg, var(--color-gold) 0%, var(--color-gold-dark) 100%)'
                    : 'transparent',
                  color: isPopular ? 'var(--color-cream)' : 'var(--color-charcoal)',
                  border: isPopular ? 'none' : '1.5px solid var(--color-gold-light)',
                  fontFamily: 'var(--font-body)',
                }}
              >
                Comenzar con {pkg.name}
              </button>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
