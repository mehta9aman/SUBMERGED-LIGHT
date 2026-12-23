import { get } from '@vercel/blob'
import { type NextRequest, NextResponse } from 'next/server'
import { isReferencedPathname } from '@/lib/storage'

const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif']

/** Serves published photographs from a private Blob store. Only pathnames referenced by the site are readable. */
export async function GET(request: NextRequest) {
  const pathname = request.nextUrl.searchParams.get('p')
  if (!pathname || !/^(photos|hero)\/[A-Za-z0-9._-]{1,160}$/.test(pathname)) {
    return new NextResponse('Not found', { status: 404 })
  }
  if (!(await isReferencedPathname(pathname))) {
    return new NextResponse('Not found', { status: 404 })
  }

  try {
    const result = await get(pathname, {
      access: 'private',
      ifNoneMatch: request.headers.get('if-none-match') ?? undefined,
    })
    if (!result) return new NextResponse('Not found', { status: 404 })

    if (result.statusCode === 304) {
      return new NextResponse(null, {
        status: 304,
        headers: { ETag: result.blob.etag, 'Cache-Control': 'public, max-age=3600, must-revalidate' },
      })
    }
    if (!IMAGE_TYPES.includes(result.blob.contentType)) {
      return new NextResponse('Not found', { status: 404 })
    }

    return new NextResponse(result.stream, {
      headers: {
        'Content-Type': result.blob.contentType,
        'X-Content-Type-Options': 'nosniff',
        ETag: result.blob.etag,
        'Cache-Control': 'public, max-age=3600, must-revalidate',
      },
    })
  } catch (error) {
    console.error('Error serving photo:', error)
    return new NextResponse('Not found', { status: 404 })
  }
}
