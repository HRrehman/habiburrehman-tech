import { ButtonLink } from '@/components/ui'

export default function NotFound() {
  return (
    <section className="not-found on-dark">
      <div>
        <strong>404</strong>
        <h1 style={{ fontSize: 'clamp(30px, 4vw, 48px)' }}>This page took a wrong turn.</h1>
        <p style={{ margin: '16px auto 34px', maxWidth: 480, color: 'var(--muted-dark)' }}>
          The page you’re looking for doesn’t exist or has moved. Let’s get you back on track.
        </p>
        <ButtonLink href="/">Back to Home</ButtonLink>
      </div>
    </section>
  )
}
