import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, ArrowRight, ArrowLeft } from 'lucide-react'
import TemplateRenderer from '@/components/templates/TemplateRenderer'
import { mockEvent, mockPhotos, mockItinerary, mockGiftRegistries, mockPackage } from '@/lib/mockData'

export default function PreviewPage() {
  const { eventId } = useParams()
  const navigate = useNavigate()

  // TODO: fetch real event
  const event = mockEvent
  const pkg = mockPackage

  return (
    <div>
      {/* Preview banner */}
      <div
        className="sticky top-16 z-30 px-6 py-3 flex items-center justify-between gap-3"
        style={{
          background: 'rgba(44,44,44,0.95)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(200,169,110,0.2)',
        }}
      >
        <div className="flex items-center gap-2">
          <Eye size={15} style={{ color: 'var(--color-gold)' }} />
          <span className="text-xs font-medium" style={{ color: 'rgba(250,247,242,0.8)', fontFamily: 'var(--font-body)' }}>
            Vista previa
          </span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => navigate(-1)}
            className="px-3 py-1.5 rounded-xl text-xs font-medium"
            style={{
              background: 'transparent',
              color: 'rgba(250,247,242,0.7)',
              border: '1px solid rgba(250,247,242,0.2)',
            }}
          >
            <ArrowLeft size={12} className="inline mr-1" />
            Editar
          </button>
          <button
            onClick={() => navigate(`/pago/${eventId}`)}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1"
            style={{
              background: 'var(--color-gold)',
              color: 'var(--color-cream)',
            }}
          >
            Continuar
            <ArrowRight size={12} />
          </button>
        </div>
      </div>

      <TemplateRenderer
        templateId={event.templateId}
        event={event}
        pkg={pkg}
        guest={null}
        photos={mockPhotos}
        itineraryItems={mockItinerary}
        giftRegistries={mockGiftRegistries}
        isPreview={true}
      />
    </div>
  )
}
