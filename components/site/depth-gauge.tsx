'use client'

import { useEffect, useRef, useState } from 'react'

const MAX_DEPTH = 40
const MAJOR_TICKS = [0, 10, 20, 30, 40]
const MINOR_TICKS = Array.from({ length: MAX_DEPTH / 2 + 1 }, (_, i) => i * 2)

function scrollProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight
  return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
}

export function DepthGauge() {
  const [progress, setProgress] = useState(0)
  const trackRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setProgress(scrollProgress()))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const scrollToPointer = (clientY: number) => {
    const track = trackRef.current
    if (!track) return
    const rect = track.getBoundingClientRect()
    const ratio = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height))
    const max = document.documentElement.scrollHeight - window.innerHeight
    window.scrollTo({ top: ratio * max, behavior: 'instant' })
  }

  const onKeyDown = (event: React.KeyboardEvent) => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    const step = max / MAX_DEPTH
    const moves: Record<string, number> = {
      ArrowDown: window.scrollY + step,
      ArrowUp: window.scrollY - step,
      PageDown: window.scrollY + step * 5,
      PageUp: window.scrollY - step * 5,
      Home: 0,
      End: max,
    }
    if (event.key in moves) {
      event.preventDefault()
      window.scrollTo({ top: moves[event.key] })
    }
  }

  const depth = progress * MAX_DEPTH

  return (
    <div className="fixed inset-y-0 right-0 z-40 hidden w-12 items-center justify-end py-24 pr-1 md:flex">
      <div
        ref={trackRef}
        role="scrollbar"
        aria-controls="main-content"
        aria-orientation="vertical"
        aria-label="Depth"
        aria-valuemin={0}
        aria-valuemax={MAX_DEPTH}
        aria-valuenow={Math.round(depth)}
        aria-valuetext={`${Math.round(depth)} metres`}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={(event) => {
          dragging.current = true
          event.currentTarget.setPointerCapture(event.pointerId)
          scrollToPointer(event.clientY)
        }}
        onPointerMove={(event) => {
          if (dragging.current) scrollToPointer(event.clientY)
        }}
        onPointerUp={() => {
          dragging.current = false
        }}
        onPointerCancel={() => {
          dragging.current = false
        }}
        className="relative h-full w-10 cursor-ns-resize touch-none select-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-sunlit"
      >
        <div aria-hidden="true" className="absolute inset-y-0 right-3 w-px bg-pearl/25" />

        {MINOR_TICKS.map((tick) => {
          const major = tick % 10 === 0
          return (
            <div
              key={tick}
              aria-hidden="true"
              className="absolute right-3 flex -translate-y-1/2 items-center"
              style={{ top: `${(tick / MAX_DEPTH) * 100}%` }}
            >
              {major && (
                <span className="mr-1.5 text-[10px] font-medium tabular-nums tracking-wider text-pearl/70">
                  {tick}
                </span>
              )}
              <span className={major ? 'h-px w-3 bg-pearl/60' : 'h-px w-1.5 bg-pearl/30'} />
            </div>
          )
        })}

        <div
          aria-hidden="true"
          className="absolute right-0 flex -translate-y-1/2 items-center gap-1.5"
          style={{ top: `${progress * 100}%` }}
        >
          <span className="bg-navy/70 px-1.5 py-0.5 text-[10px] font-semibold tabular-nums tracking-wider text-pearl backdrop-blur-sm">
            {depth.toFixed(0)}m
          </span>
          <span className="h-2 w-2 rotate-45 border border-sunlit bg-sunlit/40" />
        </div>
      </div>
    </div>
  )
}
