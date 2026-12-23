'use client'

import { ArrowDown, ArrowUp } from 'lucide-react'
import Image from 'next/image'
import { useRef, useState, useTransition } from 'react'
import {
  type ActionResult,
  addPhoto,
  deletePhoto,
  logout,
  movePhoto,
  removeHero,
  setHero,
  updatePhoto,
} from '@/app/admin/actions'
import type { BlobAccess, ImageView, PhotoView } from '@/lib/types'
import { EMPTY_META, type MetaDraft, PhotoFields, toDraft } from './photo-fields'
import { ACCEPTED_TYPES, uploadImage } from './upload-image'

type Status = { blob: boolean; redis: boolean }

const primaryButton =
  'bg-sunlit px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-navy transition-opacity disabled:opacity-50'
const ghostButton =
  'border border-pearl/30 px-4 py-2.5 text-xs uppercase tracking-[0.18em] text-pearl transition-colors hover:border-pearl disabled:opacity-40'

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-6 border border-pearl/15 p-6 md:p-8">
      <h2 className="font-serif text-3xl font-light text-pearl">{title}</h2>
      {children}
    </section>
  )
}

function Message({ result }: { result: { kind: 'error' | 'success'; text: string } | null }) {
  if (!result) return null
  return (
    <p role="status" className={result.kind === 'error' ? 'text-sm text-destructive' : 'text-sm text-sunlit'}>
      {result.text}
    </p>
  )
}

function useFeedback() {
  const [message, setMessage] = useState<{ kind: 'error' | 'success'; text: string } | null>(null)
  const report = (result: ActionResult, success: string) =>
    setMessage(result.ok ? { kind: 'success', text: success } : { kind: 'error', text: result.error })
  const fail = (error: unknown) =>
    setMessage({ kind: 'error', text: error instanceof Error ? error.message : 'Upload failed.' })
  return { message, report, fail, clear: () => setMessage(null) }
}

export function AdminDashboard({
  hero,
  photos,
  blobAccess,
  status,
}: {
  hero: ImageView | null
  photos: PhotoView[]
  blobAccess: BlobAccess | null
  status: Status
}) {
  const uploadsReady = status.blob && blobAccess !== null

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-10 px-5 py-12 md:px-10">
      <header className="flex flex-wrap items-end justify-between gap-6 border-b border-pearl/15 pb-8">
        <div className="flex flex-col gap-2">
          <p className="text-xs uppercase tracking-[0.28em] text-sunlit">Submerged Light</p>
          <h1 className="font-serif text-5xl font-light text-pearl">Admin</h1>
        </div>
        <div className="flex items-center gap-3">
          <a href="/" className={ghostButton}>
            View site
          </a>
          <form action={logout}>
            <button type="submit" className={ghostButton}>
              Sign out
            </button>
          </form>
        </div>
      </header>

      {(!uploadsReady || !status.redis) && (
        <div className="flex flex-col gap-2 border border-sunlit/60 p-5 text-sm leading-relaxed text-seafoam">
          {!uploadsReady && <p>Blob storage is not connected, so uploads are disabled.</p>}
          {!status.redis && (
            <p>Redis is not connected. Changes are kept in memory only and will be lost when the server restarts.</p>
          )}
        </div>
      )}

      <HeroPanel hero={hero} access={blobAccess} disabled={!uploadsReady} />
      <NewPhotoPanel access={blobAccess} disabled={!uploadsReady} />
      <PhotoListPanel photos={photos} />
    </div>
  )
}

function HeroPanel({ hero, access, disabled }: { hero: ImageView | null; access: BlobAccess | null; disabled: boolean }) {
  const [pending, startTransition] = useTransition()
  const { message, report, fail, clear } = useFeedback()
  const inputRef = useRef<HTMLInputElement>(null)

  const onFile = (file: File | undefined) => {
    if (!file || !access) return
    clear()
    startTransition(async () => {
      try {
        const uploaded = await uploadImage(file, 'hero', access)
        report(await setHero(uploaded), 'Hero photograph updated.')
      } catch (error) {
        fail(error)
      } finally {
        if (inputRef.current) inputRef.current.value = ''
      }
    })
  }

  return (
    <Panel title="Hero photograph">
      <div className="grid gap-6 md:grid-cols-2">
        {hero ? (
          <Image
            src={hero.src}
            alt="Current hero photograph"
            width={hero.width}
            height={hero.height}
            unoptimized
            className="h-auto w-full border border-pearl/15"
          />
        ) : (
          <div className="flex aspect-[4/3] items-center justify-center border border-dashed border-pearl/25 text-sm text-seafoam">
            No hero photograph yet
          </div>
        )}
        <div className="flex flex-col gap-4">
          <label htmlFor="hero-file" className="text-xs uppercase tracking-[0.16em] text-seafoam">
            {hero ? 'Replace hero image' : 'Upload hero image'}
          </label>
          <input
            ref={inputRef}
            id="hero-file"
            type="file"
            accept={ACCEPTED_TYPES}
            disabled={disabled || pending}
            onChange={(e) => onFile(e.target.files?.[0])}
            className="text-sm text-seafoam file:mr-4 file:border file:border-pearl/30 file:bg-transparent file:px-4 file:py-2 file:text-xs file:uppercase file:tracking-[0.16em] file:text-pearl"
          />
          <p className="text-xs leading-relaxed text-seafoam">
            JPEG, PNG, WebP or AVIF, up to 40 MB. Uploaded at full quality with no cropping or recompression.
          </p>
          {pending && <p className="text-sm text-seafoam">Uploading…</p>}
          <Message result={message} />
          {hero && (
            <button
              type="button"
              disabled={pending}
              onClick={() => {
                if (!confirm('Remove the hero photograph?')) return
                startTransition(async () => report(await removeHero(), 'Hero photograph removed.'))
              }}
              className={`${ghostButton} w-fit`}
            >
              Remove hero
            </button>
          )}
        </div>
      </div>
    </Panel>
  )
}

function NewPhotoPanel({ access, disabled }: { access: BlobAccess | null; disabled: boolean }) {
  const [file, setFile] = useState<File | null>(null)
  const [meta, setMeta] = useState<MetaDraft>(EMPTY_META)
  const [pending, startTransition] = useTransition()
  const { message, report, fail, clear } = useFeedback()
  const inputRef = useRef<HTMLInputElement>(null)

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!file || !access) return
    clear()
    startTransition(async () => {
      try {
        const uploaded = await uploadImage(file, 'photos', access)
        const result = await addPhoto({ ...uploaded, meta })
        report(result, 'Photograph added to the gallery.')
        if (result.ok) {
          setFile(null)
          setMeta((current) => ({ ...EMPTY_META, category: current.category, country: current.country }))
          if (inputRef.current) inputRef.current.value = ''
        }
      } catch (error) {
        fail(error)
      }
    })
  }

  return (
    <Panel title="Add a photograph">
      <form onSubmit={onSubmit} className="flex flex-col gap-6">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="new-file" className="text-xs uppercase tracking-[0.16em] text-seafoam">
            Image file *
          </label>
          <input
            ref={inputRef}
            id="new-file"
            type="file"
            required
            accept={ACCEPTED_TYPES}
            disabled={disabled || pending}
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="text-sm text-seafoam file:mr-4 file:border file:border-pearl/30 file:bg-transparent file:px-4 file:py-2 file:text-xs file:uppercase file:tracking-[0.16em] file:text-pearl"
          />
        </div>
        <PhotoFields idPrefix="new" value={meta} onChange={setMeta} />
        <div className="flex flex-wrap items-center gap-4">
          <button type="submit" disabled={disabled || pending || !file} className={primaryButton}>
            {pending ? 'Uploading…' : 'Upload photograph'}
          </button>
          <Message result={message} />
        </div>
      </form>
    </Panel>
  )
}

function PhotoListPanel({ photos }: { photos: PhotoView[] }) {
  return (
    <Panel title={`Gallery (${photos.length})`}>
      {photos.length === 0 ? (
        <p className="text-sm text-seafoam">No photographs yet. Uploaded photographs appear here in display order.</p>
      ) : (
        <ol className="flex flex-col border-t border-pearl/15">
          {photos.map((photo, index) => (
            <PhotoRow key={photo.id} photo={photo} isFirst={index === 0} isLast={index === photos.length - 1} />
          ))}
        </ol>
      )}
    </Panel>
  )
}

function PhotoRow({ photo, isFirst, isLast }: { photo: PhotoView; isFirst: boolean; isLast: boolean }) {
  const [editing, setEditing] = useState(false)
  const [meta, setMeta] = useState<MetaDraft>(() => toDraft(photo))
  const [pending, startTransition] = useTransition()
  const { message, report } = useFeedback()

  const run = (action: () => Promise<ActionResult>, success: string) =>
    startTransition(async () => report(await action(), success))

  return (
    <li className="flex flex-col gap-5 border-b border-pearl/15 py-5">
      <div className="flex flex-wrap items-center gap-5">
        <Image
          src={photo.src}
          alt={photo.title}
          width={photo.width}
          height={photo.height}
          unoptimized
          className="h-20 w-auto max-w-32 border border-pearl/15 object-contain"
        />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="truncate font-serif text-xl text-pearl">{photo.title}</p>
          <p className="text-xs uppercase tracking-[0.14em] text-seafoam">
            {[photo.category, photo.country, photo.year].filter(Boolean).join(' · ')}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={pending || isFirst}
            onClick={() => run(() => movePhoto(photo.id, 'up'), 'Moved up.')}
            className={ghostButton}
          >
            <ArrowUp className="size-4" aria-hidden="true" />
            <span className="sr-only">Move {photo.title} up</span>
          </button>
          <button
            type="button"
            disabled={pending || isLast}
            onClick={() => run(() => movePhoto(photo.id, 'down'), 'Moved down.')}
            className={ghostButton}
          >
            <ArrowDown className="size-4" aria-hidden="true" />
            <span className="sr-only">Move {photo.title} down</span>
          </button>
          <button
            type="button"
            disabled={pending}
            onClick={() => {
              setMeta(toDraft(photo))
              setEditing((value) => !value)
            }}
            aria-expanded={editing}
            className={ghostButton}
          >
            {editing ? 'Cancel' : 'Edit'}
          </button>
          <button
            type="button"
            disabled={pending}
            onClick={() => {
              if (!confirm(`Delete "${photo.title}"? This cannot be undone.`)) return
              run(() => deletePhoto(photo.id), 'Deleted.')
            }}
            className={`${ghostButton} hover:border-destructive hover:text-destructive`}
          >
            Delete
          </button>
        </div>
      </div>

      {editing && (
        <form
          onSubmit={(event) => {
            event.preventDefault()
            startTransition(async () => {
              const result = await updatePhoto(photo.id, meta)
              report(result, 'Details saved.')
              if (result.ok) setEditing(false)
            })
          }}
          className="flex flex-col gap-5"
        >
          <PhotoFields idPrefix={`edit-${photo.id}`} value={meta} onChange={setMeta} />
          <button type="submit" disabled={pending} className={`${primaryButton} w-fit`}>
            {pending ? 'Saving…' : 'Save details'}
          </button>
        </form>
      )}
      <Message result={message} />
    </li>
  )
}
