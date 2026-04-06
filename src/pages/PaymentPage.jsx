import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CreditCard, MessageCircle, Shield, ArrowLeft } from 'lucide-react'
import { mockEvent, mockPackage } from '@/lib/mockData'
import { PACKAGE_DATA } from '@/lib/constants'
import { formatCurrency, getWhatsAppUrl } from '@/lib/utils'

export default function PaymentPage() {
  const { eventId } = useParams()
  const navigate = useNavigate()
  const [selected, setSelected] = useState(null)

  const event = mockEvent
  const pkg = mockPackage
  const pkgData = PACKAGE_DATA[pkg.name] || PACKAGE_DATA['pass_plus']

  const whatsappMsg = `Hola! Me interesa crear una invitación digital.\n\n📋 Detalles:\n• Evento: ${event.title}\n• Paquete: ${pkg.displayName}\n• Monto: ${formatCurrency(pkgData.price)} MXN\n\n¿Cuál es la cuenta para la transferencia?`

  const handleWhatsApp = () => {
    window.open(getWhatsAppUrl('5512345678', whatsappMsg), '_blank')
    setTimeout(() => navigate(`/exito/${eventId}`), 1500)
  }

  return (
    <div className="px-6 pt-4 pb-8">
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
          className="text-3xl mb-1"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--color-charcoal)' }}
        >
          Finalizar pedido
        </h1>
        <p className="text-sm" style={{ color: 'var(--color-warm-gray)' }}>
          Elige tu método de pago preferido
        </p>
      </motion.div>

      {/* Order summary */}
      <div
        className="p-5 rounded-3xl mb-6"
        style={{
          background: 'var(--color-ivory)',
          border: '1px solid var(--color-gold-light)',
        }}
      >
        <h2 className="text-xs uppercase tracking-widest mb-3" style={{ color: 'var(--color-gold)' }}>
          Resumen
        </h2>
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm" style={{ color: 'var(--color-charcoal)' }}>
            {event.title}
          </span>
          <span className="text-sm font-semibold" style={{ color: 'var(--color-charcoal)' }}>
            {pkg.displayName}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm" style={{ color: 'var(--color-warm-gray)' }}>Total</span>
          <span
            className="text-2xl font-bold"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--color-charcoal)' }}
          >
            {formatCurrency(pkgData.price)}
          </span>
        </div>
      </div>

      {/* Payment options */}
      <div className="space-y-3 mb-6">
        {/* WhatsApp payment */}
        <button
          onClick={() => setSelected('whatsapp')}
          className="w-full p-5 rounded-3xl text-left transition-all"
          style={{
            background: selected === 'whatsapp' ? 'rgba(37,211,102,0.08)' : 'var(--color-ivory)',
            border: `2px solid ${selected === 'whatsapp' ? '#25D366' : 'var(--color-gold-light)'}`,
          }}
        >
          <div className="flex items-start gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(37,211,102,0.12)' }}
            >
              <MessageCircle size={18} color="#25D366" />
            </div>
            <div>
              <p className="text-sm font-semibold mb-0.5" style={{ color: 'var(--color-charcoal)' }}>
                Pagar por transferencia
              </p>
              <p className="text-xs" style={{ color: 'var(--color-warm-gray)' }}>
                Te enviaremos los datos de cuenta por WhatsApp. Trato personalizado y rápido.
              </p>
            </div>
          </div>
        </button>

        {/* Card payment (coming soon) */}
        <button
          onClick={() => setSelected('card')}
          className="w-full p-5 rounded-3xl text-left transition-all opacity-60"
          disabled
          style={{
            background: 'var(--color-ivory)',
            border: '2px solid var(--color-gold-light)',
          }}
        >
          <div className="flex items-start gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(200,169,110,0.08)' }}
            >
              <CreditCard size={18} style={{ color: 'var(--color-gold)' }} />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <p className="text-sm font-semibold" style={{ color: 'var(--color-charcoal)' }}>
                  Tarjeta / Mercado Pago
                </p>
                <span
                  className="text-xs px-2 py-0.5 rounded-full"
                  style={{ background: 'rgba(200,169,110,0.12)', color: 'var(--color-gold-dark)' }}
                >
                  Próximamente
                </span>
              </div>
              <p className="text-xs" style={{ color: 'var(--color-warm-gray)' }}>
                Pago seguro con tarjeta o Mercado Pago.
              </p>
            </div>
          </div>
        </button>
      </div>

      {/* Security note */}
      <div className="flex items-center gap-2 mb-6">
        <Shield size={13} style={{ color: 'var(--color-sage)' }} />
        <p className="text-xs" style={{ color: 'var(--color-warm-gray)' }}>
          Tu información está protegida y segura
        </p>
      </div>

      {/* CTA */}
      {selected === 'whatsapp' && (
        <motion.button
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={handleWhatsApp}
          className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl text-sm font-semibold transition-all active:scale-95"
          style={{
            background: '#25D366',
            color: 'white',
            fontFamily: 'var(--font-body)',
            boxShadow: '0 4px 16px rgba(37,211,102,0.3)',
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          Pagar por WhatsApp
        </motion.button>
      )}
    </div>
  )
}
