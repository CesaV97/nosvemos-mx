import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useFormStore } from '@/store/useAppStore'
import { EVENT_TYPES } from '@/lib/constants'

const eventTypes = [
  {
    id: EVENT_TYPES.BODA,
    label: 'Boda',
    emoji: '💍',
    description: 'Celebra el amor más grande con una invitación que emocione',
    accent: '#C8A96E',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop',
  },
  {
    id: EVENT_TYPES.QUINCE,
    label: 'Quinceaños',
    emoji: '👑',
    description: 'El día más especial de su vida merece la invitación perfecta',
    accent: '#D4A0A0',
    image: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=600&h=400&fit=crop',
  },
  {
    id: EVENT_TYPES.CUMPLE,
    label: 'Cumpleaños / Evento',
    emoji: '🎉',
    description: 'Para fiestas, eventos corporativos y toda celebración especial',
    accent: '#A8B5A0',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&h=400&fit=crop',
  },
]

export default function EventTypeSelector() {
  const navigate = useNavigate()
  const setEventType = useFormStore((s) => s.setEventType)

  const handleSelect = (id) => {
    setEventType(id)
    navigate(`/catalogo/${id}`)
  }

  return (
    <section className="px-6 md:px-10 pt-6 pb-10">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h1
          className="mb-2"
          style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--color-charcoal)',
            fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
          }}
        >
          ¿Qué celebramos?
        </h1>
        <p style={{ color: 'var(--color-warm-gray)' }}>
          Elige el tipo de evento para ver los templates disponibles
        </p>
      </motion.div>

      {/* Mobile: vertical | Desktop: 3 columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {eventTypes.map((type, i) => (
          <motion.button
            key={type.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => handleSelect(type.id)}
            className="text-left rounded-3xl overflow-hidden transition-all active:scale-98 hover:shadow-lg"
            style={{
              background: 'var(--color-ivory)',
              border: '1px solid var(--color-gold-light)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            {/* Image */}
            <div className="relative h-40 md:h-48 overflow-hidden">
              <img
                src={type.image}
                alt={type.label}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to bottom, transparent 40%, rgba(250,247,242,0.97) 100%)' }}
              />
              <span className="absolute top-3 left-3 text-2xl">{type.emoji}</span>
            </div>

            {/* Content */}
            <div className="px-5 pb-5 pt-1">
              <h3
                className="text-xl font-semibold mb-1"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--color-charcoal)' }}
              >
                {type.label}
              </h3>
              <p className="text-sm mb-3" style={{ color: 'var(--color-warm-gray)' }}>
                {type.description}
              </p>
              <span
                className="text-xs font-semibold"
                style={{ color: type.accent }}
              >
                Ver templates →
              </span>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  )
}
