import 'server-only'
import { Redis } from '@upstash/redis'
import type { ImageView, PhotoView, SiteData, StoredImage, StoredPhoto } from './types'

const PHOTOS_KEY = 'sl:photos'
const HERO_KEY = 'sl:hero'

const redisUrl = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL
const redisToken = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN

export const redis = redisUrl && redisToken ? new Redis({ url: redisUrl, token: redisToken }) : null

export const isRedisConfigured = () => redis !== null

type MemoryStore = { photos: StoredPhoto[]; hero: StoredImage | null }
const globalStore = globalThis as unknown as { __submergedLight?: MemoryStore }
const memory = (globalStore.__submergedLight ??= { photos: [], hero: null })

export async function getStoredPhotos(): Promise<StoredPhoto[]> {
  if (!redis) return memory.photos
  try {
    return (await redis.get<StoredPhoto[]>(PHOTOS_KEY)) ?? []
  } catch (error) {
    console.error('Failed to read photos from Redis:', error)
    return []
  }
}

export async function saveStoredPhotos(photos: StoredPhoto[]) {
  if (!redis) {
    memory.photos = photos
    return
  }
  await redis.set(PHOTOS_KEY, photos)
}

export async function getStoredHero(): Promise<StoredImage | null> {
  if (!redis) return memory.hero
  try {
    return (await redis.get<StoredImage>(HERO_KEY)) ?? null
  } catch (error) {
    console.error('Failed to read hero from Redis:', error)
    return null
  }
}

export async function saveStoredHero(hero: StoredImage | null) {
  if (!redis) {
    memory.hero = hero
    return
  }
  if (hero) await redis.set(HERO_KEY, hero)
  else await redis.del(HERO_KEY)
}

export function imageSrc(image: StoredImage) {
  return image.access === 'public' ? image.url : `/api/photo?p=${encodeURIComponent(image.pathname)}`
}

function toImageView(image: StoredImage): ImageView {
  return { src: imageSrc(image), width: image.width, height: image.height }
}

export function toPhotoView(photo: StoredPhoto): PhotoView {
  return {
    id: photo.id,
    ...toImageView(photo),
    title: photo.title,
    category: photo.category,
    commonName: photo.commonName,
    scientificName: photo.scientificName,
    location: photo.location,
    country: photo.country,
    year: photo.year,
    observation: photo.observation,
  }
}

export async function getSiteData(): Promise<SiteData> {
  const [hero, photos] = await Promise.all([getStoredHero(), getStoredPhotos()])
  return { hero: hero ? toImageView(hero) : null, photos: photos.map(toPhotoView) }
}

export async function isReferencedPathname(pathname: string) {
  const [hero, photos] = await Promise.all([getStoredHero(), getStoredPhotos()])
  return hero?.pathname === pathname || photos.some((photo) => photo.pathname === pathname)
}
