'use client'

import Image from 'next/image'
import { useMemo, useState } from 'react'
import { CATEGORIES, type Category, type PhotoView } from '@/lib/types'
import { cn } from '@/lib/utils'
import { Lightbox } from './lightbox'
import { PlaceholderFrame } from './placeholder-frame'
import { SectionHeading } from './section-heading'

const FILTERS = ['All', ...CATEGORIES] as const
type Filter = (typeof FILTERS)[number]

const PLACEHOLDER_RATIOS = ['4 / 5', '3 / 2', '1 / 1', '2 / 3', '4 / 3', '3 / 4']

export function Gallery({ photos }: { photos: PhotoView[] }) {
  const [filter, setFilter] = useState<Filter>('All')
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const visible = useMemo(
    () => (filter === 'All' ? photos : photos.filter((photo) => photo.category === filter)),
    [photos, filter],
  )

  const placeholders: Category[] = filter === 'All' ? [...CATEGORIES] : [filter]

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
      <SectionHeading id="gallery-title" kicker="Photography Gallery" title="Field notes in light">
        <p className="max-w-xl text-base leading-relaxed text-seafoam text-pretty">
          Each photograph is shown at its original proportions, exactly as developed. Select any image to view it
          with its natural-history notes.
        </p>
      </SectionHeading>

      <div role="group" aria-label="Filter photographs by category" className="mt-12 flex flex-wrap gap-2">
        {FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
            className={cn(
              'border px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] transition-colors',
              filter === item
                ? 'border-sunlit bg-sunlit text-navy'
                : 'border-pearl/25 text-seafoam hover:border-pearl/60 hover:text-pearl',
            )}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mt-10 columns-1 gap-6 sm:columns-2 lg:columns-3">
        {visible.length > 0
          ? visible.map((photo, index) => (
              <figure key={photo.id} className="mb-6 break-inside-avoid">
                <button
                  type="button"
                  onClick={() => setOpenIndex(index)}
                  className="group block w-full text-left"
                  aria-label={`Open ${photo.title}`}
                >
                  <span className="block overflow-hidden border border-pearl/15 transition-colors group-hover:border-pearl/50">
                    <Image
                      src={photo.src}
                      alt={photo.commonName ? `${photo.title} — ${photo.commonName}` : photo.title}
                      width={photo.width}
                      height={photo.height}
                      unoptimized
                      loading="lazy"
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="h-auto w-full transition-opacity duration-500 group-hover:opacity-90"
                    />
                  </span>
                  <figcaption className="flex items-baseline justify-between gap-4 pt-3">
                    <span className="font-serif text-lg leading-snug text-pearl">{photo.title}</span>
                    <span className="shrink-0 text-xs uppercase tracking-[0.16em] text-seafoam">
                      {[photo.country, photo.year].filter(Boolean).join(' · ')}
                    </span>
                  </figcaption>
                </button>
              </figure>
            ))
          : placeholders.map((category, index) => (
              <div key={category} className="mb-6 break-inside-avoid">
                <PlaceholderFrame slot={category} ratio={PLACEHOLDER_RATIOS[index % PLACEHOLDER_RATIOS.length]} />
              </div>
            ))}
      </div>

      {openIndex !== null && visible[openIndex] && (
        <Lightbox
          photos={visible}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onNavigate={(next) => setOpenIndex((next + visible.length) % visible.length)}
        />
      )}
    </section>
  )
}
