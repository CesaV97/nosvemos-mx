import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function PhotoGallery({ photos = [] }) {
  const [lightboxIndex, setLightboxIndex] = useState(null)

  if (!photos.length) return null

  const openLightbox = (i) => setLightboxIndex(i)
  const closeLightbox = () => setLightboxIndex(null)
  const prev = () => setLightboxIndex((i) => (i - 1 + photos.length) % photos.length)
  const next = () => setLightboxIndex((i) => (i + 1) % photos.length)

  return (
    <>
      {/* Grid */}
      <div className={`grid gap-2 ${photos.length === 1 ? 'grid-cols-1' : photos.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
        {photos.map((photo, i) => (
          <button
            key={photo.id || i}
            onClick={() => openLightbox(i)}
            className="relative overflow-hidden rounded-xl aspect-square transition-transform active:scale-95"
          >
            <img
              src={photo.url}
              alt={`Foto ${i + 1}`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            {/* Hover overlay */}
            <div
              className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity"
              style={{ background: 'rgba(44,44,44,0.2)' }}
            />
          </button>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center"
            style={{ background: 'rgba(0,0,0,0.92)' }}
            onClick={closeLightbox}
          >
            <motion.img
              key={lightboxIndex}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              src={photos[lightboxIndex]?.url}
              alt="Foto ampliada"
              className="max-w-full max-h-full rounded-xl object-contain"
              style={{ maxWidth: '90vw', maxHeight: '80vh' }}
              onClick={(e) => e.stopPropagation()}
            />

            {/* Close */}
            <button
              className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(255,255,255,0.15)' }}
              onClick={closeLightbox}
            >
              <X size={18} color="white" />
            </button>

            {/* Prev / Next */}
            {photos.length > 1 && (
              <>
                <button
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(255,255,255,0.15)' }}
                  onClick={(e) => { e.stopPropagation(); prev() }}
                >
                  <ChevronLeft size={20} color="white" />
                </button>
                <button
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(255,255,255,0.15)' }}
                  onClick={(e) => { e.stopPropagation(); next() }}
                >
                  <ChevronRight size={20} color="white" />
                </button>
              </>
            )}

            {/* Dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {photos.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => { e.stopPropagation(); setLightboxIndex(i) }}
                  className="w-2 h-2 rounded-full transition-all"
                  style={{
                    background: i === lightboxIndex ? 'var(--color-gold)' : 'rgba(255,255,255,0.3)',
                    transform: i === lightboxIndex ? 'scale(1.3)' : 'scale(1)',
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
