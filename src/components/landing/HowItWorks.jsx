import { motion } from 'framer-motion'

const steps = [
  {
    number: '01',
    title: 'Elige tu template',
    description: 'Selecciona el tipo de evento y el diseño que mejor refleje tu personalidad.',
    icon: '🎨',
  },
  {
    number: '02',
    title: 'Personaliza',
    description: 'Agrega tus fotos, detalles del evento, mensaje y toda la información de tu celebración.',
    icon: '✏️',
  },
  {
    number: '03',
    title: 'Comparte',
    description: 'Recibe tu link único y compártelo por WhatsApp, redes o donde quieras.',
    icon: '🔗',
  },
]

export default function HowItWorks() {
  return (
    <section className="px-6 md:px-12 lg:px-16 py-12 md:py-16">
      <div className="text-center mb-10">
        <h2
          className="mb-2"
          style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--color-charcoal)',
            fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
          }}
        >
          ¿Cómo funciona?
        </h2>
        <p style={{ color: 'var(--color-warm-gray)' }}>
          Listo en minutos, lindo para siempre
        </p>
      </div>

      {/* Wave divider */}
      <div className="mb-8">
        <svg viewBox="0 0 400 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-md mx-auto">
          <path d="M0 10 Q100 0 200 10 Q300 20 400 10" stroke="var(--color-gold-light)" strokeWidth="1.5" fill="none"/>
        </svg>
      </div>

      {/* Mobile: vertical stack | Desktop: 3 columns */}
      <div className="flex flex-col md:flex-row md:gap-6 gap-4 max-w-3xl mx-auto">
        {steps.map((step, i) => (
          <motion.div
            key={step.number}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex md:flex-col items-start md:items-center gap-4 p-5 rounded-2xl flex-1"
            style={{
              background: 'var(--color-ivory)',
              border: '1px solid var(--color-gold-light)',
              boxShadow: 'var(--shadow-soft)',
            }}
          >
            <div
              className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-xl"
              style={{ background: 'rgba(200,169,110,0.12)' }}
            >
              {step.icon}
            </div>
            <div className="flex-1 md:text-center">
              <div className="flex items-center gap-2 mb-1 md:justify-center">
                <span className="text-xs font-bold tracking-widest" style={{ color: 'var(--color-gold)' }}>
                  {step.number}
                </span>
                <h3 className="text-sm font-semibold" style={{ color: 'var(--color-charcoal)' }}>
                  {step.title}
                </h3>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-warm-gray)' }}>
                {step.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
