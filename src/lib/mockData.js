// Mock data while Supabase is not yet connected

export const mockEvent = {
  id: 'mock-event-1',
  slug: 'ana-y-carlos-boda-2026',
  eventType: 'boda',
  packageId: 'pass_plus',
  templateId: 'boda_elegancia_clasica',
  status: 'active',
  title: 'Ana & Carlos',
  eventDate: '2026-09-20T18:00:00',
  message: 'Con profunda alegría los invitamos a compartir el momento más especial de nuestras vidas. Nos amamos desde el primer instante y hoy queremos celebrarlo con las personas que más queremos.',
  locationName: 'Jardín Villa Toscana',
  locationAddress: 'Av. Insurgentes Sur 1234, Ciudad de México',
  locationLat: 19.4326,
  locationLng: -99.1332,
  ceremonyLocationName: 'Parroquia San Juan Bautista',
  ceremonyLocationAddress: 'Plaza Hidalgo 1, Coyoacán, CDMX',
  ceremonyTime: '2026-09-20T16:00:00',
  receptionTime: '2026-09-20T19:00:00',
  dresscodeType: 'formal',
  dresscodeColors: ['#E8D5B0', '#C8A96E', '#FAF7F2', '#D4A0A0'],
  whatsappNumber: '5512345678',
}

export const mockPhotos = [
  { id: '1', url: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800', sortOrder: 1 },
  { id: '2', url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800', sortOrder: 2 },
  { id: '3', url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800', sortOrder: 3 },
  { id: '4', url: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=800', sortOrder: 4 },
  { id: '5', url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800', sortOrder: 5 },
]

export const mockItinerary = [
  { id: '1', label: 'Misa', timeFrom: '4:00 PM', timeTo: '5:00 PM', sortOrder: 1 },
  { id: '2', label: 'Recepción', timeFrom: '7:00 PM', timeTo: '1:00 AM', sortOrder: 2 },
  { id: '3', label: 'Cena', timeFrom: '9:00 PM', timeTo: '10:00 PM', sortOrder: 3 },
  { id: '4', label: 'Baile', timeFrom: '10:00 PM', timeTo: '1:00 AM', sortOrder: 4 },
]

export const mockGiftRegistries = [
  { id: '1', type: 'amazon', label: 'Amazon', url: 'https://amazon.com.mx/wedding/registry' },
  { id: '2', type: 'liverpool', label: 'Liverpool', url: 'https://mesaderegalos.liverpool.com.mx' },
  { id: '3', type: 'bank_account', label: 'Transferencia', bankDetails: { bank: 'BBVA', clabe: '012345678901234567', beneficiary: 'Ana García' } },
]

export const mockGuest = {
  id: 'mock-guest-1',
  guestToken: 'abc123',
  groupType: 'family',
  groupLabel: 'Familia García',
  groupSize: 4,
  names: ['Roberto García', 'María García', 'Luis García', 'Sofía García'],
  rsvpStatus: 'pending',
  confirmedCount: 0,
  confirmedNames: [],
}

export const mockPackage = {
  id: 'pass_plus',
  name: 'pass_plus',
  displayName: 'Pass Plus',
  priceMxn: 1650,
  maxPhotos: 10,
  hasRsvp: true,
  hasWallet: true,
  hasGiftRegistry: true,
  hasDresscode: true,
  hasItinerary: true,
}

export const mockDashboardEvents = [
  {
    id: '1',
    title: 'Ana & Carlos',
    eventType: 'boda',
    eventDate: '2026-09-20T18:00:00',
    status: 'active',
    packageId: 'pass_plus',
    slug: 'ana-y-carlos-boda-2026',
    guestCount: 120,
    confirmedCount: 87,
  },
  {
    id: '2',
    title: 'XV de Valeria',
    eventType: 'quince',
    eventDate: '2026-11-15T19:00:00',
    status: 'pending_payment',
    packageId: 'pass',
    slug: 'xv-valeria-2026',
    guestCount: 0,
    confirmedCount: 0,
  },
]
