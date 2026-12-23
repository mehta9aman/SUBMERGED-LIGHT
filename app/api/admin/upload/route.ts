import { handleUpload, type HandleUploadBody } from '@vercel/blob/client'
import { NextResponse } from 'next/server'
import { isAdmin, isSameOriginRequest } from '@/lib/admin-auth'
import { MAX_UPLOAD_BYTES, UPLOAD_CONTENT_TYPES, isBlobConfigured } from '@/lib/blob'

export async function POST(request: Request) {
  if (!isBlobConfigured()) {
    return NextResponse.json({ error: 'Blob storage is not connected.' }, { status: 503 })
  }

  let body: HandleUploadBody
  try {
    body = (await request.json()) as HandleUploadBody
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  // Only token generation is supported; metadata is saved through an authenticated server action.
  if (body?.type !== 'blob.generate-client-token') {
    return NextResponse.json({ error: 'Unsupported request.' }, { status: 400 })
  }
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  if (!(await isSameOriginRequest(request))) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  try {
    const result = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        if (!/^(photos|hero)\/[A-Za-z0-9._-]{1,120}$/.test(pathname)) {
          throw new Error('Invalid upload path')
        }
        return {
          allowedContentTypes: UPLOAD_CONTENT_TYPES,
          maximumSizeInBytes: MAX_UPLOAD_BYTES,
          addRandomSuffix: true,
          allowOverwrite: false,
        }
      },
    })
    return NextResponse.json(result)
  } catch (error) {
    console.error('Upload token error:', error)
    return NextResponse.json({ error: 'Upload could not be authorised.' }, { status: 400 })
  }
}
