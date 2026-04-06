import { useParams } from 'react-router-dom'
import TemplateRenderer from '@/components/templates/TemplateRenderer'
import PublicLayout from '@/components/layout/PublicLayout'
import { mockEvent, mockPhotos, mockItinerary, mockGiftRegistries, mockGuest, mockPackage } from '@/lib/mockData'

export default function InvitationPage() {
  const { slug } = useParams()

  // TODO: fetch real event from Supabase using slug
  const event = mockEvent
  const photos = mockPhotos
  const itineraryItems = mockItinerary
  const giftRegistries = mockGiftRegistries
  const guest = null // no specific guest — public view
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
