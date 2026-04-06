import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useFormStore } from '@/store/useAppStore'
import { PACKAGE_DATA } from '@/lib/constants'

// Placeholder form steps
function BasicInfoStep({ onNext }) {
  return (
    <div className="space-y-5">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--color-gold)' }}>
          Título del evento
        </label>
        <input
          type="text"
          placeholder="Ej: Ana & Carlos"
          className="w-full px-4 py-3.5 rounded-2xl text-sm outline-none transition-all"
          style={{
            background: 'var(--color-ivory)',
            border: '1px solid var(--color-gold-light)',
            color: 'var(--color-charcoal)',
            fontFamily: 'var(--font-body)',
          }}
        />
      </div>
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--color-gold)' }}>
          Fecha del evento
        </label>
        <input
          type="datetime-local"
          className="w-full px-4 py-3.5 rounded-2xl text-sm outline-none transition-all"
          style={{
            background: 'var(--color-ivory)',
            border: '1px solid var(--color-gold-light)',
            color: 'var(--color-charcoal)',
            fontFamily: 'var(--font-body)',
          }}
        />
      </div>
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--color-gold)' }}>
          Mensaje para tus invitados
        </label>
        <textarea
          rows={4}
          placeholder="Escribe un mensaje especial..."
          className="w-full px-4 py-3.5 rounded-2xl text-sm outline-none resize-none transition-all"
          style={{
            background: 'var(--color-ivory)',
            border: '1px solid var(--color-gold-light)',
            color: 'var(--color-charcoal)',
            fontFamily: 'var(--font-accent)',
            fontStyle: 'italic',
          }}
        />
      </div>
    </div>
  )
}

const steps = [
  { id: 'info', label: 'Información', component: BasicInfoStep },
  { id: 'location', label: 'Lugar' },
  { id: 'photos', label: 'Fotos' },
  { id: 'review', label: 'Revisar' },
]

export default function CreateEventPage() {
  const { templateId } = useParams()
  const navigate = useNavigate()
  const { currentStep, setStep, selectedPackageId } = useFormStore()

  const pkg = PACKAGE_DATA[selectedPackageId] || PACKAGE_DATA['pass']
  const totalSteps = steps.length

  return (
    <div className="px-6 pt-4 pb-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 mb-4 text-sm"
          style={{ color: 'var(--color-warm-gray)', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
        >
          <ArrowLeft size={16} />
          Volver
        </button>
        <h1
          className="text-2xl mb-1"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--color-charcoal)' }}
        >
          Personaliza tu invitación
        </h1>
        <p className="text-sm" style={{ color: 'var(--color-warm-gray)' }}>
          Paquete <strong style={{ color: 'var(--color-gold-dark)' }}>{pkg.name}</strong> · {steps[currentStep]?.label}
        </p>
      </motion.div>

      {/* Progress bar */}
      <div className="mb-6">
        <div className="flex gap-1">
          {steps.map((s, i) => (
            <div
              key={s.id}
              className="flex-1 h-1 rounded-full transition-all"
              style={{
                background: i <= currentStep
                  ? 'var(--color-gold)'
                  : 'var(--color-gold-light)',
              }}
            />
          ))}
        </div>
        <p className="text-xs mt-2" style={{ color: 'var(--color-warm-gray)' }}>
          Paso {currentStep + 1} de {totalSteps}
        </p>
      </div>

      {/* Step content */}
      <motion.div
        key={currentStep}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.3 }}
        className="mb-8"
      >
        <BasicInfoStep />
      </motion.div>

      {/* Navigation */}
      <div className="flex gap-3">
        {currentStep > 0 && (
          <button
            onClick={() => setStep(currentStep - 1)}
            className="flex-1 py-4 rounded-2xl text-sm font-semibold transition-all active:scale-95"
            style={{
              background: 'transparent',
              color: 'var(--color-charcoal)',
              border: '1.5px solid var(--color-gold-light)',
              fontFamily: 'var(--font-body)',
            }}
          >
            Anterior
          </button>
        )}
        <button
          onClick={() => {
            if (currentStep < totalSteps - 1) {
              setStep(currentStep + 1)
            } else {
              navigate(`/preview/mock-event-1`)
            }
          }}
          className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl text-sm font-semibold transition-all active:scale-95"
          style={{
            background: 'linear-gradient(135deg, var(--color-gold) 0%, var(--color-gold-dark) 100%)',
            color: 'var(--color-cream)',
            fontFamily: 'var(--font-body)',
            boxShadow: 'var(--shadow-soft)',
          }}
        >
          {currentStep < totalSteps - 1 ? 'Continuar' : 'Ver preview'}
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  )
}
