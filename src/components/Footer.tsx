import type { CSSProperties } from 'react'
import { links } from '../data'
import { FolderIcon, MailIcon, TerminalIcon, UserIcon } from './Icons'

export function About() {
  return (
    <section id="about" className="about">
      <div className="win about__card" style={{ '--tilt': '0.4deg' } as CSSProperties}>
        <div className="mono about__file">about.txt</div>
        <p className="disp about__lead">
          I started as a designer, so I care about the <span className="accent">last 10%</span> — the hover state,
          the loading skeleton, the focus ring nobody notices until it's missing.
        </p>
        <p className="about__body">
          I spent two years as a UI/UX designer — wireframes, prototypes, design systems — before moving into front-end
          engineering. Since then I've shipped React, Angular and TypeScript apps with real-world complexity: REST APIs,
          authentication, role-based access, performance and accessibility. Next: teams putting AI products in front of
          real customers.
        </p>
      </div>
      <div className="win mono todo" style={{ '--tilt': '-2.5deg' } as CSSProperties}>
        <div className="todo__title">TODO.md</div>
        <div>☑ ship pixel-perfect UI</div>
        <div>☑ deploy on Cloudflare</div>
        <div>☐ finish 16-week FDE roadmap</div>
        <div>☐ ship AI Fulfillment Copilot</div>
        <div>☐ build with <i>you</i> →</div>
      </div>
      <div className="win stats" style={{ '--tilt': '1.5deg' } as CSSProperties}>
        <div className="mono stats__file">stats.json</div>
        <div className="disp stats__num">5+</div><div className="stats__label">years in UI — design → code</div>
        <div className="disp stats__num">3</div><div className="stats__label stats__label--last">product teams shipped with</div>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="mono muted contact__cmd">$ mail --to ashik</div>
      <a href={`mailto:${links.email}`} className="disp contact__big">
        SAY <span className="nowrap"><span className="accent">HELLO</span><span className="outline"> →</span></span>
      </a>
      <div className="mono contact__links">
        <a href={`mailto:${links.email}`}>{links.email}</a>
        <a href={links.github}>github ↗</a>
        <a href={links.linkedin}>linkedin ↗</a>
        <a href={links.resume}>resume.pdf ↓</a>
      </div>
    </section>
  )
}

export function Dock({ onReplay }: { onReplay: () => void }) {
  return (
    <>
      <div className="dock-wrap">
        <nav aria-label="Dock" className="dock">
          <a href="#desk" aria-label="Projects" className="dock__item dock__item--light"><FolderIcon size={24} /></a>
          <a href="#desk" aria-label="Terminal" className="dock__item dock__item--term"><TerminalIcon /></a>
          <a href="#about" aria-label="About" className="dock__item dock__item--lilac"><UserIcon /></a>
          <a href="#contact" aria-label="Contact" className="dock__item dock__item--accent"><MailIcon /></a>
        </nav>
      </div>
      <footer className="mono footer">
        <span>© 2026 Ashik Rahman</span>
        <span>designed and maintained by a human — for now</span>
        <span>hosted on Cloudflare</span>
        <button type="button" className="pill-btn pill-btn--muted" onClick={onReplay}>↻ replay boot</button>
      </footer>
    </>
  )
}
