// Layout for public invitation pages — minimal, full-screen, no nav

export default function PublicLayout({ children }) {
  return (
    <div className="min-h-screen" style={{ background: 'var(--color-cream)' }}>
      {children}
    </div>
  )
}
