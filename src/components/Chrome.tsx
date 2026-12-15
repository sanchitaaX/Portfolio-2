import { useState } from 'react'
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react'
import { marquee, person } from '../data'
import { Spider } from './Bits'

const links = ['About', 'Skills', 'Projects', 'Highlights', 'Contact']

export function Nav() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 40))

  return (
    <header className="nav" data-solid={scrolled || open}>
      <a className="nav-logo" href="#top" aria-label={`${person.first} ${person.last}, back to top`}>
        <span>{person.first[0]}</span>
        {person.first.slice(1)}.
      </a>
      <button
        type="button"
        className="nav-toggle"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="nav-links"
        onClick={() => setOpen(!open)}
      >
        <i />
        <i />
      </button>
      <nav aria-label="Sections" id="nav-links" data-open={open}>
        <ul>
          {links.map((name) => (
            <li key={name}>
              <a className="nav-link" href={`#${name.toLowerCase()}`} onClick={() => setOpen(false)}>
                {name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

/** A spider that lowers itself down the right edge as the page scrolls. */
export function ScrollSpider() {
  const { scrollYProgress } = useScroll()
  const drop = useSpring(scrollYProgress, { stiffness: 70, damping: 14 })
  const height = useTransform(drop, [0, 1], ['3vh', '90vh'])
  return (
    <div className="dropline" aria-hidden="true">
      <motion.span className="dropline-thread" style={{ height }} />
      <Spider className="spider dropline-spider" />
    </div>
  )
}

function Band({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  // the row is printed twice so the loop has no seam
  const row = [...items, ...items, ...items]
  return (
    <div className={`tape-band${reverse ? ' tape-band-reverse' : ''}`}>
      {[0, 1].map((copy) => (
        <ul key={copy} aria-hidden={copy === 1}>
          {row.map((item, i) => (
            <li key={i}>
              {item}
              <Spider />
            </li>
          ))}
        </ul>
      ))}
    </div>
  )
}

/** Two crossing tapes of skills. They lean harder the faster the page scrolls. */
export function Tape() {
  const { scrollY } = useScroll()
  const speed = useSpring(useVelocity(scrollY), { stiffness: 120, damping: 30 })
  const lean = useTransform(speed, [-3000, 0, 3000], [14, 0, -14], { clamp: true })
  return (
    <section className="tape" aria-label="Skills at a glance">
      <motion.div className="tape-tilt tape-ink" style={{ skewX: lean }}>
        <Band items={marquee.bottom} reverse />
      </motion.div>
      <motion.div className="tape-tilt tape-red" style={{ skewX: lean }}>
        <Band items={marquee.top} />
      </motion.div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <p>
        © 2026 {person.first} {person.last}
      </p>
      <p>Fan-made theme. Spider-Man belongs to Marvel.</p>
    </footer>
  )
}
