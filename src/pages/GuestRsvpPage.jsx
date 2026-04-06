import { useParams } from 'react-router-dom'
import TemplateRenderer from '@/components/templates/TemplateRenderer'
import PublicLayout from '@/components/layout/PublicLayout'
import { mockEvent, mockPhotos, mockItinerary, mockGiftRegistries, mockGuest, mockPackage } from '@/lib/mockData'

export default function GuestRsvpPage() {
  const { slug, guestToken } = useParams()

  // TODO: fetch event + guest from Supabase using slug + guestToken
  const event = mockEvent
  const photos = mockPhotos
  const itineraryItems = mockItinerary
  const giftRegistries = mockGiftRegistries
  const guest = mockGuest
  const pkg = mockPackage

  const handleRsvp = async (status, confirmedNames) => {
    // TODO: update guest record in Supabase
    console.log('RSVP:', status, confirmedNames)
  }

  return (
    <PublicLayout>
      <TemplateRenderer
        templateId={event.templateId}
        event={event}
        pkg={pkg}
        guest={guest}
        photos={photos}
        itineraryItems={itineraryItems}
        giftRegistries={giftRegistries}
        isPreview={false}
        onRsvp={handleRsvp}
      />
    </PublicLayout>
  )
}
