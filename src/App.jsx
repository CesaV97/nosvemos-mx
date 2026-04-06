import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MobileLayout from '@/components/layout/MobileLayout'
import PublicLayout from '@/components/layout/PublicLayout'

// Pages
import HomePage from '@/pages/HomePage'
import SelectEventTypePage from '@/pages/SelectEventTypePage'
import CatalogPage from '@/pages/CatalogPage'
import CreateEventPage from '@/pages/CreateEventPage'
import PreviewPage from '@/pages/PreviewPage'
import PaymentPage from '@/pages/PaymentPage'
import SuccessPage from '@/pages/SuccessPage'
import DashboardPage from '@/pages/DashboardPage'
import InvitationPage from '@/pages/InvitationPage'
import GuestRsvpPage from '@/pages/GuestRsvpPage'
import NotFoundPage from '@/pages/NotFoundPage'

// Public routes — no bottom nav
const PUBLIC_ROUTES = ['/e/']

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public invitation routes — no nav */}
        <Route
          path="/e/:slug"
          element={
            <PublicLayout>
              <InvitationPage />
            </PublicLayout>
          }
        />
        <Route
          path="/e/:slug/g/:guestToken"
          element={
            <PublicLayout>
              <GuestRsvpPage />
            </PublicLayout>
          }
        />

        {/* App routes — with mobile nav */}
        <Route
          path="/*"
          element={
            <MobileLayout>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/evento" element={<SelectEventTypePage />} />
                <Route path="/catalogo/:eventType" element={<CatalogPage />} />
                <Route path="/crear/:templateId" element={<CreateEventPage />} />
                <Route path="/preview/:eventId" element={<PreviewPage />} />
                <Route path="/pago/:eventId" element={<PaymentPage />} />
                <Route path="/exito/:eventId" element={<SuccessPage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/dashboard/evento/:eventId" element={<DashboardPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </MobileLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}
