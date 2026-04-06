export default function DressCodeDisplay({ dresscodeType, colors = [], textColor }) {
  if (!dresscodeType && !colors.length) return null

  return (
    <div className="flex flex-col gap-3">
      {dresscodeType && (
        <div className="flex items-center gap-3">
          <span className="text-lg">👗</span>
          <div>
            <p className="text-xs uppercase tracking-wider mb-0.5" style={{ color: textColor ? `${textColor}80` : 'var(--color-warm-gray)' }}>
              Dresscode
            </p>
            <p className="text-sm font-semibold capitalize" style={{ color: textColor || 'var(--color-charcoal)', fontFamily: 'var(--font-body)' }}>
              {dresscodeType.replace('_', ' ')}
            </p>
          </div>
        </div>
      )}

      {colors.length > 0 && (
        <div>
          <p className="text-xs uppercase tracking-wider mb-2" style={{ color: textColor ? `${textColor}80` : 'var(--color-warm-gray)' }}>
            Paleta de colores
          </p>
          <div className="flex gap-2 flex-wrap">
            {colors.map((color, i) => (
              <div
                key={i}
                className="w-9 h-9 rounded-full border-2 shadow-md"
                style={{
                  background: color,
                  borderColor: textColor ? `${textColor}30` : 'var(--color-ivory)',
                  boxShadow: `0 2px 8px ${color}40`,
                }}
                title={color}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
