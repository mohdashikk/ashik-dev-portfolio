import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { ACCENT, CYAN, LILAC, YELLOW, bootLines } from '../data'

const STEPS = bootLines.length
const TAG_COLOR = { ok: ACCENT, boot: LILAC, wait: YELLOW }
const CREW: [string, string, number, string][] = [
  ['Scout', ACCENT, 4, 'phase 1'],
  ['Scribe', LILAC, 4, 'phase 1'],
  ['Shipper', CYAN, 5, 'phase 2'],
  ['Watchdog', YELLOW, 5, 'phase 3'],
]

/** Boot splash that plays before the desktop, then calls onDone. */
export function Splash({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const timers = useRef<number[]>([])

  useEffect(() => {
    const interval = window.setInterval(() => {
      setStep((s) => Math.min(STEPS, s + 1))
    }, 420)
    return () => window.clearInterval(interval)
  }, [])

  useEffect(() => {
    if (step < STEPS) return
    const t1 = window.setTimeout(() => {
      setLeaving(true)
      const t2 = window.setTimeout(onDone, 500)
      timers.current.push(t2)
    }, 700)
    timers.current.push(t1)
    const list = timers.current
    return () => list.forEach(window.clearTimeout)
  }, [step, onDone])

  const pct = `${Math.min(100, Math.round((step / STEPS) * 100))}%`
  const status = step >= STEPS ? 'ready' : step >= 4 ? 'waking agents' : 'booting'

  return (
    <div className="splash dots mono" style={{ opacity: leaving ? 0 : 1 }} role="dialog" aria-label="Boot sequence">
      <div className="splash__top">
        <span className="brand"><span className="dot" />AshOS v2.6</span>
        <button type="button" className="pill-btn" onClick={onDone}>Skip intro →</button>
      </div>

      <div className="splash__center">
        <div>
          <div className="splash__prompt">ashik@ashikos:~$ ./boot</div>
          <div className="disp splash__name">
            ASHIK<br />
            <span className="outline outline--thin">RAHMAN</span><span className="accent">.</span>
          </div>
        </div>

        <div className="splash__log" aria-live="polite">
          {bootLines.slice(0, step).map(([tag, text]) => (
            <div key={text} className="splash__line">
              <span style={{ color: TAG_COLOR[tag] }}>[{tag}]</span>
              <span>{text}</span>
            </div>
          ))}
        </div>

        <div className="splash__agents">
          {CREW.map(([name, color, at, phase]) => {
            const lit = step >= at
            const live = phase === 'phase 1'
            return (
              <div
                key={name}
                className="splash__agent"
                style={{ borderColor: lit ? color : '#2E2E36', borderStyle: live ? 'solid' : 'dashed' } as CSSProperties}
              >
                <span className="splash__agent-dot" style={{ background: lit && live ? color : '#3A3A42' }} />
                <span className="splash__agent-name">{name}</span>
                <span className="splash__agent-state">
                  {lit ? (live ? `booting · ${phase}` : `planned · ${phase}`) : '…'}
                </span>
              </div>
            )
          })}
        </div>

        <div>
          <div className="splash__track"><div className="splash__bar" style={{ width: pct }} /></div>
          <div className="splash__meta"><span>{status}</span><span>{pct}</span></div>
        </div>
      </div>

      <div className="splash__foot">
        <span>⚡ This site is being handed over to AI agents</span>
        <span style={{ color: '#5A5A64' }}>·</span>
        <span>every change approved by a human</span>
      </div>
    </div>
  )
}
