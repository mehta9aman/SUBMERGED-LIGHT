export const CATEGORIES = [
  'Reef Fishes',
  'Coral Communities',
  'Macro & Marine Invertebrates',
  'Sea Turtles',
  'Sharks & Rays',
  'Underwater Landscapes',
] as const

export type Category = (typeof CATEGORIES)[number]

export type BlobAccess = 'public' | 'private'

export interface StoredImage {
  pathname: string
  url: string
  access: BlobAccess
  width: number
  height: number
}

export interface PhotoMeta {
  title: string
  category: Category
  commonName: string
  scientificName: string
  location: string
  country: string
  year: number | null
  observation: string
}

export interface StoredPhoto extends StoredImage, PhotoMeta {
  id: string
  createdAt: string
}

export interface ImageView {
  src: string
  width: number
  height: number
}

export interface PhotoView extends ImageView, PhotoMeta {
  id: string
}

export interface SiteData {
  hero: ImageView | null
  photos: PhotoView[]
}
