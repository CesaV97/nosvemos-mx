import { NavLink, useLocation } from 'react-router-dom'
import { Home, LayoutGrid, PlusCircle, User } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { to: '/', label: 'Inicio', icon: Home, exact: true },
  { to: '/catalogo/boda', label: 'Catálogo', icon: LayoutGrid },
  { to: '/crear', label: 'Crear', icon: PlusCircle },
  { to: '/dashboard', label: 'Mi cuenta', icon: User },
]

export default function MobileLayout({ children }) {
  const location = useLocation()

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto relative">
      {/* Header */}
      <header
        className="sticky top-0 z-40 flex items-center justify-between px-6 py-4"
        style={{
          background: 'rgba(253,246,236,0.92)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--color-gold-light)',
        }}
      >
        <NavLink to="/" className="flex items-center gap-2 no-underline">
          <span
            className="text-xl tracking-wide"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--color-charcoal)' }}
          >
            nos vemos
          </span>
          <span
            className="text-xs px-1.5 py-0.5 rounded"
            style={{
              background: 'var(--color-gold)',
              color: 'var(--color-cream)',
              fontFamily: 'var(--font-body)',
              fontWeight: 500,
            }}
          >
            mx
          </span>
        </NavLink>
      </header>

      {/* Main content */}
      <main className="flex-1 pb-24">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav
        className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-50"
        style={{
          background: 'rgba(253,246,236,0.95)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderTop: '1px solid var(--color-gold-light)',
          boxShadow: '0 -4px 24px rgba(200,169,110,0.08)',
        }}
      >
        <div className="flex items-center justify-around px-2 py-2">
          {navItems.map(({ to, label, icon: Icon, exact }) => {
            const isActive = exact
              ? location.pathname === to
              : location.pathname.startsWith(to.split('/')[1] ? `/${to.split('/')[1]}` : to)

            return (
              <NavLink
                key={to}
                to={to === '/crear' ? '/evento' : to}
                className="flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all relative"
                style={{ textDecoration: 'none' }}
              >
                <div
                  className="relative flex items-center justify-center w-10 h-10 rounded-xl transition-all"
                  style={{
                    background: isActive ? 'rgba(200,169,110,0.15)' : 'transparent',
                  }}
                >
                  <Icon
                    size={20}
                    style={{ color: isActive ? 'var(--color-gold-dark)' : 'var(--color-warm-gray)' }}
                    strokeWidth={isActive ? 2 : 1.5}
                  />
                  {isActive && (
                    <span
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                      style={{ background: 'var(--color-gold)' }}
                    />
                  )}
                </div>
                <span
                  className="text-xs font-medium"
                  style={{ color: isActive ? 'var(--color-gold-dark)' : 'var(--color-warm-gray)' }}
                >
                  {label}
                </span>
              </NavLink>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
