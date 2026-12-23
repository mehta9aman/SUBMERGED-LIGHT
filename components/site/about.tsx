import { BIO, CERTIFICATIONS, GEAR, PROFILE } from '@/lib/content'
import { SectionHeading } from './section-heading'

function DefinitionRows({ rows }: { rows: { term: string; detail: string }[] }) {
  return (
    <dl className="flex flex-col border-t border-pearl/15">
      {rows.map((row) => (
        <div key={row.term} className="flex flex-col gap-1 border-b border-pearl/15 py-4 sm:flex-row sm:gap-6">
          <dt className="w-36 shrink-0 text-xs uppercase tracking-[0.18em] text-seafoam">{row.term}</dt>
          <dd className="text-sm leading-relaxed text-pearl">{row.detail}</dd>
        </div>
      ))}
    </dl>
  )
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
      <SectionHeading id="about-title" kicker="About the Photographer" title="The eye behind the lens" />

      <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col gap-6 lg:col-span-7">
          {BIO.map((paragraph, index) => (
            <p
              key={index}
              className={
                index === 0
                  ? 'font-serif text-2xl font-light leading-snug text-pearl text-pretty md:text-3xl'
                  : 'text-base leading-relaxed text-seafoam text-pretty'
              }
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="flex flex-col gap-12 lg:col-span-5">
          <DefinitionRows rows={PROFILE} />
          <div className="flex flex-col gap-4">
            <h3 className="text-xs uppercase tracking-[0.24em] text-sunlit">Gear &amp; Workflow</h3>
            <DefinitionRows rows={GEAR} />
          </div>
        </div>
      </div>

      <div className="mt-24 flex flex-col gap-10">
        <div className="flex flex-col gap-3">
          <p className="text-xs uppercase tracking-[0.24em] text-sunlit">Qualifications</p>
          <h3 className="font-serif text-3xl font-light text-pearl md:text-4xl">Diving certifications</h3>
        </div>
        <div className="grid gap-10 md:grid-cols-2">
          {CERTIFICATIONS.map((group) => (
            <div key={group.agency} className="flex flex-col gap-5 border border-pearl/15 p-6 md:p-8">
              <div className="flex flex-col gap-1">
                <p className="font-serif text-4xl text-pearl">{group.agency}</p>
                <p className="text-xs uppercase tracking-[0.16em] text-seafoam">{group.agencyName}</p>
              </div>
              <ul className="flex flex-col border-t border-pearl/15">
                {group.items.map((item) => (
                  <li key={item.title} className="flex items-baseline justify-between gap-6 border-b border-pearl/15 py-3">
                    <span className="text-sm text-pearl">{item.title}</span>
                    <span className="text-xs tabular-nums tracking-[0.16em] text-seafoam">{item.year}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
