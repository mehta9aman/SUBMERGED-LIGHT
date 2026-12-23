import { DIVE_COUNTRIES } from '@/lib/content'
import { SectionHeading } from './section-heading'
import { WorldMap } from './world-map'

export function DiveLog() {
  return (
    <section id="dive-log" aria-labelledby="dive-log-title" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
      <SectionHeading id="dive-log-title" kicker="Dive Log" title="Five countries, one ocean" />

      <div className="mt-12 flex items-baseline gap-5 border-y border-pearl/15 py-6">
        <span className="font-serif text-6xl font-light tabular-nums text-sunlit md:text-7xl">85</span>
        <span className="text-xs uppercase tracking-[0.22em] text-seafoam">Logged Recreational Dives</span>
      </div>

      <div className="mt-12 grid items-start gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <WorldMap />
        </div>
        <ul className="flex flex-col border-t border-pearl/15 lg:col-span-4">
          {DIVE_COUNTRIES.map((country) => (
            <li key={country.id} className="flex flex-col gap-1 border-b border-pearl/15 py-4">
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-sunlit">{country.name}</span>
              <span className="font-serif text-xl text-pearl">{country.sites.join(', ')}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
