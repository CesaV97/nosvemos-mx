export const EVENT_TYPES = {
  BODA: 'boda',
  QUINCE: 'quince',
  CUMPLE: 'cumple_evento',
}

export const EVENT_TYPE_LABELS = {
  [EVENT_TYPES.BODA]: 'Boda',
  [EVENT_TYPES.QUINCE]: 'Quinceaños',
  [EVENT_TYPES.CUMPLE]: 'Cumpleaños / Evento',
}

export const PACKAGES = {
  LIGHT: 'light',
  PASS: 'pass',
  PASS_PLUS: 'pass_plus',
}

export const PACKAGE_DATA = {
  [PACKAGES.LIGHT]: {
    id: PACKAGES.LIGHT,
    name: 'Light',
    price: 999,
    maxPhotos: 5,
    hasRsvp: false,
    hasWallet: false,
    hasGiftRegistry: false,
    hasDresscode: false,
    hasItinerary: false,
    color: '#A8B5A0',
    features: [
      'Invitación digital',
      'Confirmación vía WhatsApp',
      'Mensaje y frase personalizada',
      'Cuenta regresiva al evento',
      'Ubicación + horario',
      'Galería de 5 fotos',
    ],
  },
  [PACKAGES.PASS]: {
    id: PACKAGES.PASS,
    name: 'Pass',
    price: 1250,
    maxPhotos: 5,
    hasRsvp: true,
    hasWallet: true,
    hasGiftRegistry: true,
    hasDresscode: false,
    hasItinerary: false,
    color: '#C8A96E',
    features: [
      'Todo lo del paquete Light',
      'Control de invitados (confirmación)',
      'Botón de confirmación digital',
      'Descarga en Wallet (Apple / Android)',
      'Mesas de regalos (Amazon / Liverpool)',
    ],
  },
  [PACKAGES.PASS_PLUS]: {
    id: PACKAGES.PASS_PLUS,
    name: 'Pass Plus',
    price: 1650,
    maxPhotos: 10,
    hasRsvp: true,
    hasWallet: true,
    hasGiftRegistry: true,
    hasDresscode: true,
    hasItinerary: true,
    color: '#C4785B',
    features: [
      'Todo lo del paquete Pass',
      'Galería de 10 fotos',
      'Dresscode + paleta de colores',
      'Itinerario del evento',
      'Control avanzado de invitados',
    ],
  },
}

export const GUEST_TYPES = {
  INDIVIDUAL: 'individual',
  COUPLE: 'couple',
  FAMILY: 'family',
}

export const GUEST_TYPE_LABELS = {
  [GUEST_TYPES.INDIVIDUAL]: 'Individual',
  [GUEST_TYPES.COUPLE]: 'Pareja',
  [GUEST_TYPES.FAMILY]: 'Familia',
}

export const RSVP_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  DECLINED: 'declined',
}

export const ORDER_STATUS = {
  PENDING: 'pending',
  PAID: 'paid',
  CANCELLED: 'cancelled',
}

export const TEMPLATES = {
  BODA: [
    { id: 'boda_elegancia_clasica', name: 'Elegancia Clásica', componentKey: 'boda/EleganciaClasica', description: 'Sofisticación atemporal con detalles dorados' },
    { id: 'boda_moderno_luxury', name: 'Moderno Luxury', componentKey: 'boda/ModernoLuxury', description: 'Contemporáneo y lujoso, líneas limpias' },
    { id: 'boda_colorido_vibrante', name: 'Colorido Vibrante', componentKey: 'boda/ColoridoVibrante', description: 'Alegre y lleno de vida con colores brillantes' },
    { id: 'boda_vintage', name: 'Vintage', componentKey: 'boda/Vintage', description: 'Nostalgia romántica con toques artesanales' },
    { id: 'boda_minimalista', name: 'Minimalista', componentKey: 'boda/Minimalista', description: 'Elegancia en la simplicidad' },
    { id: 'boda_complejo', name: 'Complejo', componentKey: 'boda/Complejo', description: 'Con fotos y animaciones espectaculares' },
  ],
  QUINCE: [
    { id: 'quince_princesa_glamour', name: 'Princesa Glamour', componentKey: 'quince/PrincesaGlamour', description: 'Mágico y lleno de brillo y fantasía' },
    { id: 'quince_teen_moderno', name: 'Teen Moderno', componentKey: 'quince/TeenModerno', description: 'Moderno y fresco para la quinceañera de hoy' },
    { id: 'quince_apple_style', name: 'Apple Style', componentKey: 'quince/AppleStyle', description: 'Minimalismo elegante al estilo tech-luxury' },
    { id: 'quince_vintage', name: 'Vintage', componentKey: 'quince/Vintage', description: 'Romántico con detalles de época' },
    { id: 'quince_complejo', name: 'Complejo', componentKey: 'quince/Complejo', description: 'Con fotos y animaciones espectaculares' },
  ],
  CUMPLE: [
    { id: 'cumple_fiesta_colorida', name: 'Fiesta Colorida', componentKey: 'cumple/FiestaColorida', description: 'Festivo, alegre y lleno de energía' },
    { id: 'cumple_minimalista_profesional', name: 'Minimalista Profesional', componentKey: 'cumple/MinimalistaProfesional', description: 'Para eventos corporativos y celebraciones elegantes' },
    { id: 'cumple_apple_style', name: 'Apple Style', componentKey: 'cumple/AppleStyle', description: 'Diseño limpio y sofisticado' },
    { id: 'cumple_complejo', name: 'Complejo', componentKey: 'cumple/Complejo', description: 'Con fotos y animaciones espectaculares' },
  ],
}

export const DRESSCODE_OPTIONS = [
  { id: 'formal', label: 'Formal' },
  { id: 'semi_formal', label: 'Semi Formal' },
  { id: 'casual_elegante', label: 'Casual Elegante' },
  { id: 'casual', label: 'Casual' },
  { id: 'tematico', label: 'Temático' },
  { id: 'blanco', label: 'Blanco' },
  { id: 'negro', label: 'Negro' },
]

export const GIFT_REGISTRY_TYPES = {
  AMAZON: 'amazon',
  LIVERPOOL: 'liverpool',
  BANK: 'bank_account',
}
