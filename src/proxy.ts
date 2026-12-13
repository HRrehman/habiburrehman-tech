import { NextResponse, type NextRequest } from 'next/server'

const CV_HOST = 'habiburrehman.cv'
const MAIN = 'https://habiburrehman.tech'
const PDF = '/cv/Habib-ur-Rehman-CV.pdf'

/**
 * habiburrehman.cv shows the CV:
 *   /            → the /cv page
 *   /pdf         → the PDF
 *   anything else (site pages) → the same path on habiburrehman.tech
 * Assets (/_next, fonts, images, the PDF itself) pass straight through.
 */
export function proxy(req: NextRequest) {
  const host = (req.headers.get('host') || '').toLowerCase().split(':')[0]
  if (host !== CV_HOST && host !== `www.${CV_HOST}`) return NextResponse.next()

  const { pathname, search } = req.nextUrl
  if (host.startsWith('www.')) return NextResponse.redirect(`https://${CV_HOST}${pathname}${search}`, 308)

  if (pathname === '/') return NextResponse.rewrite(new URL(`/cv-site${search}`, req.url))
  if (pathname === '/pdf' || pathname === '/download') return NextResponse.rewrite(new URL(PDF, req.url))
  if (pathname === '/cv') return NextResponse.redirect(`https://${CV_HOST}/`, 308)
  if (pathname.startsWith('/_next') || /\.[a-z0-9]{2,5}$/i.test(pathname)) return NextResponse.next()

  return NextResponse.redirect(`${MAIN}${pathname}${search}`, 308)
}

export const config = {
  matcher: ['/((?!api|admin|_next/static|_next/image).*)'],
}
