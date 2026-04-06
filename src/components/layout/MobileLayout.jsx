import { NavLink, useLocation } from 'react-router-dom'
import { Home, LayoutGrid, PlusCircle, User, Sparkles } from 'lucide-react'

const navItems = [
  { to: '/', label: 'Inicio', icon: Home, exact: true },
  { to: '/catalogo/boda', label: 'Catálogo', icon: LayoutGrid, matchPrefix: '/catalogo' },
  { to: '/evento', label: 'Crear', icon: PlusCircle, matchPrefix: '/crear' },
  { to: '/dashboard', label: 'Mi cuenta', icon: User, matchPrefix: '/dashboard' },
]

function isNavActive(item, pathname) {
  if (item.exact) return pathname === item.to
  if (item.matchPrefix) return pathname.startsWith(item.matchPrefix)
  return pathname.startsWith(item.to)
}

export default function AppLayout({ children }) {
  const location = useLocation()

  return (
    <div className="flex min-h-screen" style={{ background: 'var(--color-cream)' }}>

      {/* ─── Desktop Sidebar ──────────────────────────── */}
      <aside
        className="hidden md:flex flex-col sticky top-0 h-screen w-56 lg:w-64 flex-shrink-0 z-40"
        style={{
          background: 'rgba(253,246,236,0.97)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderRight: '1px solid var(--color-gold-light)',
        }}
      >
        {/* Logo */}
        <div className="px-6 pt-8 pb-6">
          <NavLink to="/" className="flex items-center gap-2" style={{ textDecoration: 'none' }}>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 22,
                color: 'var(--color-charcoal)',
                letterSpacing: '-0.01em',
              }}
            >
              nos vemos
            </span>
            <span
              className="text-xs px-1.5 py-0.5 rounded font-semibold"
              style={{
                background: 'var(--color-gold)',
                color: 'var(--color-cream)',
                fontFamily: 'var(--font-body)',
              }}
            >
              mx
            </span>
          </NavLink>
          <p className="mt-1 text-xs" style={{ color: 'var(--color-warm-gray)' }}>
            Invitaciones digitales
          </p>
        </div>

        {/* Divider */}
        <div className="mx-6 mb-4 h-px" style={{ background: 'var(--color-gold-light)' }} />

        {/* Nav items */}
        <nav className="flex-1 px-3 space-y-1">
          {navItems.map(({ to, label, icon: Icon, exact, matchPrefix }) => {
            const active = isNavActive({ to, exact, matchPrefix }, location.pathname)
            return (
              <NavLink
                key={to}
                to={to}
                style={{ textDecoration: 'none' }}
              >
                <div
                  className="flex items-center gap-3 px-4 py-3 rounded-2xl transition-all"
                  style={{
                    background: active ? 'rgba(200,169,110,0.12)' : 'transparent',
                    border: active ? '1px solid rgba(200,169,110,0.25)' : '1px solid transparent',
                  }}
                >
                  <Icon
                    size={18}
                    style={{ color: active ? 'var(--color-gold-dark)' : 'var(--color-warm-gray)' }}
                    strokeWidth={active ? 2 : 1.5}
                  />
                  <span
                    className="text-sm font-medium"
                    style={{
                      color: active ? 'var(--color-gold-dark)' : 'var(--color-charcoal)',
                      fontFamily: 'var(--font-body)',
                    }}
                  >
                    {label}
                  </span>
                  {active && (
                    <div
                      className="ml-auto w-1.5 h-1.5 rounded-full"
                      style={{ background: 'var(--color-gold)' }}
                    />
                  )}
                </div>
              </NavLink>
            )
          })}
        </nav>

        {/* Bottom CTA */}
        <div className="px-4 pb-6">
          <NavLink
            to="/evento"
            style={{ textDecoration: 'none' }}
          >
            <div
              className="flex items-center gap-2 px-4 py-3 rounded-2xl text-sm font-semibold transition-all"
              style={{
                background: 'linear-gradient(135deg, var(--color-gold) 0%, var(--color-gold-dark) 100%)',
                color: 'var(--color-cream)',
                fontFamily: 'var(--font-body)',
                boxShadow: 'var(--shadow-soft)',
              }}
            >
              <Sparkles size={15} />
              Nueva invitación
            </div>
          </NavLink>
        </div>
      </aside>

      {/* ─── Main area ────────────────────────────────── */}
      <div className="flex flex-col flex-1 min-w-0">

        {/* Mobile Header (hidden on desktop) */}
        <header
          className="md:hidden sticky top-0 z-40 flex items-center justify-between px-6 py-4"
          style={{
            background: 'rgba(253,246,236,0.92)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            borderBottom: '1px solid var(--color-gold-light)',
          }}
        >
          <NavLink to="/" className="flex items-center gap-2" style={{ textDecoration: 'none' }}>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 20,
                color: 'var(--color-charcoal)',
              }}
            >
              nos vemos
            </span>
            <span
              className="text-xs px-1.5 py-0.5 rounded font-semibold"
              style={{ background: 'var(--color-gold)', color: 'var(--color-cream)', fontFamily: 'var(--font-body)' }}
            >
              mx
            </span>
          </NavLink>
        </header>

        {/* Desktop top bar (hidden on mobile) */}
        <header
          className="hidden md:flex items-center justify-end px-8 py-4 sticky top-0 z-30"
          style={{
            background: 'rgba(253,246,236,0.9)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            borderBottom: '1px solid var(--color-gold-light)',
          }}
        >
          <NavLink
            to="/evento"
            style={{ textDecoration: 'none' }}
          >
            <span
              className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all"
              style={{
                background: 'linear-gradient(135deg, var(--color-gold) 0%, var(--color-gold-dark) 100%)',
                color: 'var(--color-cream)',
                fontFamily: 'var(--font-body)',
                boxShadow: 'var(--shadow-soft)',
              }}
            >
              <Sparkles size={14} />
              Crear invitación
            </span>
          </NavLink>
        </header>

        {/* Page content */}
        <main
          className="flex-1 pb-24 md:pb-12"
          style={{ maxWidth: '100%' }}
        >
          {/* On desktop, constrain and center content */}
          <div className="w-full md:max-w-4xl lg:max-w-5xl md:mx-auto">
            {children}
          </div>
        </main>
      </div>

      {/* ─── Mobile Bottom Nav (hidden on desktop) ────── */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-50"
        style={{
          background: 'rgba(253,246,236,0.97)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderTop: '1px solid var(--color-gold-light)',
          boxShadow: '0 -4px 24px rgba(200,169,110,0.08)',
        }}
      >
        <div className="flex items-center justify-around px-2 py-2">
          {navItems.map(({ to, label, icon: Icon, exact, matchPrefix }) => {
            const active = isNavActive({ to, exact, matchPrefix }, location.pathname)
            return (
              <NavLink
                key={to}
                to={to}
                className="flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all"
                style={{ textDecoration: 'none' }}
              >
                <div
                  className="relative flex items-center justify-center w-10 h-10 rounded-xl transition-all"
                  style={{ background: active ? 'rgba(200,169,110,0.15)' : 'transparent' }}
                >
                  <Icon
                    size={20}
                    style={{ color: active ? 'var(--color-gold-dark)' : 'var(--color-warm-gray)' }}
                    strokeWidth={active ? 2 : 1.5}
                  />
                  {active && (
                    <span
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                      style={{ background: 'var(--color-gold)' }}
                    />
                  )}
                </div>
                <span
                  className="text-xs font-medium"
                  style={{ color: active ? 'var(--color-gold-dark)' : 'var(--color-warm-gray)' }}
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
