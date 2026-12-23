import { APPROACH } from '@/lib/content'
import { SectionHeading } from './section-heading'

export function Approach() {
  return (
    <section aria-labelledby="approach-title" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
      <SectionHeading
        id="approach-title"
        kicker="Photographic Approach"
        title="Photography as a portal into marine biodiversity"
      >
        <p className="max-w-2xl text-base leading-relaxed text-seafoam text-pretty">
          My photographs so far are the work of a recreational diver rather than formal scientific surveys. The
          aspiration is to develop this practice, step by step, toward structured scientific documentation.
        </p>
      </SectionHeading>

      <div className="mt-14 grid border-l border-t border-pearl/15 sm:grid-cols-2 lg:grid-cols-3">
        {APPROACH.map((item) => (
          <article key={item.title} className="flex flex-col gap-4 border-b border-r border-pearl/15 p-6 md:p-8">
            <h3 className="font-serif text-2xl leading-tight text-pearl text-balance">{item.title}</h3>
            <p className="text-sm leading-relaxed text-seafoam text-pretty">{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
