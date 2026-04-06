import { lazy, Suspense } from 'react'

const templateMap = {
  'boda_elegancia_clasica': lazy(() => import('./boda/EleganciaClasica')),
  'boda_moderno_luxury': lazy(() => import('./boda/EleganciaClasica')), // placeholder
  'boda_colorido_vibrante': lazy(() => import('./boda/EleganciaClasica')),
  'boda_vintage': lazy(() => import('./boda/EleganciaClasica')),
  'boda_minimalista': lazy(() => import('./boda/EleganciaClasica')),
  'boda_complejo': lazy(() => import('./boda/EleganciaClasica')),
  'quince_princesa_glamour': lazy(() => import('./boda/EleganciaClasica')),
  'quince_teen_moderno': lazy(() => import('./boda/EleganciaClasica')),
  'quince_apple_style': lazy(() => import('./boda/EleganciaClasica')),
  'quince_vintage': lazy(() => import('./boda/EleganciaClasica')),
  'quince_complejo': lazy(() => import('./boda/EleganciaClasica')),
  'cumple_fiesta_colorida': lazy(() => import('./boda/EleganciaClasica')),
  'cumple_minimalista_profesional': lazy(() => import('./boda/EleganciaClasica')),
  'cumple_apple_style': lazy(() => import('./boda/EleganciaClasica')),
  'cumple_complejo': lazy(() => import('./boda/EleganciaClasica')),
}

function TemplateSkeleton() {
  return (
    <div className="min-h-screen animate-pulse" style={{ background: 'var(--color-cream)' }}>
      <div className="h-64" style={{ background: 'var(--color-gold-light)' }} />
      <div className="px-6 py-8 space-y-4">
        <div className="h-8 rounded-xl" style={{ background: 'var(--color-gold-light)', width: '60%', margin: '0 auto' }} />
        <div className="h-4 rounded-lg" style={{ background: 'var(--color-ivory)', width: '80%', margin: '0 auto' }} />
        <div className="h-4 rounded-lg" style={{ background: 'var(--color-ivory)', width: '70%', margin: '0 auto' }} />
      </div>
    </div>
  )
}

export default function TemplateRenderer({ templateId, ...props }) {
  const Template = templateMap[templateId]

  if (!Template) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p style={{ color: 'var(--color-warm-gray)' }}>Template no encontrado</p>
      </div>
    )
  }

  return (
    <Suspense fallback={<TemplateSkeleton />}>
      <Template {...props} />
    </Suspense>
  )
}
