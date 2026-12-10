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
