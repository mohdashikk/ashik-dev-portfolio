import { useState } from 'react'
import type { CSSProperties } from 'react'
import { chatQA, upcoming } from '../data'
import { ArrowIcon, SparkIcon } from './Icons'

function Chat() {
  const [ask, setAsk] = useState(0)
  const [q, a] = chatQA[ask]
  return (
    <div className="win chat" style={{ '--tilt': '-0.4deg' } as CSSProperties}>
      <div className="window__bar mono">
        <SparkIcon stroke="#B9A6FF" />
        <span className="chat__name">ash.ai</span><span className="hide-sm">— portfolio assistant</span>
        <span className="chat__badge">live in phase 3</span>
      </div>
      <div className="chat__body" aria-live="polite">
        <div className="chat__q">{q}</div>
        <div className="chat__a">
          <span className="chat__avatar"><SparkIcon size={16} stroke="#0C0C0E" strokeWidth={2.2} /></span>
          <div>{a}</div>
        </div>
      </div>
      <div className="chat__asks">
        {chatQA.map(([label], i) => (
          <button
            key={label}
            type="button"
            className={`chat__ask ${i === ask ? 'is-active' : ''}`}
            aria-pressed={i === ask}
            onClick={() => setAsk(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="mono chat__input">
        <span>Live chat arrives in phase 3 — answers above are written by Ashik</span>
        <span aria-hidden="true" className="chat__send"><ArrowIcon stroke="#0C0C0E" /></span>
      </div>
    </div>
  )
}

export function AiLab() {
  return (
    <section id="ai" className="section ai">
      <div className="section__head">
        <h2 className="disp section__title">NOW <span className="outline">LOADING</span> <span className="accent">AI</span></h2>
        <span className="mono muted">~/side-projects · AI agents I build on my own time</span>
      </div>
      <div className="split">
        <Chat />
        <div className="upcoming">
          {upcoming.map((u) => (
            <div key={u.title} className="win card">
              <div className="card__head">
                <h3 className="disp">{u.title}</h3>
                <span className="mono chip" style={{ background: u.chipBg }}>{u.status}</span>
              </div>
              <p>{u.desc}</p>
              <div className="mono card__tags">{u.tags}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
