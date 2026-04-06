import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function NotFoundPage() {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <p className="text-6xl mb-4">💌</p>
        <h1
          className="text-3xl mb-2"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--color-charcoal)' }}
        >
          Página no encontrada
        </h1>
        <p className="text-sm mb-8" style={{ color: 'var(--color-warm-gray)' }}>
          Este link ha expirado o no existe.
        </p>
        <button
          onClick={() => navigate('/')}
          className="px-8 py-3.5 rounded-2xl text-sm font-semibold"
          style={{
            background: 'linear-gradient(135deg, var(--color-gold) 0%, var(--color-gold-dark) 100%)',
            color: 'var(--color-cream)',
          }}
        >
          Ir al inicio
        </button>
      </motion.div>
    </div>
  )
}
