import type { CSSProperties, PointerEvent, ReactNode } from 'react'

type GlassCardProps = {
  as?: 'article' | 'div' | 'section'
  className?: string
  /** "r g b" triplet used for the card's colour glow. */
  tint?: string
  children: ReactNode
}

/** Frosted glass surface with a specular highlight that follows the pointer. */
export function GlassCard({ as: Tag = 'div', className = '', tint, children }: GlassCardProps) {
  function onPointerMove(event: PointerEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <Tag
      className={`glass glass-card ${className}`}
      style={tint ? ({ '--tint': tint } as CSSProperties) : undefined}
      onPointerMove={onPointerMove}
    >
      {children}
    </Tag>
  )
}
