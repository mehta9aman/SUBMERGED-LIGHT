import { cn } from '@/lib/utils'

export function SectionHeading({
  kicker,
  title,
  id,
  className,
  children,
}: {
  kicker: string
  title: string
  id?: string
  className?: string
  children?: React.ReactNode
}) {
  return (
    <header className={cn('flex flex-col gap-5', className)}>
      <div className="flex items-center gap-4 text-xs uppercase tracking-[0.28em] text-seafoam">
        <span aria-hidden="true" className="h-px w-12 bg-pearl/30" />
        <span>{kicker}</span>
      </div>
      <h2 id={id} className="font-serif text-4xl font-light leading-[1.05] text-pearl text-balance md:text-6xl">
        {title}
      </h2>
      {children}
    </header>
  )
}
