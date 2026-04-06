import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Plus, Calendar, Users, ExternalLink } from 'lucide-react'
import { mockDashboardEvents } from '@/lib/mockData'
import { formatDate, formatCurrency } from '@/lib/utils'
import { PACKAGE_DATA, RSVP_STATUS } from '@/lib/constants'

const statusConfig = {
  active: { label: 'Activa', bg: 'rgba(122,158,126,0.12)', color: 'var(--color-success)' },
  pending_payment: { label: 'Pago pendiente', bg: 'rgba(212,169,68,0.12)', color: 'var(--color-warning)' },
  draft: { label: 'Borrador', bg: 'rgba(138,130,121,0.12)', color: 'var(--color-warm-gray)' },
  expired: { label: 'Expirada', bg: 'rgba(196,91,91,0.12)', color: 'var(--color-error)' },
}

const eventTypeEmoji = {
  boda: '💍',
  quince: '👑',
  cumple_evento: '🎉',
}

export default function DashboardPage() {
  const navigate = useNavigate()
  const events = mockDashboardEvents

  return (
    <div className="px-6 md:px-10 pt-6 pb-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-6"
      >
        <div>
          <h1
            className="text-3xl"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--color-charcoal)' }}
          >
            Mis eventos
          </h1>
          <p className="text-sm" style={{ color: 'var(--color-warm-gray)' }}>
            {events.length} invitación{events.length !== 1 ? 'es' : ''} creada{events.length !== 1 ? 's' : ''}
          </p>
        </div>
        <button
          onClick={() => navigate('/evento')}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-sm font-semibold transition-all active:scale-95"
          style={{
            background: 'linear-gradient(135deg, var(--color-gold) 0%, var(--color-gold-dark) 100%)',
            color: 'var(--color-cream)',
            fontFamily: 'var(--font-body)',
            boxShadow: 'var(--shadow-soft)',
          }}
        >
          <Plus size={15} />
          Nueva
        </button>
      </motion.div>

      {/* Stats row — desktop only */}
      <div className="hidden md:grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Invitaciones activas', value: events.filter(e => e.status === 'active').length, icon: '✉️' },
          { label: 'Total invitados', value: events.reduce((s, e) => s + e.guestCount, 0), icon: '👥' },
          { label: 'Confirmaciones', value: events.reduce((s, e) => s + e.confirmedCount, 0), icon: '✅' },
        ].map(({ label, value, icon }) => (
          <div
            key={label}
            className="p-5 rounded-2xl flex items-center gap-4"
            style={{ background: 'var(--color-ivory)', border: '1px solid var(--color-gold-light)' }}
          >
            <span className="text-2xl">{icon}</span>
            <div>
              <p className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-charcoal)' }}>{value}</p>
              <p className="text-xs" style={{ color: 'var(--color-warm-gray)' }}>{label}</p>
            </div>
          </div>
        ))}
      </div>

      {events.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <p className="text-4xl mb-4">💌</p>
          <h2
            className="text-xl mb-2"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--color-charcoal)' }}
          >
            Aún no tienes invitaciones
          </h2>
          <p className="text-sm mb-6" style={{ color: 'var(--color-warm-gray)' }}>
            Crea tu primera invitación digital
          </p>
          <button
            onClick={() => navigate('/evento')}
            className="px-6 py-3 rounded-2xl text-sm font-semibold"
            style={{
              background: 'linear-gradient(135deg, var(--color-gold) 0%, var(--color-gold-dark) 100%)',
              color: 'var(--color-cream)',
            }}
          >
            Crear invitación
          </button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {events.map((event, i) => {
            const status = statusConfig[event.status] || statusConfig.draft
            const pkg = PACKAGE_DATA[event.packageId]
            const confirmPercent = event.guestCount > 0
              ? Math.round((event.confirmedCount / event.guestCount) * 100)
              : 0

            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="rounded-3xl overflow-hidden"
                style={{
                  background: 'var(--color-ivory)',
                  border: '1px solid var(--color-gold-light)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                {/* Card header */}
                <div
                  className="px-5 pt-5 pb-3 flex items-start justify-between gap-3"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{eventTypeEmoji[event.eventType] || '🎉'}</span>
                    <div>
                      <h3
                        className="text-lg font-semibold leading-tight"
                        style={{ fontFamily: 'var(--font-display)', color: 'var(--color-charcoal)' }}
                      >
                        {event.title}
                      </h3>
                      <div className="flex items-center gap-1 mt-0.5">
                        <Calendar size={11} style={{ color: 'var(--color-warm-gray)' }} />
                        <span className="text-xs" style={{ color: 'var(--color-warm-gray)' }}>
                          {formatDate(event.eventDate)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <span
                    className="flex-shrink-0 px-2.5 py-1 rounded-full text-xs font-medium"
                    style={{ background: status.bg, color: status.color }}
                  >
                    {status.label}
                  </span>
                </div>

                {/* Package badge */}
                {pkg && (
                  <div className="px-5 pb-3 flex items-center gap-2">
                    <span
                      className="text-xs font-semibold px-2.5 py-1 rounded-full"
                      style={{
                        background: `${pkg.color}20`,
                        color: pkg.color,
                      }}
                    >
                      Paquete {pkg.name}
                    </span>
                    <span className="text-xs" style={{ color: 'var(--color-warm-gray)' }}>
                      {formatCurrency(pkg.price)}
                    </span>
                  </div>
                )}

                {/* Guest progress — only for events with guests */}
                {event.guestCount > 0 && (
                  <div className="px-5 pb-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-1">
                        <Users size={12} style={{ color: 'var(--color-warm-gray)' }} />
                        <span className="text-xs" style={{ color: 'var(--color-warm-gray)' }}>
                          {event.confirmedCount} / {event.guestCount} confirmados
                        </span>
                      </div>
                      <span className="text-xs font-semibold" style={{ color: 'var(--color-gold-dark)' }}>
                        {confirmPercent}%
                      </span>
                    </div>
                    <div
                      className="h-1.5 rounded-full overflow-hidden"
                      style={{ background: 'var(--color-gold-light)' }}
                    >
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${confirmPercent}%`,
                          background: 'linear-gradient(to right, var(--color-gold), var(--color-gold-dark))',
                        }}
                      />
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div
                  className="flex border-t"
                  style={{ borderColor: 'var(--color-gold-light)' }}
                >
                  <button
                    onClick={() => navigate(`/dashboard/evento/${event.id}`)}
                    className="flex-1 py-3 text-xs font-semibold transition-all"
                    style={{ color: 'var(--color-gold-dark)', fontFamily: 'var(--font-body)' }}
                  >
                    Gestionar
                  </button>
                  <div className="w-px" style={{ background: 'var(--color-gold-light)' }} />
                  <a
                    href={`/e/${event.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 text-xs font-semibold flex items-center justify-center gap-1 transition-all"
                    style={{ color: 'var(--color-warm-gray)', textDecoration: 'none', fontFamily: 'var(--font-body)' }}
                  >
                    <ExternalLink size={12} />
                    Ver invitación
                  </a>
                </div>
              </motion.div>
            )
          })}
        </div>
      )}
    </div>
  )
}
