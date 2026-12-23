'use client'

import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useRef } from 'react'
import type { PhotoView } from '@/lib/types'

export function Lightbox({
  photos,
  index,
  onClose,
  onNavigate,
}: {
  photos: PhotoView[]
  index: number
  onClose: () => void
  onNavigate: (index: number) => void
}) {
  const photo = photos[index]
  const closeRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      else if (event.key === 'ArrowRight') onNavigate(index + 1)
      else if (event.key === 'ArrowLeft') onNavigate(index - 1)
      else if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>('button')
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, onClose, onNavigate])

  const details = [
    { term: 'Common name', detail: photo.commonName },
    { term: 'Scientific name', detail: photo.scientificName, italic: true },
    { term: 'Dive location', detail: photo.location },
    { term: 'Country', detail: photo.country },
    { term: 'Year', detail: photo.year ? String(photo.year) : '' },
  ].filter((item) => item.detail)

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex flex-col bg-midnight text-pearl lg:flex-row"
    >
      <div className="relative flex min-h-0 flex-1 items-center justify-center p-4 md:p-10">
        <Image
          key={photo.id}
          src={photo.src}
          alt={photo.commonName ? `${photo.title} — ${photo.commonName}` : photo.title}
          width={photo.width}
          height={photo.height}
          unoptimized
          className="h-auto max-h-full w-auto max-w-full object-contain"
          style={{ maxHeight: 'calc(100dvh - 5rem)' }}
        />
      </div>

      <aside className="flex max-h-[45dvh] shrink-0 flex-col gap-6 overflow-y-auto border-t border-pearl/15 bg-navy p-6 md:p-8 lg:max-h-none lg:w-96 lg:border-l lg:border-t-0">
        <div className="flex items-center justify-between">
          <p className="text-xs uppercase tracking-[0.24em] text-sunlit">{photo.category}</p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="-mr-2 p-2 text-seafoam transition-colors hover:text-pearl"
          >
            <X className="size-5" aria-hidden="true" />
            <span className="sr-only">Close</span>
          </button>
        </div>

        <h3 id="lightbox-title" className="font-serif text-3xl font-light leading-tight text-balance">
          {photo.title}
        </h3>

        {details.length > 0 && (
          <dl className="flex flex-col border-t border-pearl/15">
            {details.map((item) => (
              <div key={item.term} className="flex items-baseline justify-between gap-6 border-b border-pearl/15 py-3">
                <dt className="text-xs uppercase tracking-[0.16em] text-seafoam">{item.term}</dt>
                <dd className={item.italic ? 'text-right font-serif text-lg italic' : 'text-right text-sm'}>
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {photo.observation && (
          <div className="flex flex-col gap-2">
            <p className="text-xs uppercase tracking-[0.16em] text-seafoam">Natural-history observation</p>
            <p className="text-sm leading-relaxed text-pearl/90 text-pretty">{photo.observation}</p>
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-4 border-t border-pearl/15 pt-5">
          <button
            type="button"
            onClick={() => onNavigate(index - 1)}
            className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-seafoam transition-colors hover:text-pearl"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Previous
          </button>
          <span className="text-xs tabular-nums text-seafoam">
            {index + 1} / {photos.length}
          </span>
          <button
            type="button"
            onClick={() => onNavigate(index + 1)}
            className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-seafoam transition-colors hover:text-pearl"
          >
            Next
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </aside>
    </div>
  )
}
