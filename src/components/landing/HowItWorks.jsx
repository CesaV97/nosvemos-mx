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
    <section className="px-6 py-12">
      <div className="text-center mb-8">
        <h2
          className="text-3xl mb-2"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--color-charcoal)' }}
        >
          ¿Cómo funciona?
        </h2>
        <p className="text-sm" style={{ color: 'var(--color-warm-gray)' }}>
          Listo en minutos, lindo para siempre
        </p>
      </div>

      {/* Wave divider top */}
      <div className="mb-6">
        <svg viewBox="0 0 400 30" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 15 Q100 0 200 15 Q300 30 400 15" stroke="var(--color-gold-light)" strokeWidth="1.5" fill="none"/>
        </svg>
      </div>

      <div className="space-y-4">
        {steps.map((step, i) => (
          <motion.div
            key={step.number}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-start gap-4 p-4 rounded-2xl"
            style={{
              background: 'var(--color-ivory)',
              border: '1px solid var(--color-gold-light)',
              boxShadow: 'var(--shadow-soft)',
            }}
          >
            <div
              className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-lg"
              style={{ background: 'rgba(200,169,110,0.12)' }}
            >
              {step.icon}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="text-xs font-semibold tracking-widest"
                  style={{ color: 'var(--color-gold)', fontFamily: 'var(--font-body)' }}
                >
                  {step.number}
                </span>
                <h3
                  className="text-base font-semibold"
                  style={{ color: 'var(--color-charcoal)', fontFamily: 'var(--font-body)' }}
                >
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
