import { heroChips, links } from '../data'

export function MenuBar() {
  return (
    <>
      <nav className="menubar mono" aria-label="Main">
        <span className="brand"><span className="dot" />AshOS</span>
        <a href="#desk">Work</a>
        <a href="#ai">AI Lab</a>
        <a href="#agents">Agents</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
        <span className="menubar__status">
          <span className="avatars" aria-hidden="true">
            <span className="avatars__live" />
            <span /><span /><span />
          </span>
          agents: phase 1 in build
        </span>
      </nav>
      <a href="#agents" className="statusbar mono">
        <strong>🛠 BUILDING IN PUBLIC</strong>
        <span>·</span><span>this site is becoming agent-run</span>
        <span>·</span><span>phase 1 of 3 in progress</span>
        <span className="underline">follow along →</span>
      </a>
    </>
  )
}

export function Hero() {
  return (
    <header className="hero">
      <div className="mono hero__prompt">ashik@ashikos:~$ ./boot --portfolio<span className="blink">▌</span></div>
      <h1 className="disp hero__name">
        <span>ASHIK</span>
        <span className="outline">RAHMAN<span className="accent no-stroke">.</span></span>
      </h1>
      <div className="hero__row">
        <div className="hero__intro">
          <div className="mono hero__track">
            <span>Frontend Engineer</span>
            <span className="accent">→ → →</span>
            <span className="lilac">AI Forward Deployed Engineer</span>
          </div>
          <p className="hero__copy">
            Front-end engineer and UI/UX designer with 5+ years of turning Figma into fast, accessible React apps.
            By day I build complex SaaS interfaces — orders, fulfillment, roles and permissions. By night I build AI agents.
          </p>
          <div className="mono chips">
            {heroChips.map((c) => <span key={c}>{c}</span>)}
          </div>
        </div>
        <div className="actions">
          <a className="btn btn--accent" href="#desk">Open projects/</a>
          <a className="btn btn--outline" href="#contact">Ping me</a>
          <a className="btn btn--ghost" href={links.resume}>Résumé ↓</a>
        </div>
      </div>
      <div aria-hidden="true" className="disp sticker">OPEN<br />TO<br />WORK ✦</div>
    </header>
  )
}
