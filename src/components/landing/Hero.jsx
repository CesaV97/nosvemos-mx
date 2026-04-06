import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'

const floatingVariants = {
  animate: {
    y: [0, -8, 0],
    transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
  },
}

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
}

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const navigate = useNavigate()

  return (
    <section className="relative overflow-hidden px-6 pt-10 pb-16">
      {/* Decorative background orbs */}
      <div
        className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--color-gold) 0%, transparent 70%)', transform: 'translate(30%, -30%)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-15 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--color-rose) 0%, transparent 70%)', transform: 'translate(-30%, 30%)' }}
      />

      <motion.div
        variants={stagger}
        initial="initial"
        animate="animate"
        className="relative z-10 text-center max-w-sm mx-auto"
      >
        {/* Badge */}
        <motion.div variants={fadeUp} className="inline-flex items-center gap-2 mb-6">
          <span
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium"
            style={{
              background: 'rgba(200,169,110,0.12)',
              color: 'var(--color-gold-dark)',
              border: '1px solid rgba(200,169,110,0.3)',
            }}
          >
            <Sparkles size={13} />
            Invitaciones que emocionan
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={fadeUp}
          className="text-5xl leading-tight mb-4"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--color-charcoal)' }}
        >
          Tu evento,
          <br />
          <em style={{ color: 'var(--color-gold-dark)' }}>tu historia</em>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={fadeUp}
          className="text-base mb-8 leading-relaxed"
          style={{ color: 'var(--color-warm-gray)', fontFamily: 'var(--font-body)' }}
        >
          Crea invitaciones digitales hermosas para tu boda, quinceaños o evento especial. Comparte en segundos.
        </motion.p>

        {/* CTA */}
        <motion.div variants={fadeUp} className="flex flex-col gap-3">
          <button
            onClick={() => navigate('/evento')}
            className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl text-base font-semibold transition-all active:scale-95"
            style={{
              background: 'linear-gradient(135deg, var(--color-gold) 0%, var(--color-gold-dark) 100%)',
              color: 'var(--color-cream)',
              boxShadow: 'var(--shadow-soft)',
              fontFamily: 'var(--font-body)',
            }}
          >
            Crear mi invitación
            <ArrowRight size={18} />
          </button>
          <button
            onClick={() => navigate('/catalogo/boda')}
            className="w-full py-4 rounded-2xl text-base font-medium transition-all active:scale-95"
            style={{
              background: 'transparent',
              color: 'var(--color-charcoal)',
              border: '1.5px solid var(--color-gold-light)',
              fontFamily: 'var(--font-body)',
            }}
          >
            Ver templates
          </button>
        </motion.div>

        {/* Social proof */}
        <motion.div variants={fadeUp} className="mt-8 flex items-center justify-center gap-4">
          <div className="flex -space-x-2">
            {['bg-rose-200', 'bg-amber-200', 'bg-sage-200', 'bg-blue-200'].map((bg, i) => (
              <div
                key={i}
                className={`w-8 h-8 rounded-full border-2 ${bg} flex items-center justify-center text-xs`}
                style={{ borderColor: 'var(--color-cream)', zIndex: 4 - i }}
              >
                {['A','M','S','R'][i]}
              </div>
            ))}
          </div>
          <p className="text-sm" style={{ color: 'var(--color-warm-gray)' }}>
            <strong style={{ color: 'var(--color-charcoal)' }}>+500</strong> eventos creados
          </p>
        </motion.div>
      </motion.div>

      {/* Floating invite card preview */}
      <motion.div
        variants={floatingVariants}
        animate="animate"
        className="mx-auto mt-10 max-w-xs"
      >
        <div
          className="rounded-3xl p-6 text-center shadow-lg relative overflow-hidden"
          style={{
            background: 'linear-gradient(145deg, var(--color-ivory), var(--color-cream))',
            border: '1px solid var(--color-gold-light)',
            boxShadow: 'var(--shadow-elevated)',
          }}
        >
          {/* Gold corner flourish */}
          <div
            className="absolute top-0 left-0 w-16 h-16 opacity-30"
            style={{
              background: 'radial-gradient(circle at 0 0, var(--color-gold-light) 0%, transparent 70%)',
            }}
          />
          <div
            className="absolute bottom-0 right-0 w-16 h-16 opacity-30"
            style={{
              background: 'radial-gradient(circle at 100% 100%, var(--color-gold-light) 0%, transparent 70%)',
            }}
          />
          <p className="text-xs mb-2" style={{ color: 'var(--color-warm-gray)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Los invitan a celebrar
          </p>
          <h2 className="text-2xl mb-1" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-charcoal)' }}>
            Ana & Carlos
          </h2>
          <p className="text-sm mb-4" style={{ fontFamily: 'var(--font-accent)', fontStyle: 'italic', color: 'var(--color-gold-dark)' }}>
            20 de Septiembre, 2026
          </p>
          <div
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium"
            style={{
              background: 'var(--color-gold)',
              color: 'var(--color-cream)',
            }}
          >
            Confirmar asistencia ✓
          </div>
        </div>
      </motion.div>
    </section>
  )
}
