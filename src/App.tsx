import { ReactLenis } from 'lenis/react'
import 'lenis/dist/lenis.css'
import { MotionConfig } from 'motion/react'
import { About } from './components/About'
import { Footer, Nav, ScrollSpider, Tape } from './components/Chrome'
import { Contact } from './components/Contact'
import { Hero } from './components/Hero'
import { Highlights } from './components/Highlights'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={{ anchors: true }} />
      <Nav />
      <ScrollSpider />
      <main>
        <Hero />
        <Tape />
        <About />
        <Skills />
        <Projects />
        <Highlights />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
