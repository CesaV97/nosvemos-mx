import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, XCircle, Check } from 'lucide-react'
import WhatsAppButton from './WhatsAppButton'
import { GUEST_TYPES } from '@/lib/constants'
import { getWhatsAppUrl } from '@/lib/utils'

export default function RsvpSection({ event, guest, pkg, onRsvp, accentColor, bgColor }) {
  const [step, setStep] = useState('initial') // 'initial' | 'selecting' | 'confirmed' | 'declined'
  const [checkedNames, setCheckedNames] = useState(
    guest?.names?.reduce((acc, name) => ({ ...acc, [name]: true }), {}) || {}
  )

  const isLight = !pkg?.hasRsvp
  const hasAlreadyRsvpd = guest?.rsvpStatus === 'confirmed' || guest?.rsvpStatus === 'declined'

  const whatsappMsg = `Hola! Confirmo mi asistencia a "${event?.title}" 🎉\n${
    guest?.groupLabel ? `Invitado(s): ${guest.groupLabel}` : ''
  }`

  const handleConfirm = () => {
    if (guest?.groupType === GUEST_TYPES.INDIVIDUAL || guest?.groupType === GUEST_TYPES.COUPLE) {
      // Direct confirm
      onRsvp?.('confirmed', guest?.names || [])
      setStep('confirmed')
    } else {
      // Family — show selection
      setStep('selecting')
    }
  }

  const handleFamilyConfirm = () => {
    const confirmed = Object.entries(checkedNames)
      .filter(([, v]) => v)
      .map(([k]) => k)
    onRsvp?.('confirmed', confirmed)
    setStep('confirmed')
  }

  if (hasAlreadyRsvpd) {
    return (
      <div className="text-center py-4">
        <CheckCircle size={32} style={{ color: 'var(--color-success)', margin: '0 auto 8px' }} />
        <p style={{ fontFamily: 'var(--font-display)', fontSize: 18, color: accentColor || 'var(--color-charcoal)' }}>
          ¡Ya confirmaste tu asistencia!
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <AnimatePresence mode="wait">
        {step === 'initial' && (
          <motion.div
            key="initial"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="space-y-3"
          >
            {!isLight && (
              <>
                <button
                  onClick={handleConfirm}
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl text-sm font-semibold transition-all active:scale-95"
                  style={{
                    background: `linear-gradient(135deg, ${accentColor || 'var(--color-gold)'} 0%, ${accentColor ? accentColor + 'cc' : 'var(--color-gold-dark)'} 100%)`,
                    color: bgColor || 'var(--color-cream)',
                    fontFamily: 'var(--font-body)',
                    boxShadow: 'var(--shadow-soft)',
                  }}
                >
                  <Check size={16} />
                  Confirmar asistencia
                </button>
                <button
                  onClick={() => {
                    onRsvp?.('declined', [])
                    setStep('declined')
                  }}
                  className="w-full py-3 rounded-2xl text-sm font-medium transition-all active:scale-95"
                  style={{
                    background: 'transparent',
                    color: 'var(--color-warm-gray)',
                    border: '1px solid rgba(138,130,121,0.3)',
                    fontFamily: 'var(--font-body)',
                  }}
                >
                  No podré asistir
                </button>
              </>
            )}
            <WhatsAppButton
              phone={event?.whatsappNumber}
              message={whatsappMsg}
              label={isLight ? 'Confirmar por WhatsApp' : 'Confirmar por WhatsApp'}
              style={isLight ? {} : { background: 'rgba(37,211,102,0.12)', color: '#1a9e4f', boxShadow: 'none', border: '1px solid rgba(37,211,102,0.3)' }}
            />
          </motion.div>
        )}

        {step === 'selecting' && guest?.groupType === GUEST_TYPES.FAMILY && (
          <motion.div
            key="selecting"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="space-y-3"
          >
            <p className="text-sm font-medium mb-2" style={{ color: accentColor || 'var(--color-charcoal)', fontFamily: 'var(--font-body)' }}>
              ¿Quiénes asistirán?
            </p>
            {guest?.names?.map((name) => (
              <button
                key={name}
                onClick={() => setCheckedNames((prev) => ({ ...prev, [name]: !prev[name] }))}
                className="w-full flex items-center gap-3 py-3 px-4 rounded-xl transition-all"
                style={{
                  background: checkedNames[name]
                    ? `rgba(${accentColor ? '200,169,110' : '200,169,110'},0.12)`
                    : 'var(--color-ivory)',
                  border: `1px solid ${checkedNames[name] ? (accentColor || 'var(--color-gold)') : 'var(--color-gold-light)'}`,
                }}
              >
                <div
                  className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0"
                  style={{
                    background: checkedNames[name] ? (accentColor || 'var(--color-gold)') : 'transparent',
                    border: `2px solid ${checkedNames[name] ? (accentColor || 'var(--color-gold)') : 'var(--color-gold-light)'}`,
                  }}
                >
                  {checkedNames[name] && <Check size={12} color="white" strokeWidth={3} />}
                </div>
                <span className="text-sm" style={{ color: 'var(--color-charcoal)', fontFamily: 'var(--font-body)' }}>
                  {name}
                </span>
              </button>
            ))}
            <button
              onClick={handleFamilyConfirm}
              disabled={!Object.values(checkedNames).some(Boolean)}
              className="w-full py-4 rounded-2xl text-sm font-semibold mt-2 transition-all active:scale-95 disabled:opacity-50"
              style={{
                background: `linear-gradient(135deg, ${accentColor || 'var(--color-gold)'} 0%, var(--color-gold-dark) 100%)`,
                color: bgColor || 'var(--color-cream)',
                fontFamily: 'var(--font-body)',
              }}
            >
              Confirmar selección
            </button>
          </motion.div>
        )}

        {step === 'confirmed' && (
          <motion.div
            key="confirmed"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-6"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20, delay: 0.1 }}
            >
              <CheckCircle size={48} style={{ color: 'var(--color-success)', margin: '0 auto 12px' }} />
            </motion.div>
            <h3
              className="text-xl mb-2"
              style={{ fontFamily: 'var(--font-display)', color: accentColor || 'var(--color-charcoal)' }}
            >
              ¡Confirmado!
            </h3>
            <p className="text-sm" style={{ color: 'var(--color-warm-gray)' }}>
              ¡Nos vemos pronto! 🎉
            </p>
          </motion.div>
        )}

        {step === 'declined' && (
          <motion.div
            key="declined"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-6"
          >
            <XCircle size={48} style={{ color: 'var(--color-warm-gray)', margin: '0 auto 12px' }} />
            <p className="text-sm" style={{ color: 'var(--color-warm-gray)' }}>
              Lo sentimos, ¡esperamos verte en otra ocasión!
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
