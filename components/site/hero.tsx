import Image from 'next/image'
import { STATS } from '@/lib/content'
import type { ImageView } from '@/lib/types'
import { PlaceholderFrame } from './placeholder-frame'

export function Hero({ hero }: { hero: ImageView | null }) {
  return (
    <section id="portfolio" aria-labelledby="hero-title" className="text-navy">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-28 md:px-10 lg:grid-cols-12 lg:gap-16 lg:pt-36">
        <div className="rise-in flex flex-col gap-7 lg:col-span-5">
          <div className="flex flex-col gap-4">
            <h1 id="hero-title" className="font-serif text-6xl font-light leading-[0.92] text-balance md:text-8xl">
              Submerged Light
            </h1>
            <p className="font-serif text-2xl italic md:text-3xl">Beyond the sunlit veil</p>
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] leading-relaxed">
            Underwater Photography | Marine Biodiversity | Natural History
          </p>
          <p className="max-w-md text-base leading-relaxed text-navy/85 text-pretty">
            Exploring marine biodiversity through underwater photography, recreational diving and a fascination with a
            whole new world on the same planet.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#gallery"
              className="bg-navy px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-pearl transition-colors hover:bg-cobalt"
            >
              Explore the Gallery
            </a>
            <a
              href="#about"
              className="border border-navy px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-navy transition-colors hover:bg-navy hover:text-pearl"
            >
              About the Photographer
            </a>
          </div>
        </div>

        <figure className="rise-in lg:col-span-7" style={{ animationDelay: '150ms' }}>
          {hero ? (
            <div className="border border-navy/30 p-2">
              <Image
                src={hero.src}
                alt="Featured underwater photograph by Aman Mehta"
                width={hero.width}
                height={hero.height}
                unoptimized
                priority
                className="h-auto max-h-[78vh] w-full object-contain"
              />
            </div>
          ) : (
            <PlaceholderFrame slot="Hero photograph" ratio="4 / 3" tone="light" />
          )}
        </figure>
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-20 md:px-10">
        <dl className="grid grid-cols-2 border-t border-navy/30 md:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2 border-b border-navy/20 py-6 pr-4 md:border-b-0">
              <dt className="order-2 text-xs uppercase tracking-[0.18em] leading-relaxed text-navy/85">{stat.label}</dt>
              <dd className="order-1 font-serif text-5xl font-light tabular-nums md:text-6xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
