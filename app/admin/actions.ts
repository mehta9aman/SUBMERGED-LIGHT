'use server'

import { randomUUID } from 'node:crypto'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import {
  allowLoginAttempt,
  createSession,
  destroySession,
  isAdminConfigured,
  requireAdmin,
  verifyPassword,
} from '@/lib/admin-auth'
import { deleteBlob, getBlobAccess, verifyUploadedBlob } from '@/lib/blob'
import { getStoredHero, getStoredPhotos, saveStoredHero, saveStoredPhotos } from '@/lib/storage'
import { CATEGORIES, type Category, type PhotoMeta, type StoredPhoto } from '@/lib/types'

export type ActionResult = { ok: true } | { ok: false; error: string }

function refresh() {
  revalidatePath('/')
  revalidatePath('/admin')
}

function text(value: unknown, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function parseMeta(input: unknown): { ok: true; value: PhotoMeta } | { ok: false; error: string } {
  if (!input || typeof input !== 'object') return { ok: false, error: 'Invalid photo details.' }
  const raw = input as Record<string, unknown>

  const title = text(raw.title, 120)
  if (!title) return { ok: false, error: 'Title is required.' }

  if (typeof raw.category !== 'string' || !CATEGORIES.includes(raw.category as Category)) {
    return { ok: false, error: 'Choose a valid category.' }
  }

  let year: number | null = null
  if (raw.year !== null && raw.year !== undefined && raw.year !== '') {
    const parsed = Number(raw.year)
    const maxYear = new Date().getFullYear() + 1
    if (!Number.isInteger(parsed) || parsed < 1950 || parsed > maxYear) {
      return { ok: false, error: `Year must be between 1950 and ${maxYear}.` }
    }
    year = parsed
  }

  return {
    ok: true,
    value: {
      title,
      category: raw.category as Category,
      commonName: text(raw.commonName, 120),
      scientificName: text(raw.scientificName, 160),
      location: text(raw.location, 120),
      country: text(raw.country, 80),
      year,
      observation: text(raw.observation, 2000),
    },
  }
}

function parseDimension(value: unknown) {
  const n = Number(value)
  return Number.isInteger(n) && n > 0 && n <= 30000 ? n : null
}

function errorResult(error: unknown): ActionResult {
  if (error instanceof Error && error.message === 'Unauthorized') {
    return { ok: false, error: 'Your session has expired. Please sign in again.' }
  }
  console.error('Admin action failed:', error)
  return { ok: false, error: 'Something went wrong. Please try again.' }
}

export async function login(_prev: { error: string } | null, formData: FormData) {
  if (!isAdminConfigured()) return { error: 'Admin access is not configured yet.' }
  if (!(await allowLoginAttempt())) return { error: 'Too many attempts. Please wait 15 minutes.' }
  const password = formData.get('password')
  if (typeof password !== 'string' || !verifyPassword(password)) {
    return { error: 'Incorrect password.' }
  }
  await createSession()
  redirect('/admin')
}

export async function logout() {
  await destroySession()
  redirect('/admin')
}

export async function addPhoto(input: {
  pathname: string
  width: number
  height: number
  meta: unknown
}): Promise<ActionResult> {
  try {
    await requireAdmin()
    const meta = parseMeta(input?.meta)
    if (!meta.ok) return meta
    const width = parseDimension(input?.width)
    const height = parseDimension(input?.height)
    if (!width || !height) return { ok: false, error: 'Could not read the image dimensions.' }

    const access = await getBlobAccess()
    const blob = typeof input?.pathname === 'string' ? await verifyUploadedBlob(input.pathname, 'photos/') : null
    if (!access || !blob) return { ok: false, error: 'The uploaded file could not be verified.' }

    const photos = await getStoredPhotos()
    const photo: StoredPhoto = {
      id: randomUUID(),
      pathname: blob.pathname,
      url: blob.url,
      access,
      width,
      height,
      ...meta.value,
      createdAt: new Date().toISOString(),
    }
    await saveStoredPhotos([photo, ...photos])
    refresh()
    return { ok: true }
  } catch (error) {
    return errorResult(error)
  }
}

export async function updatePhoto(id: string, metaInput: unknown): Promise<ActionResult> {
  try {
    await requireAdmin()
    const meta = parseMeta(metaInput)
    if (!meta.ok) return meta
    const photos = await getStoredPhotos()
    const index = photos.findIndex((photo) => photo.id === id)
    if (index === -1) return { ok: false, error: 'Photo not found.' }
    photos[index] = { ...photos[index], ...meta.value }
    await saveStoredPhotos(photos)
    refresh()
    return { ok: true }
  } catch (error) {
    return errorResult(error)
  }
}

export async function movePhoto(id: string, direction: 'up' | 'down'): Promise<ActionResult> {
  try {
    await requireAdmin()
    const photos = await getStoredPhotos()
    const index = photos.findIndex((photo) => photo.id === id)
    const target = direction === 'up' ? index - 1 : index + 1
    if (index === -1 || target < 0 || target >= photos.length) return { ok: true }
    ;[photos[index], photos[target]] = [photos[target], photos[index]]
    await saveStoredPhotos(photos)
    refresh()
    return { ok: true }
  } catch (error) {
    return errorResult(error)
  }
}

export async function deletePhoto(id: string): Promise<ActionResult> {
  try {
    await requireAdmin()
    const photos = await getStoredPhotos()
    const photo = photos.find((item) => item.id === id)
    if (!photo) return { ok: false, error: 'Photo not found.' }
    await saveStoredPhotos(photos.filter((item) => item.id !== id))
    await deleteBlob(photo.url)
    refresh()
    return { ok: true }
  } catch (error) {
    return errorResult(error)
  }
}

export async function setHero(input: { pathname: string; width: number; height: number }): Promise<ActionResult> {
  try {
    await requireAdmin()
    const width = parseDimension(input?.width)
    const height = parseDimension(input?.height)
    if (!width || !height) return { ok: false, error: 'Could not read the image dimensions.' }
    const access = await getBlobAccess()
    const blob = typeof input?.pathname === 'string' ? await verifyUploadedBlob(input.pathname, 'hero/') : null
    if (!access || !blob) return { ok: false, error: 'The uploaded file could not be verified.' }

    const previous = await getStoredHero()
    await saveStoredHero({ pathname: blob.pathname, url: blob.url, access, width, height })
    if (previous && previous.pathname !== blob.pathname) await deleteBlob(previous.url)
    refresh()
    return { ok: true }
  } catch (error) {
    return errorResult(error)
  }
}

export async function removeHero(): Promise<ActionResult> {
  try {
    await requireAdmin()
    const previous = await getStoredHero()
    await saveStoredHero(null)
    if (previous) await deleteBlob(previous.url)
    refresh()
    return { ok: true }
  } catch (error) {
    return errorResult(error)
  }
}
