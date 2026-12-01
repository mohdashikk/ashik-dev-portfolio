import { useEffect, useState } from 'react'
import { ACCENT, BOOT_TICKS, LILAC, bootSteps } from '../data'

const SPINNER = '⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏'
const OFF = '#5A5A64'

/** Boot splash: agents check in one by one, then it fades and calls onDone. */
export function Splash({ onDone }: { onDone: () => void }) {
  const [tick, setTick] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTick((t) => Math.min(BOOT_TICKS, t + 1))
    }, 110)
    return () => window.clearInterval(interval)
  }, [])

  useEffect(() => {
    if (tick < BOOT_TICKS) return
    let out: number
    const fade = window.setTimeout(() => {
      setLeaving(true)
      out = window.setTimeout(onDone, 400)
    }, 350)
    return () => {
      window.clearTimeout(fade)
      window.clearTimeout(out)
    }
  }, [tick, onDone])

  const spin = SPINNER[tick % SPINNER.length]
  const pct = `${Math.min(100, Math.round((tick / BOOT_TICKS) * 100))}%`

  return (
    <div className="splash dots mono" style={{ opacity: leaving ? 0 : 1 }} role="dialog" aria-label="Boot sequence">
      <button type="button" className="pill-btn splash__skip" onClick={onDone}>Skip →</button>

      <div className="splash__center">
        <div>
          <div className="splash__prompt">ashik@ashikos:~$ ./boot</div>
          <div className="disp splash__name">ASHIK RAHMAN<span className="accent">.</span></div>
        </div>

        <div className="splash__log" aria-live="polite">
          <div className="splash__kicker">THIS SITE IS RUN BY AI AGENTS · APPROVED BY A HUMAN</div>
          {bootSteps.filter((r) => tick >= r.showAt).map((r) => {
            const done = tick >= r.doneAt
            const tagColor = r.tag === 'human' ? LILAC : r.live ? ACCENT : OFF
            return (
              <div
                key={r.name}
                className="splash__row"
                style={{ color: r.live ? (done ? '#B8B8C0' : '#F2F2F0') : OFF }}
              >
                <span className="splash__icon" style={{ color: r.live ? ACCENT : OFF }} aria-hidden="true">
                  {!r.live ? '○' : done ? '✓' : spin}
                </span>
                <span className="splash__who" style={{ color: r.live ? '#F2F2F0' : OFF }}>
                  {r.name}
                  {r.tag && <span style={{ color: tagColor }}> {r.tag}</span>}
                </span>
                <span>{done ? r.done : r.working}</span>
              </div>
            )
          })}
        </div>

        <div className="splash__track"><div className="splash__bar" style={{ width: pct }} /></div>
      </div>
    </div>
  )
}
