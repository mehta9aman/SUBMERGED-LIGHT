import 'server-only'
import { del, head, put } from '@vercel/blob'
import type { BlobAccess } from './types'

export const isBlobConfigured = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN)

export const UPLOAD_CONTENT_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif']
export const MAX_UPLOAD_BYTES = 40 * 1024 * 1024

let cachedAccess: BlobAccess | null = null

/** Blob stores are either public or private; uploads must match. Probe once per instance. */
export async function getBlobAccess(): Promise<BlobAccess | null> {
  if (!isBlobConfigured()) return null
  if (cachedAccess) return cachedAccess
  for (const access of ['public', 'private'] as const) {
    try {
      await put('system/access-probe.txt', 'ok', {
        access,
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: 'text/plain',
      })
      cachedAccess = access
      return access
    } catch {
      // Mismatched access type for this store; try the other.
    }
  }
  return null
}

export async function verifyUploadedBlob(pathname: string, prefix: 'photos/' | 'hero/') {
  if (!new RegExp(`^${prefix}[A-Za-z0-9._-]{1,160}$`).test(pathname)) return null
  try {
    const meta = await head(pathname)
    if (!UPLOAD_CONTENT_TYPES.includes(meta.contentType)) return null
    return { pathname: meta.pathname, url: meta.url }
  } catch {
    return null
  }
}

export async function deleteBlob(url: string) {
  if (!isBlobConfigured()) return
  try {
    await del(url)
  } catch (error) {
    console.error('Failed to delete blob:', error)
  }
}
