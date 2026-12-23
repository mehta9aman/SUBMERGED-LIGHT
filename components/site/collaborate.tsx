import { CONTACT } from '@/lib/content'

export function Collaborate() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
      <div className="flex flex-col gap-10 border-t border-pearl/15 pt-14">
        <div className="flex items-center gap-4 text-xs uppercase tracking-[0.28em] text-seafoam">
          <span aria-hidden="true" className="h-px w-12 bg-pearl/30" />
          <span>Internship &amp; Collaboration</span>
        </div>
        <h2
          id="contact-title"
          className="max-w-5xl font-serif text-5xl font-light leading-[1.02] text-pearl text-balance md:text-7xl"
        >
          {"Let's explore the underwater world together."}
        </h2>
        <p className="max-w-2xl text-lg leading-relaxed text-seafoam text-pretty">
          Interested in marine biodiversity, underwater documentation and conservation research? I welcome
          opportunities to connect with marine scientists, research organisations, conservation initiatives and
          underwater photography enthusiasts.
        </p>
        <p className="inline-flex w-fit items-center gap-3 border border-sunlit px-4 py-3 text-sm text-pearl">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-sunlit" />
          Available for an eight-week marine research internship during May–June 2027.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={`mailto:${CONTACT.email}`}
            className="bg-sunlit px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-navy transition-colors hover:bg-pearl"
          >
            Email
          </a>
          <a
            href={CONTACT.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-pearl/40 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-pearl transition-colors hover:border-pearl"
          >
            LinkedIn
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-pearl/10">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-12 text-xs uppercase tracking-[0.22em] text-seafoam md:flex-row md:items-center md:justify-between md:px-10">
        <p className="font-semibold text-pearl">Aman Mehta</p>
        <p className="leading-relaxed">Underwater Photography | Marine Biodiversity | Natural History</p>
        <p className="normal-case tracking-normal">© 2027 Aman Mehta. All rights reserved.</p>
      </div>
    </footer>
  )
}
