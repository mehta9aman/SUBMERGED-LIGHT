import { upload } from '@vercel/blob/client'
import type { BlobAccess } from '@/lib/types'

export const ACCEPTED_TYPES = 'image/jpeg,image/png,image/webp,image/avif'

function readDimensions(file: File) {
  return new Promise<{ width: number; height: number }>((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      resolve({ width: img.naturalWidth, height: img.naturalHeight })
      URL.revokeObjectURL(url)
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('This file could not be read as an image.'))
    }
    img.src = url
  })
}

function safeName(name: string) {
  return (
    name
      .replace(/[^a-zA-Z0-9._-]/g, '_')
      .replace(/^\.+/, '')
      .slice(-100) || 'photo.jpg'
  )
}

/** Uploads straight from the browser to Blob (bypassing the 4.5 MB function body limit) at full original quality. */
export async function uploadImage(file: File, folder: 'photos' | 'hero', access: BlobAccess) {
  const dimensions = await readDimensions(file)
  const blob = await upload(`${folder}/${safeName(file.name)}`, file, {
    access,
    handleUploadUrl: '/api/admin/upload',
    contentType: file.type,
    multipart: file.size > 8 * 1024 * 1024,
  })
  return { pathname: blob.pathname, ...dimensions }
}
