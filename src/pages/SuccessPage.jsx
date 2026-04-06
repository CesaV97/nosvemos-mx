import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Copy, Check, Share2, ExternalLink } from 'lucide-react'
import { mockEvent } from '@/lib/mockData'

export default function SuccessPage() {
  const { eventId } = useParams()
  const navigate = useNavigate()
  const [copied, setCopied] = useState(false)

  const event = mockEvent
  const inviteUrl = `${window.location.origin}/e/${event.slug}`

  const handleCopy = async () => {
    await navigator.clipboard.writeText(inviteUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: event.title, url: inviteUrl })
    } else {
      handleCopy()
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12">
      {/* Success animation */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="mb-6"
      >
        <div
          className="w-24 h-24 rounded-full flex items-center justify-center text-5xl"
          style={{
            background: 'linear-gradient(135deg, var(--color-gold-light) 0%, var(--color-gold) 100%)',
            boxShadow: '0 8px 32px rgba(200,169,110,0.4)',
          }}
        >
          🎉
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="text-center mb-8"
      >
        <h1
          className="text-3xl mb-2"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--color-charcoal)' }}
        >
          ¡Tu invitación está lista!
        </h1>
        <p className="text-sm" style={{ color: 'var(--color-warm-gray)' }}>
          Comparte el link con tus invitados
        </p>
      </motion.div>

      {/* URL display */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="w-full max-w-sm mb-6"
      >
        <div
          className="flex items-center gap-3 p-4 rounded-2xl"
          style={{
            background: 'var(--color-ivory)',
            border: '1px solid var(--color-gold-light)',
          }}
        >
          <p
            className="flex-1 text-sm truncate"
            style={{ color: 'var(--color-charcoal)', fontFamily: 'var(--font-body)' }}
          >
            {inviteUrl}
          </p>
          <button
            onClick={handleCopy}
            className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center transition-all"
            style={{
              background: copied ? 'var(--color-success)' : 'var(--color-gold)',
              color: 'white',
            }}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
          </button>
        </div>
      </motion.div>

      {/* Action buttons */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="w-full max-w-sm space-y-3"
      >
        <button
          onClick={handleShare}
          className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl text-sm font-semibold transition-all active:scale-95"
          style={{
            background: 'linear-gradient(135deg, var(--color-gold) 0%, var(--color-gold-dark) 100%)',
            color: 'var(--color-cream)',
            fontFamily: 'var(--font-body)',
            boxShadow: 'var(--shadow-soft)',
          }}
        >
          <Share2 size={16} />
          Compartir invitación
        </button>

        <a
          href={inviteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl text-sm font-semibold transition-all active:scale-95"
          style={{
            background: 'transparent',
            color: 'var(--color-charcoal)',
            border: '1.5px solid var(--color-gold-light)',
            textDecoration: 'none',
            fontFamily: 'var(--font-body)',
          }}
        >
          <ExternalLink size={15} />
          Ver invitación
        </a>

        <button
          onClick={() => navigate('/dashboard')}
          className="w-full py-3 text-sm"
          style={{ color: 'var(--color-warm-gray)', background: 'none', border: 'none', cursor: 'pointer' }}
        >
          Ir a mi cuenta
        </button>
      </motion.div>
    </div>
  )
}
