import { useCountdown } from '@/hooks/useCountdown'

function FlipDigit({ value, label, textColor, bgColor }) {
  const padded = String(value).padStart(2, '0')

  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-bold shadow-md"
        style={{
          background: bgColor || 'var(--color-charcoal)',
          color: textColor || 'var(--color-gold)',
          fontFamily: 'var(--font-display)',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        }}
      >
        {padded}
      </div>
      <span
        className="text-xs font-medium uppercase tracking-wider"
        style={{ color: textColor ? `${textColor}99` : 'var(--color-warm-gray)', fontFamily: 'var(--font-body)' }}
      >
        {label}
      </span>
    </div>
  )
}

export default function Countdown({ targetDate, digitBg, digitText }) {
  const { days, hours, minutes, seconds, expired } = useCountdown(targetDate)

  if (expired) {
    return (
      <div className="text-center py-4">
        <p className="text-lg font-semibold" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-gold)' }}>
          ¡El gran día ha llegado! 🎉
        </p>
      </div>
    )
  }

  return (
    <div className="flex items-end justify-center gap-3">
      <FlipDigit value={days} label="días" bgColor={digitBg} textColor={digitText} />
      <span className="text-2xl pb-6 font-bold" style={{ color: digitText || 'var(--color-gold)', opacity: 0.5 }}>:</span>
      <FlipDigit value={hours} label="horas" bgColor={digitBg} textColor={digitText} />
      <span className="text-2xl pb-6 font-bold" style={{ color: digitText || 'var(--color-gold)', opacity: 0.5 }}>:</span>
      <FlipDigit value={minutes} label="min" bgColor={digitBg} textColor={digitText} />
      <span className="text-2xl pb-6 font-bold" style={{ color: digitText || 'var(--color-gold)', opacity: 0.5 }}>:</span>
      <FlipDigit value={seconds} label="seg" bgColor={digitBg} textColor={digitText} />
    </div>
  )
}
