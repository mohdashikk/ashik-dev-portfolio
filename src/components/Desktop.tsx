import { useState } from 'react'
import { projects, terminalOutput } from '../data'
import { FolderIcon } from './Icons'
import { Window } from './Window'

const commands = Object.keys(terminalOutput)

function Terminal() {
  const [cmd, setCmd] = useState(commands[0])
  return (
    <Window title="terminal — zsh" tilt={-0.6} className="desk__terminal">
      <div className="mono term__cmds" role="group" aria-label="Terminal commands">
        {commands.map((c) => (
          <button
            key={c}
            type="button"
            className={`term__cmd ${c === cmd ? 'is-active' : ''}`}
            aria-pressed={c === cmd}
            onClick={() => setCmd(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="mono term__out" aria-live="polite">
        <div className="accent">$ {cmd}</div>
        {terminalOutput[cmd].map((line, i) => <div key={i} className="term__line">{line}</div>)}
        <div className="accent">$ <span className="blink">▌</span></div>
      </div>
    </Window>
  )
}

function Finder() {
  const [index, setIndex] = useState(0)
  const cur = projects[index]
  return (
    <Window title="~/projects" variant="light" tilt={0.5} className="desk__finder">
      <div className="finder">
        <div className="mono finder__list">
          {projects.map((p, i) => (
            <button
              key={p.file}
              type="button"
              className={`finder__row ${i === index ? 'is-active' : ''}`}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              <FolderIcon />{p.file}
            </button>
          ))}
        </div>
        <div className="finder__detail">
          <div className="finder__cover" style={{ background: cur.bg }}>
            <span className="disp" style={{ color: cur.fg }}>{cur.num}</span>
          </div>
          <h3 className="disp">{cur.title}</h3>
          <p>{cur.desc}</p>
          <div className="mono finder__tags">{cur.tags}</div>
          <div className="finder__links">
            <a href={cur.demo ?? '#'}>Live demo ↗</a>
            <a href={cur.code ?? '#'}>Code ↗</a>
          </div>
        </div>
      </div>
    </Window>
  )
}

export function Desktop() {
  return (
    <section id="desk" className="desk">
      <Terminal />
      <Finder />
    </section>
  )
}
