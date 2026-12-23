import type { Metadata } from 'next'
import { AdminDashboard } from '@/components/admin/admin-dashboard'
import { LoginForm } from '@/components/admin/login-form'
import { isAdmin, isAdminConfigured } from '@/lib/admin-auth'
import { getBlobAccess, isBlobConfigured } from '@/lib/blob'
import { getStoredHero, getStoredPhotos, imageSrc, isRedisConfigured, toPhotoView } from '@/lib/storage'

export const metadata: Metadata = {
  title: 'Admin — Submerged Light',
  robots: { index: false, follow: false },
}

export default async function AdminPage() {
  const configured = isAdminConfigured()
  const signedIn = configured && (await isAdmin())

  if (!signedIn) {
    return (
      <main className="flex min-h-dvh items-center justify-center bg-navy px-5 py-16">
        <LoginForm configured={configured} />
      </main>
    )
  }

  const [hero, photos, blobAccess] = await Promise.all([getStoredHero(), getStoredPhotos(), getBlobAccess()])

  return (
    <main className="min-h-dvh bg-navy">
      <AdminDashboard
        hero={hero ? { src: imageSrc(hero), width: hero.width, height: hero.height } : null}
        photos={photos.map(toPhotoView)}
        blobAccess={blobAccess}
        status={{ blob: isBlobConfigured(), redis: isRedisConfigured() }}
      />
    </main>
  )
}
