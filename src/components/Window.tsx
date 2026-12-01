import type { CSSProperties, ReactNode } from 'react'

type WindowProps = {
  title?: ReactNode
  variant?: 'dark' | 'light'
  tilt?: number
  className?: string
  style?: CSSProperties
  bar?: ReactNode
  children: ReactNode
}

/** An OS-style window with traffic-light title bar. */
export function Window({ title, variant = 'dark', tilt = 0, className = '', style, bar, children }: WindowProps) {
  return (
    <div
      className={`win window window--${variant} ${className}`}
      style={{ '--tilt': `${tilt}deg`, ...style } as CSSProperties}
    >
      <div className="window__bar mono">
        {bar ?? (
          <>
            <TrafficLights />
            <span className="window__title">{title}</span>
          </>
        )}
      </div>
      {children}
    </div>
  )
}

export function TrafficLights() {
  return (
    <span className="lights" aria-hidden="true">
      <span style={{ background: '#FF5F57' }} />
      <span style={{ background: '#FEBC2E' }} />
      <span style={{ background: '#28C840' }} />
    </span>
  )
}
