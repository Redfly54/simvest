export { auth as proxy } from '@/lib/auth'

export const config = {
  matcher: ['/dashboard/:path*', '/simulation/:path*', '/results/:path*'],
}
