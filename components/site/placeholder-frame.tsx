import { cn } from '@/lib/utils'

export function PlaceholderFrame({
  slot,
  ratio = '4 / 5',
  tone = 'dark',
  className,
}: {
  slot: string
  ratio?: string
  tone?: 'light' | 'dark'
  className?: string
}) {
  const light = tone === 'light'
  return (
    <div
      role="img"
      aria-label={`${slot} — photograph not yet uploaded`}
      style={{ aspectRatio: ratio }}
      className={cn(
        'relative flex w-full flex-col items-center justify-center gap-3 border p-6 text-center',
        light ? 'border-navy/40 text-navy' : 'border-pearl/25 text-seafoam',
        className,
      )}
    >
      {(['top-2 left-2 border-t border-l', 'top-2 right-2 border-t border-r', 'bottom-2 left-2 border-b border-l', 'bottom-2 right-2 border-b border-r'] as const).map(
        (corner) => (
          <span
            key={corner}
            aria-hidden="true"
            className={cn('absolute size-4', corner, light ? 'border-navy/70' : 'border-pearl/60')}
          />
        ),
      )}
      <span aria-hidden="true" className={cn('h-px w-10', light ? 'bg-navy/50' : 'bg-pearl/40')} />
      <p className={cn('font-serif text-xl italic leading-tight', light ? 'text-navy' : 'text-pearl')}>{slot}</p>
      <p className="max-w-56 text-xs uppercase tracking-[0.2em] leading-relaxed">Upload via /admin</p>
    </div>
  )
}
