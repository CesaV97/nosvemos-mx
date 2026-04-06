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
    gradient: 'linear-gradient(135deg, #FDF6EC 0%, #F5ECD7 100%)',
    accent: '#C8A96E',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop',
  },
  {
    id: EVENT_TYPES.QUINCE,
    label: 'Quinceaños',
    emoji: '👑',
    description: 'El día más especial de su vida merece la invitación perfecta',
    gradient: 'linear-gradient(135deg, #FDF6EC 0%, #F5E8F5 100%)',
    accent: '#D4A0A0',
    image: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=400&h=300&fit=crop',
  },
  {
    id: EVENT_TYPES.CUMPLE,
    label: 'Cumpleaños / Evento',
    emoji: '🎉',
    description: 'Para fiestas, eventos corporativos y toda celebración especial',
    gradient: 'linear-gradient(135deg, #FDF6EC 0%, #EDF5EC 100%)',
    accent: '#A8B5A0',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400&h=300&fit=crop',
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
    <section className="px-6 pt-4 pb-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-6"
      >
        <h1
          className="text-3xl mb-2"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--color-charcoal)' }}
        >
          ¿Qué celebramos?
        </h1>
        <p className="text-sm" style={{ color: 'var(--color-warm-gray)' }}>
          Elige el tipo de evento para ver los templates
        </p>
      </motion.div>

      <div className="space-y-4">
        {eventTypes.map((type, i) => (
          <motion.button
            key={type.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => handleSelect(type.id)}
            className="w-full text-left rounded-3xl overflow-hidden transition-all active:scale-98"
            style={{
              background: type.gradient,
              border: '1px solid var(--color-gold-light)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            {/* Image header */}
            <div className="relative h-32 overflow-hidden">
              <img
                src={type.image}
                alt={type.label}
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to bottom, transparent 30%, rgba(253,246,236,0.95) 100%)' }}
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
              <p className="text-sm" style={{ color: 'var(--color-warm-gray)' }}>
                {type.description}
              </p>
              <div
                className="inline-flex items-center gap-1 mt-3 text-xs font-semibold"
                style={{ color: type.accent }}
              >
                Ver templates →
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  )
}
