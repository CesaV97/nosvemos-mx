import { motion } from 'framer-motion'

export default function ItineraryTimeline({ items = [], accentColor, textColor }) {
  if (!items.length) return null

  return (
    <div className="relative pl-6">
      {/* Vertical line */}
      <div
        className="absolute left-2.5 top-2 bottom-2 w-0.5"
        style={{ background: `linear-gradient(to bottom, ${accentColor || 'var(--color-gold)'}, transparent)` }}
      />

      <div className="space-y-5">
        {items.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            className="relative flex gap-3"
          >
            {/* Dot */}
            <div
              className="absolute -left-6 top-1.5 w-3 h-3 rounded-full border-2 flex-shrink-0"
              style={{
                background: accentColor || 'var(--color-gold)',
                borderColor: textColor ? 'transparent' : 'var(--color-cream)',
                boxShadow: `0 0 0 3px ${(accentColor || 'var(--color-gold)') + '30'}`,
              }}
            />

            <div className="flex-1">
              <div className="flex items-baseline justify-between gap-2 mb-0.5">
                <h4
                  className="text-sm font-semibold"
                  style={{ color: textColor || 'var(--color-charcoal)', fontFamily: 'var(--font-body)' }}
                >
                  {item.label}
                </h4>
                <span
                  className="text-xs whitespace-nowrap"
                  style={{ color: accentColor || 'var(--color-gold)', fontFamily: 'var(--font-accent)', fontStyle: 'italic' }}
                >
                  {item.timeFrom}{item.timeTo ? ` – ${item.timeTo}` : ''}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
