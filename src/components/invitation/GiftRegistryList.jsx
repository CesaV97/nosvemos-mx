import { ExternalLink, CreditCard } from 'lucide-react'

const typeConfig = {
  amazon: { label: 'Amazon', emoji: '📦', color: '#FF9900' },
  liverpool: { label: 'Liverpool', emoji: '🛍️', color: '#E31837' },
  bank_account: { label: 'Transferencia', emoji: '💳', color: 'var(--color-sage)' },
}

export default function GiftRegistryList({ registries = [], textColor }) {
  if (!registries.length) return null

  return (
    <div className="space-y-3">
      {registries.map((registry) => {
        const config = typeConfig[registry.type] || { label: registry.label, emoji: '🎁', color: 'var(--color-gold)' }

        if (registry.type === 'bank_account' && registry.bankDetails) {
          return (
            <div
              key={registry.id}
              className="p-4 rounded-2xl"
              style={{
                background: 'rgba(168,181,160,0.1)',
                border: '1px solid rgba(168,181,160,0.3)',
              }}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">{config.emoji}</span>
                <span className="text-sm font-semibold" style={{ color: textColor || 'var(--color-charcoal)', fontFamily: 'var(--font-body)' }}>
                  {config.label}
                </span>
              </div>
              <div className="space-y-1.5 text-sm" style={{ fontFamily: 'var(--font-body)' }}>
                <p style={{ color: textColor ? `${textColor}99` : 'var(--color-warm-gray)' }}>
                  Banco: <strong style={{ color: textColor || 'var(--color-charcoal)' }}>{registry.bankDetails.bank}</strong>
                </p>
                <p style={{ color: textColor ? `${textColor}99` : 'var(--color-warm-gray)' }}>
                  CLABE: <strong style={{ color: textColor || 'var(--color-charcoal)', fontFamily: 'monospace' }}>{registry.bankDetails.clabe}</strong>
                </p>
                <p style={{ color: textColor ? `${textColor}99` : 'var(--color-warm-gray)' }}>
                  Beneficiario: <strong style={{ color: textColor || 'var(--color-charcoal)' }}>{registry.bankDetails.beneficiary}</strong>
                </p>
              </div>
            </div>
          )
        }

        return (
          <a
            key={registry.id}
            href={registry.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-4 rounded-2xl transition-all active:scale-95"
            style={{
              background: `${config.color}15`,
              border: `1px solid ${config.color}30`,
              textDecoration: 'none',
            }}
          >
            <span className="text-xl">{config.emoji}</span>
            <div className="flex-1">
              <p className="text-sm font-semibold" style={{ color: textColor || 'var(--color-charcoal)', fontFamily: 'var(--font-body)' }}>
                {registry.label || config.label}
              </p>
              <p className="text-xs" style={{ color: textColor ? `${textColor}80` : 'var(--color-warm-gray)' }}>
                Mesa de regalos
              </p>
            </div>
            <ExternalLink size={14} style={{ color: textColor ? `${textColor}60` : 'var(--color-warm-gray)' }} />
          </a>
        )
      })}
    </div>
  )
}
