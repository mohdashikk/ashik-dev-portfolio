import { useState } from 'react'
import type { CSSProperties } from 'react'
import { ACCENT, crew, humanLog } from '../data'
import { Window, TrafficLights } from './Window'

const pipeline: { label: string; style: CSSProperties }[] = [
  { label: 'GitHub · roadmap · notes', style: { border: '1px solid #3A3A42' } },
  { label: 'Scout', style: { background: 'var(--accent)', color: '#0C0C0E' } },
  { label: 'Scribe', style: { background: 'var(--lilac)', color: '#0C0C0E' } },
  { label: 'Ashik approves ✓', style: { background: '#F2F2F0', color: '#0C0C0E', fontWeight: 700 } },
  { label: 'Shipper', style: { background: 'var(--cyan)', color: '#0C0C0E' } },
  { label: 'ashikrahman.in', style: { border: '1px solid var(--accent)', color: 'var(--accent)' } },
]

export function Agents() {
  const [selected, setSelected] = useState(-1)
  const agent = selected < 0 ? null : crew[selected]
  const feed = agent ? agent.feed : humanLog

  return (
    <section id="agents" className="section agents">
      <div className="section__head section__head--tight">
        <h2 className="disp section__title">THE CREW IS <span className="accent">BOOTING</span></h2>
        <span className="mono muted">1 human today · 4 agents planned · 3 phases</span>
      </div>
      <p className="agents__intro">
        I'm building agents to run this site: when I learn something or ship code, they notice, write it up and deploy it —
        only after I say yes. They come online one phase at a time. Click an agent to see its plan.
      </p>

      <div className="mono pipeline">
        {pipeline.map((step, i) => (
          <span key={step.label} className="pipeline__group">
            {i > 0 && <span className="pipeline__arrow">→</span>}
            <span className="pipeline__step" style={step.style}>{step.label}</span>
          </span>
        ))}
        <span className="pipeline__arrow">·</span>
        <span className="pipeline__step" style={{ background: 'var(--yellow)', color: '#0C0C0E' }}>Watchdog watches it all</span>
      </div>

      <div className="split split--stretch">
        <div className="agents__grid">
          {crew.map((g, i) => (
            <button
              key={g.name}
              type="button"
              className={`win agent ${i === selected ? 'is-active' : ''}`}
              style={{ '--c': g.color } as CSSProperties}
              aria-pressed={i === selected}
              onClick={() => setSelected(i === selected ? -1 : i)}
            >
              <span className="agent__top">
                <span className="disp agent__badge"><b>{g.initial}</b></span>
                <span className="mono agent__state"><span className="blink agent__pulse" />{g.state}</span>
              </span>
              <span className="disp agent__name">{g.name}</span>
              <span className="agent__job">{g.job}</span>
              <span className="mono agent__stat">{g.stat}</span>
            </button>
          ))}
        </div>

        <Window
          className="log"
          bar={
            <>
              <TrafficLights />
              <span className="window__title log__title">activity.log</span>
              <span>— {agent ? `${agent.name} plan` : 'human log'}</span>
              <span className="log__note hide-sm">written by hand for now</span>
            </>
          }
        >
          <div className="mono log__body" aria-live="polite">
            {feed.map(([t, msg]) => (
              <div key={msg} className="log__row">
                <span className="log__time">{t}</span>
                <span className="log__msg">{msg}</span>
                <span style={{ color: agent ? '#8A8A94' : ACCENT }}>{agent ? '○' : '✓'}</span>
              </div>
            ))}
            <div className="log__foot">first agent-written entry lands here when Scout goes live</div>
          </div>
        </Window>
      </div>
    </section>
  )
}
