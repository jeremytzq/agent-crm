import { NavLink } from 'react-router-dom'

const tabs = [
  { to: '/', label: 'Dashboard', icon: '⊞' },
  { to: '/clients', label: 'Clients', icon: '⊙' },
  { to: '/templates', label: 'Templates', icon: '✉' },
  { to: '/settings', label: 'Settings', icon: '⚙' },
]

export function NavBar() {
  return (
    <nav style={{
      position: 'fixed', bottom: 0, left: 0, right: 0, height: 'var(--nav-h)',
      background: 'var(--surface)', borderTop: '1px solid var(--border)',
      display: 'flex', zIndex: 50,
    }}>
      {tabs.map(tab => (
        <NavLink key={tab.to} to={tab.to} end={tab.to === '/'} style={{ flex: 1 }}>
          {({ isActive }) => (
            <div style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              justifyContent: 'center', height: '100%', gap: 3,
              color: isActive ? 'var(--accent)' : 'var(--muted)',
              transition: 'color 0.15s',
            }}>
              <span style={{ fontSize: 20 }}>{tab.icon}</span>
              <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.04em' }}>{tab.label}</span>
            </div>
          )}
        </NavLink>
      ))}
    </nav>
  )
}
