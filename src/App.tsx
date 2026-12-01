import { useCallback, useState } from 'react'
import { Splash } from './components/Splash'
import { Hero, MenuBar } from './components/Header'
import { Desktop } from './components/Desktop'
import { AiLab } from './components/AiLab'
import { Agents } from './components/Agents'
import { About, Contact, Dock } from './components/Footer'

export default function App() {
  const [booted, setBooted] = useState(false)
  const finishBoot = useCallback(() => setBooted(true), [])

  return (
    <div className="os dots">
      {!booted && <Splash onDone={finishBoot} />}
      <MenuBar />
      <main>
        <Hero />
        <Desktop />
        <AiLab />
        <Agents />
        <About />
        <Contact />
      </main>
      <Dock onReplay={() => setBooted(false)} />
    </div>
  )
}
