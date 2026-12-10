// Branding shown in the Payload dashboard (login screen + nav).
export function AdminLogo() {
  return (
    <div style={{ fontFamily: 'Chillax, sans-serif', fontWeight: 700, fontSize: 44, letterSpacing: '-0.04em' }}>
      hur<span style={{ color: '#ee6018' }}>.</span>
      <span style={{ fontSize: 16, fontWeight: 600, letterSpacing: 0, marginLeft: 12, opacity: 0.7 }}>
        Dashboard
      </span>
    </div>
  )
}

export function LoginWelcome() {
  return (
    <div style={{ textAlign: 'center', marginBottom: 22 }}>
      <h2 style={{ margin: 0, fontSize: 24, color: '#14361f' }}>Welcome back.</h2>
      <p style={{ margin: '6px 0 0', fontSize: 14, color: '#5b6d5e' }}>Sign in to manage habiburrehman.tech</p>
    </div>
  )
}

/** Brand block + quick links at the top of the sidebar. */
export function NavBrand() {
  return (
    <div className="hur-navbrand">
      <a href="/admin" className="hur-navbrand-logo">
        hur<span>.</span>
        <small>Site</small>
      </a>
      <span className="hur-navbrand-sub">Habib ur Rehman · habiburrehman.tech</span>
      <a href="/admin" className="hur-navlink">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="3" y="3" width="7" height="9" rx="2" />
          <rect x="14" y="3" width="7" height="5" rx="2" />
          <rect x="14" y="12" width="7" height="9" rx="2" />
          <rect x="3" y="16" width="7" height="5" rx="2" />
        </svg>
        Overview
      </a>
      <a href="/" target="_blank" rel="noopener noreferrer" className="hur-navlink">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
        </svg>
        View website
      </a>
    </div>
  )
}

export function AdminIcon() {
  return (
    <div
      style={{
        fontFamily: 'Chillax, sans-serif',
        fontWeight: 700,
        fontSize: 22,
        letterSpacing: '-0.04em',
        whiteSpace: 'nowrap',
        lineHeight: 1,
      }}
    >
      h<em style={{ color: '#ee6018', fontStyle: 'normal', display: 'inline' }}>.</em>
    </div>
  )
}
