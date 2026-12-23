import Image from 'next/image'
import { SUBJECTS } from '@/lib/content'
import type { PhotoView } from '@/lib/types'
import { PlaceholderFrame } from './placeholder-frame'
import { SectionHeading } from './section-heading'

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']

export function Subjects({ photos }: { photos: PhotoView[] }) {
  const used = new Set<string>()
  const plates = SUBJECTS.map((subject) => {
    const photo = photos.find((item) => item.category === subject.category && !used.has(item.id)) ?? null
    if (photo) used.add(photo.id)
    return { ...subject, photo }
  })

  return (
    <section aria-labelledby="subjects-title" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
      <SectionHeading id="subjects-title" kicker="Photographic Subjects" title="A natural-history journal" />

      <ol className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {plates.map((plate, index) => (
          <li key={plate.name} className="flex flex-col gap-4">
            <div className="flex items-baseline justify-between border-b border-pearl/20 pb-2 text-xs uppercase tracking-[0.2em] text-seafoam">
              <span>Plate {ROMAN[index]}</span>
              <span>{plate.category}</span>
            </div>
            {plate.photo ? (
              <div className="flex aspect-square items-center justify-center border border-pearl/15 bg-navy/40 p-2">
                <Image
                  src={plate.photo.src}
                  alt={plate.photo.title}
                  width={plate.photo.width}
                  height={plate.photo.height}
                  unoptimized
                  loading="lazy"
                  className="h-auto max-h-full w-auto max-w-full object-contain"
                />
              </div>
            ) : (
              <PlaceholderFrame slot={plate.name} ratio="1 / 1" />
            )}
            <h3 className="font-serif text-2xl leading-tight text-pearl">{plate.name}</h3>
            <p className="text-sm leading-relaxed text-seafoam text-pretty">{plate.note}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
