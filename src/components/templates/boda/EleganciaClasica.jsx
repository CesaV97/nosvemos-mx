import { motion } from 'framer-motion'
import { MapPin, Clock, Heart } from 'lucide-react'
import Countdown from '@/components/invitation/Countdown'
import PhotoGallery from '@/components/invitation/PhotoGallery'
import RsvpSection from '@/components/invitation/RsvpSection'
import GiftRegistryList from '@/components/invitation/GiftRegistryList'
import ItineraryTimeline from '@/components/invitation/ItineraryTimeline'
import DressCodeDisplay from '@/components/invitation/DressCodeDisplay'
import { formatDate } from '@/lib/utils'

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
}

// ─── Decorative divider ────────────────────────────────────────
function GoldDivider() {
  return (
    <div className="flex items-center gap-3 my-6">
      <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, var(--color-gold-light))' }} />
      <Heart size={12} style={{ color: 'var(--color-gold)' }} fill="currentColor" />
      <div className="flex-1 h-px" style={{ background: 'linear-gradient(to left, transparent, var(--color-gold-light))' }} />
    </div>
  )
}

// ─── Section wrapper ────────────────────────────────────────────
function Section({ title, children }) {
  return (
    <motion.section {...fadeUp} className="px-6 py-6">
      {title && (
        <h2
          className="text-center text-xs uppercase tracking-widest mb-4"
          style={{ color: 'var(--color-gold)', fontFamily: 'var(--font-body)', fontWeight: 600 }}
        >
          {title}
        </h2>
      )}
      {children}
    </motion.section>
  )
}

export default function EleganciaClasica({
  event,
  pkg,
  guest,
  photos = [],
  itineraryItems = [],
  giftRegistries = [],
  isPreview = false,
  onRsvp,
}) {
  const names = event?.title || 'Ana & Carlos'
  const eventDate = event?.eventDate

  return (
    <div
      className="min-h-screen max-w-md mx-auto relative"
      style={{
        background: 'var(--color-cream)',
        fontFamily: 'var(--font-body)',
      }}
    >
      {/* ─── Hero ──────────────────────────────────────────────── */}
      <div className="relative overflow-hidden" style={{ minHeight: 380 }}>
        {/* Background */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(160deg, #2C2C2C 0%, #1a1a1a 100%)',
          }}
        />
        {/* Subtle gold grain overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />
        {/* Gold corner flourishes */}
        <div className="absolute top-0 left-0 w-20 h-20 opacity-30" style={{ background: 'radial-gradient(circle at 0 0, var(--color-gold) 0%, transparent 70%)' }} />
        <div className="absolute top-0 right-0 w-20 h-20 opacity-30" style={{ background: 'radial-gradient(circle at 100% 0, var(--color-gold) 0%, transparent 70%)' }} />
        <div className="absolute bottom-0 left-0 w-16 h-16 opacity-20" style={{ background: 'radial-gradient(circle at 0 100%, var(--color-gold) 0%, transparent 70%)' }} />
        <div className="absolute bottom-0 right-0 w-16 h-16 opacity-20" style={{ background: 'radial-gradient(circle at 100% 100%, var(--color-gold) 0%, transparent 70%)' }} />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-8 py-16">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-xs uppercase tracking-widest mb-3"
            style={{ color: 'rgba(200,169,110,0.7)', fontFamily: 'var(--font-body)', letterSpacing: '0.2em' }}
          >
            Los invitan a su boda
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl leading-tight mb-4"
            style={{ fontFamily: 'var(--font-display)', color: '#FAF7F2' }}
          >
            {names}
          </motion.h1>

          {/* Gold ornamental line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex items-center gap-3 mb-4"
          >
            <div className="w-12 h-px" style={{ background: 'var(--color-gold)' }} />
            <Heart size={10} style={{ color: 'var(--color-gold)' }} fill="currentColor" />
            <div className="w-12 h-px" style={{ background: 'var(--color-gold)' }} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-lg"
            style={{ fontFamily: 'var(--font-accent)', fontStyle: 'italic', color: 'var(--color-gold)' }}
          >
            {eventDate ? formatDate(eventDate) : '20 de Septiembre, 2026'}
          </motion.p>

          {/* Guest greeting */}
          {guest?.groupLabel && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="mt-5 px-5 py-2.5 rounded-full"
              style={{
                background: 'rgba(200,169,110,0.15)',
                border: '1px solid rgba(200,169,110,0.3)',
              }}
            >
              <p className="text-sm" style={{ color: 'rgba(250,247,242,0.85)', fontFamily: 'var(--font-body)' }}>
                ✨ Invitado especial: <strong style={{ color: 'var(--color-gold)' }}>{guest.groupLabel}</strong>
              </p>
            </motion.div>
          )}
        </div>
      </div>

      {/* ─── Message ────────────────────────────────────────────── */}
      {event?.message && (
        <Section>
          <blockquote
            className="text-center text-base leading-relaxed italic"
            style={{ fontFamily: 'var(--font-accent)', color: 'var(--color-charcoal)', fontSize: 17 }}
          >
            "{event.message}"
          </blockquote>
          <GoldDivider />
        </Section>
      )}

      {/* ─── Countdown ──────────────────────────────────────────── */}
      {eventDate && (
        <Section title="Faltan">
          <Countdown
            targetDate={eventDate}
            digitBg="var(--color-charcoal)"
            digitText="var(--color-gold)"
          />
        </Section>
      )}

      {/* ─── Photos ─────────────────────────────────────────────── */}
      {photos.length > 0 && (
        <Section title="Nuestra historia">
          <PhotoGallery photos={photos} />
        </Section>
      )}

      {/* ─── Location ───────────────────────────────────────────── */}
      {(event?.ceremonyLocationName || event?.locationName) && (
        <Section title="Lugar y hora">
          <GoldDivider />
          <div className="space-y-5">
            {event.ceremonyLocationName && (
              <div
                className="p-5 rounded-2xl"
                style={{ background: 'var(--color-ivory)', border: '1px solid var(--color-gold-light)' }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(200,169,110,0.12)' }}
                  >
                    <span className="text-base">⛪</span>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider mb-0.5" style={{ color: 'var(--color-gold)', fontWeight: 600 }}>
                      Misa
                    </p>
                    <p className="text-sm font-semibold" style={{ color: 'var(--color-charcoal)' }}>
                      {event.ceremonyLocationName}
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--color-warm-gray)' }}>
                      {event.ceremonyLocationAddress}
                    </p>
                    {event.ceremonyTime && (
                      <div className="flex items-center gap-1 mt-1.5">
                        <Clock size={11} style={{ color: 'var(--color-gold)' }} />
                        <span className="text-xs" style={{ color: 'var(--color-gold-dark)', fontFamily: 'var(--font-accent)', fontStyle: 'italic' }}>
                          {new Date(event.ceremonyTime).toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {event.locationName && (
              <div
                className="p-5 rounded-2xl"
                style={{ background: 'var(--color-ivory)', border: '1px solid var(--color-gold-light)' }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(200,169,110,0.12)' }}
                  >
                    <span className="text-base">🥂</span>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider mb-0.5" style={{ color: 'var(--color-gold)', fontWeight: 600 }}>
                      Recepción
                    </p>
                    <p className="text-sm font-semibold" style={{ color: 'var(--color-charcoal)' }}>
                      {event.locationName}
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--color-warm-gray)' }}>
                      {event.locationAddress}
                    </p>
                    {event.receptionTime && (
                      <div className="flex items-center gap-1 mt-1.5">
                        <Clock size={11} style={{ color: 'var(--color-gold)' }} />
                        <span className="text-xs" style={{ color: 'var(--color-gold-dark)', fontFamily: 'var(--font-accent)', fontStyle: 'italic' }}>
                          {new Date(event.receptionTime).toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    )}
                    {event.locationMapsUrl && (
                      <a
                        href={event.locationMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 mt-2 text-xs"
                        style={{ color: 'var(--color-gold-dark)', fontWeight: 500 }}
                      >
                        <MapPin size={11} />
                        Ver en Google Maps
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </Section>
      )}

      {/* ─── Itinerary ───────────────────────────────────────────── */}
      {pkg?.hasItinerary && itineraryItems.length > 0 && (
        <Section title="Itinerario">
          <ItineraryTimeline
            items={itineraryItems}
            accentColor="var(--color-gold)"
            textColor="var(--color-charcoal)"
          />
        </Section>
      )}

      {/* ─── Dresscode ───────────────────────────────────────────── */}
      {pkg?.hasDresscode && (event?.dresscodeType || event?.dresscodeColors?.length) && (
        <Section title="Dresscode">
          <div
            className="p-5 rounded-2xl"
            style={{ background: 'var(--color-ivory)', border: '1px solid var(--color-gold-light)' }}
          >
            <DressCodeDisplay
              dresscodeType={event.dresscodeType}
              colors={event.dresscodeColors || []}
            />
          </div>
        </Section>
      )}

      {/* ─── Gift Registries ────────────────────────────────────── */}
      {pkg?.hasGiftRegistry && giftRegistries.length > 0 && (
        <Section title="Mesa de regalos">
          <GiftRegistryList registries={giftRegistries} />
        </Section>
      )}

      {/* ─── RSVP ───────────────────────────────────────────────── */}
      {!isPreview && (
        <Section title="Confirma tu asistencia">
          <div
            className="p-6 rounded-3xl"
            style={{
              background: 'linear-gradient(145deg, var(--color-charcoal), #3d3d3d)',
              border: '1px solid rgba(200,169,110,0.2)',
            }}
          >
            {guest?.groupLabel && (
              <p
                className="text-center mb-4 text-sm"
                style={{ color: 'rgba(250,247,242,0.7)', fontFamily: 'var(--font-accent)', fontStyle: 'italic' }}
              >
                {guest.groupLabel}
                {guest.groupSize > 1 && ` · ${guest.groupSize} lugares`}
              </p>
            )}
            <RsvpSection
              event={event}
              guest={guest}
              pkg={pkg}
              onRsvp={onRsvp}
              accentColor="var(--color-gold)"
              bgColor="var(--color-cream)"
            />
          </div>
        </Section>
      )}

      {/* ─── Footer ─────────────────────────────────────────────── */}
      <footer className="text-center pb-10 pt-4">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-6 h-px" style={{ background: 'var(--color-gold-light)' }} />
          <Heart size={8} style={{ color: 'var(--color-gold)' }} fill="currentColor" />
          <div className="w-6 h-px" style={{ background: 'var(--color-gold-light)' }} />
        </div>
        <p
          className="text-xs"
          style={{ color: 'var(--color-warm-gray)', fontFamily: 'var(--font-accent)', fontStyle: 'italic' }}
        >
          Creado con nos vemos
        </p>
      </footer>
    </div>
  )
}
