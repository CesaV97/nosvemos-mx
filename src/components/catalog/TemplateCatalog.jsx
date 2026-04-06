import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate, useParams } from 'react-router-dom'
import { useFormStore } from '@/store/useAppStore'
import { TEMPLATES, EVENT_TYPES, EVENT_TYPE_LABELS, PACKAGE_DATA, PACKAGES } from '@/lib/constants'
import { formatCurrency } from '@/lib/utils'

const templateImages = {
  boda_elegancia_clasica: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=400&h=520&fit=crop',
  boda_moderno_luxury: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=400&h=520&fit=crop',
  boda_colorido_vibrante: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&h=520&fit=crop',
  boda_vintage: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=400&h=520&fit=crop',
  boda_minimalista: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=400&h=520&fit=crop',
  boda_complejo: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=520&fit=crop',
  quince_princesa_glamour: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=400&h=520&fit=crop',
  quince_teen_moderno: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400&h=520&fit=crop',
  quince_apple_style: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=520&fit=crop',
  quince_vintage: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=400&h=520&fit=crop',
  quince_complejo: 'https://images.unsplash.com/photo-1525268323446-0505b6fe7778?w=400&h=520&fit=crop',
  cumple_fiesta_colorida: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=520&fit=crop',
  cumple_minimalista_profesional: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=400&h=520&fit=crop',
  cumple_apple_style: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=400&h=520&fit=crop',
  cumple_complejo: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=400&h=520&fit=crop',
}

function getTypeKey(eventType) {
  if (eventType === EVENT_TYPES.BODA || eventType === 'boda') return 'BODA'
  if (eventType === EVENT_TYPES.QUINCE || eventType === 'quince') return 'QUINCE'
  return 'CUMPLE'
}

export default function TemplateCatalog() {
  const navigate = useNavigate()
  const { eventType } = useParams()
  const { setTemplate, setPackage } = useFormStore()
  const [selectedPkg, setSelectedPkg] = useState(PACKAGES.PASS)

  const typeKey = getTypeKey(eventType)
  const templates = TEMPLATES[typeKey] || TEMPLATES.BODA
  const eventLabel = EVENT_TYPE_LABELS[eventType] || 'Boda'

  const packages = [
    { id: PACKAGES.LIGHT, label: 'Light', price: PACKAGE_DATA[PACKAGES.LIGHT].price },
    { id: PACKAGES.PASS, label: 'Pass', price: PACKAGE_DATA[PACKAGES.PASS].price },
    { id: PACKAGES.PASS_PLUS, label: 'Pass Plus', price: PACKAGE_DATA[PACKAGES.PASS_PLUS].price },
  ]

  const handleSelectTemplate = (template) => {
    setTemplate(template.id)
    setPackage(selectedPkg)
    navigate(`/crear/${template.id}`)
  }

  return (
    <div className="px-6 md:px-10 pt-6 pb-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-6"
      >
        <h1
          className="mb-1"
          style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--color-charcoal)',
            fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
          }}
        >
          {eventLabel}
        </h1>
        <p style={{ color: 'var(--color-warm-gray)' }}>
          Elige el diseño y paquete que más te guste
        </p>
      </motion.div>

      {/* Package filter */}
      <div className="mb-7">
        <div
          className="inline-flex gap-2 p-1 rounded-2xl"
          style={{ background: 'var(--color-ivory)', border: '1px solid var(--color-gold-light)' }}
        >
          {packages.map((pkg) => (
            <button
              key={pkg.id}
              onClick={() => setSelectedPkg(pkg.id)}
              className="px-5 py-2 rounded-xl text-sm font-semibold transition-all"
              style={{
                background: selectedPkg === pkg.id
                  ? 'linear-gradient(135deg, var(--color-gold) 0%, var(--color-gold-dark) 100%)'
                  : 'transparent',
                color: selectedPkg === pkg.id ? 'var(--color-cream)' : 'var(--color-warm-gray)',
                fontFamily: 'var(--font-body)',
              }}
            >
              {pkg.label}
              <span className="ml-1 opacity-70 text-xs">· {formatCurrency(pkg.price)}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Templates grid — 2 cols mobile, 3 cols md, 4 cols lg */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
        {templates.map((template, i) => (
          <motion.button
            key={template.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            onClick={() => handleSelectTemplate(template)}
            className="text-left rounded-2xl overflow-hidden transition-all active:scale-95 hover:shadow-lg group"
            style={{
              border: '1px solid var(--color-gold-light)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            {/* Preview image */}
            <div className="relative aspect-[3/4] overflow-hidden">
              <img
                src={templateImages[template.id]}
                alt={template.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                style={{ background: 'rgba(44,44,44,0.45)' }}
              >
                <span
                  className="px-4 py-2 rounded-full text-xs font-semibold"
                  style={{ background: 'var(--color-gold)', color: 'var(--color-cream)' }}
                >
                  Seleccionar
                </span>
              </div>
            </div>

            {/* Info */}
            <div className="p-3" style={{ background: 'var(--color-ivory)' }}>
              <p
                className="text-xs font-semibold leading-tight mb-0.5"
                style={{ color: 'var(--color-charcoal)', fontFamily: 'var(--font-body)' }}
              >
                {template.name}
              </p>
              <p className="text-xs leading-snug hidden md:block" style={{ color: 'var(--color-warm-gray)' }}>
                {template.description}
              </p>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  )
}
