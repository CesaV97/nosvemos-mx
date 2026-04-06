import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
}

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

const floatingVariants = {
  animate: {
    y: [0, -10, 0],
    transition: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
  },
}

// Preview card shown in hero
function InvitePreview() {
  return (
    <motion.div
      variants={floatingVariants}
      animate="animate"
      className="relative"
    >
      {/* Shadow card behind */}
      <div
        className="absolute inset-0 rounded-3xl translate-x-3 translate-y-3"
        style={{ background: 'var(--color-gold-light)', opacity: 0.5 }}
      />
      {/* Main card */}
      <div
        className="relative rounded-3xl p-7 text-center overflow-hidden"
        style={{
          background: 'linear-gradient(145deg, var(--color-charcoal), #3d3d3d)',
          border: '1px solid rgba(200,169,110,0.3)',
          boxShadow: 'var(--shadow-elevated)',
        }}
      >
        {/* Gold corner glows */}
        <div className="absolute top-0 left-0 w-24 h-24 opacity-20" style={{ background: 'radial-gradient(circle at 0 0, var(--color-gold) 0%, transparent 70%)' }} />
        <div className="absolute bottom-0 right-0 w-24 h-24 opacity-20" style={{ background: 'radial-gradient(circle at 100% 100%, var(--color-gold) 0%, transparent 70%)' }} />

        <p className="text-xs mb-3 uppercase tracking-widest" style={{ color: 'rgba(200,169,110,0.7)', letterSpacing: '0.18em' }}>
          Los invitan a su boda
        </p>
        <h2 className="text-4xl mb-2" style={{ fontFamily: 'var(--font-display)', color: '#FAF7F2' }}>
          Ana & Carlos
        </h2>
        <div className="flex items-center justify-center gap-3 mb-2">
          <div className="h-px w-10" style={{ background: 'var(--color-gold)' }} />
          <span style={{ color: 'var(--color-gold)', fontSize: 10 }}>♥</span>
          <div className="h-px w-10" style={{ background: 'var(--color-gold)' }} />
        </div>
        <p className="text-base mb-6" style={{ fontFamily: 'var(--font-accent)', fontStyle: 'italic', color: 'var(--color-gold)' }}>
          20 de Septiembre, 2026
        </p>

        {/* Mini countdown */}
        <div className="flex justify-center gap-3 mb-6">
          {[['147', 'días'], ['08', 'hrs'], ['32', 'min']].map(([num, lbl]) => (
            <div key={lbl} className="text-center">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold mb-1"
                style={{ background: 'rgba(200,169,110,0.15)', color: 'var(--color-gold)', fontFamily: 'var(--font-display)' }}
              >
                {num}
              </div>
              <span className="text-xs" style={{ color: 'rgba(250,247,242,0.5)' }}>{lbl}</span>
            </div>
          ))}
        </div>

        <div
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
          style={{ background: 'var(--color-gold)', color: 'var(--color-cream)', fontFamily: 'var(--font-body)' }}
        >
          ✓ Confirmar asistencia
        </div>
      </div>
    </motion.div>
  )
}

export default function Hero() {
  const navigate = useNavigate()

  return (
    <section className="relative overflow-hidden px-6 md:px-12 lg:px-16 pt-10 md:pt-16 pb-16">
      {/* Background orbs */}
      <div
        className="absolute top-0 right-0 w-80 h-80 rounded-full opacity-25 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--color-gold) 0%, transparent 70%)', transform: 'translate(30%, -30%)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-15 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--color-rose) 0%, transparent 70%)', transform: 'translate(-30%, 30%)' }}
      />

      {/* Desktop: two-column; Mobile: single column */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center md:gap-16 lg:gap-24">

        {/* Left — text content */}
        <motion.div
          variants={stagger}
          initial="initial"
          animate="animate"
          className="flex-1 text-center md:text-left mb-10 md:mb-0"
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
            className="leading-tight mb-4"
            style={{
              fontFamily: 'var(--font-display)',
              color: 'var(--color-charcoal)',
              fontSize: 'clamp(2.6rem, 5vw, 4rem)',
            }}
          >
            Tu evento,
            <br />
            <em style={{ color: 'var(--color-gold-dark)' }}>tu historia</em>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={fadeUp}
            className="text-base md:text-lg mb-8 leading-relaxed max-w-md mx-auto md:mx-0"
            style={{ color: 'var(--color-warm-gray)' }}
          >
            Crea invitaciones digitales hermosas para tu boda, quinceaños o evento especial. Personaliza, comparte y gestiona tus invitados en un solo lugar.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
            <button
              onClick={() => navigate('/evento')}
              className="flex items-center justify-center gap-2 px-7 py-4 rounded-2xl text-base font-semibold transition-all active:scale-95"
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
              className="flex items-center justify-center px-7 py-4 rounded-2xl text-base font-medium transition-all active:scale-95"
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
          <motion.div variants={fadeUp} className="mt-8 flex items-center gap-4 justify-center md:justify-start">
            <div className="flex -space-x-2">
              {['#E8D5B0', '#D4A0A0', '#A8B5A0', '#C4785B'].map((color, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-semibold"
                  style={{
                    background: color,
                    borderColor: 'var(--color-cream)',
                    zIndex: 4 - i,
                    color: 'var(--color-charcoal)',
                    fontFamily: 'var(--font-body)',
                  }}
                >
                  {['A', 'M', 'S', 'R'][i]}
                </div>
              ))}
            </div>
            <p className="text-sm" style={{ color: 'var(--color-warm-gray)' }}>
              <strong style={{ color: 'var(--color-charcoal)' }}>+500</strong> eventos creados
            </p>
          </motion.div>
        </motion.div>

        {/* Right — invite card preview */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex-shrink-0 w-full max-w-xs mx-auto md:mx-0 md:w-72 lg:w-80"
        >
          <InvitePreview />
        </motion.div>
      </div>
    </section>
  )
}
